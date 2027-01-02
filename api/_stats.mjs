// Anonymous first-party gameplay statistics and the owner's admin data (admin 2.0).
// Kept apart from player accounts: every table here is created by statsDb(), so a stats failure
// never breaks sign-in or saves. The leading underscore keeps Vercel from exposing this file as a route.
import {timingSafeEqual,createHash} from 'node:crypto';
// Our own servers (pult browser, owner's VPN) are not players: dropped at the door. Only salted hashes here, the repo is public.
const OURS=new Set(['16f2cee4b5829965295ce611','0e5c9195e0855b4382a69ef6']);
const ours=ip=>!!ip&&OURS.has(createHash('sha256').update('chezzies-ours:'+ip).digest('hex').slice(0,24));
import {privacyMode,countryOf,clientIp,markOf,monthSalt,dayKey} from './_privacy.mjs';

const out=(res,status,body)=>res.status(status).json(body);
let statsInit;
export async function statsDb(sql){
  statsInit||=(async()=>{
    await sql`CREATE TABLE IF NOT EXISTS international_site_events (id BIGSERIAL PRIMARY KEY,visit_id TEXT NOT NULL,kind TEXT NOT NULL,name TEXT NOT NULL,lang TEXT NOT NULL,path TEXT NOT NULL,source TEXT NOT NULL,device TEXT NOT NULL,country TEXT NOT NULL DEFAULT '',is_return BOOLEAN NOT NULL DEFAULT false,created_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
    await sql`ALTER TABLE international_site_events ADD COLUMN IF NOT EXISTS player_id TEXT NOT NULL DEFAULT ''`;
    await sql`ALTER TABLE international_site_events ADD COLUMN IF NOT EXISTS params JSONB`;
    await sql`ALTER TABLE international_site_events ADD COLUMN IF NOT EXISTS label TEXT NOT NULL DEFAULT ''`;
    // 'id' — random id kept in the browser; 'mark' — EU/UK/CH server-side pseudonymous monthly mark.
    await sql`ALTER TABLE international_site_events ADD COLUMN IF NOT EXISTS id_kind TEXT NOT NULL DEFAULT 'id'`;
    await sql`CREATE INDEX IF NOT EXISTS international_site_events_time_idx ON international_site_events(created_at)`;
    await sql`CREATE INDEX IF NOT EXISTS international_site_events_player_idx ON international_site_events(player_id,created_at)`;
    await sql`CREATE INDEX IF NOT EXISTS international_site_events_visit_idx ON international_site_events(visit_id,created_at)`;
    await sql`CREATE INDEX IF NOT EXISTS international_site_events_name_idx ON international_site_events(name,created_at)`;
    await sql`CREATE TABLE IF NOT EXISTS international_admin_codes (code_hash TEXT PRIMARY KEY,expires_at TIMESTAMPTZ NOT NULL,used_at TIMESTAMPTZ)`;
    await sql`CREATE TABLE IF NOT EXISTS international_admin_sessions (token_hash TEXT PRIMARY KEY,expires_at TIMESTAMPTZ NOT NULL)`;
    await sql`CREATE TABLE IF NOT EXISTS international_seo_snapshots (id BIGSERIAL PRIMARY KEY,taken_at TIMESTAMPTZ NOT NULL DEFAULT now(),kind TEXT NOT NULL,data JSONB NOT NULL)`;
    await sql`CREATE INDEX IF NOT EXISTS international_seo_snapshots_kind_idx ON international_seo_snapshots(kind,taken_at)`;
  })().catch(e=>{statsInit=undefined;throw e;});
  await statsInit;
}

// ---- Input cleaning (mirrors src/analyticsCore.ts) ----
const KEY=/^[A-Za-z][A-Za-z0-9_]{0,29}$/,VALUE=/^[A-Za-z0-9_-]{1,40}$/;
export function cleanParams(input){
  if(!input||typeof input!=='object'||Array.isArray(input))return null;
  const o={};let n=0;
  for(const [k,v] of Object.entries(input)){
    if(n>=12||!KEY.test(k))continue;
    if(typeof v==='string'&&VALUE.test(v))o[k]=v;
    else if(typeof v==='number'&&Number.isFinite(v))o[k]=Math.round(v*1000)/1000;
    else if(typeof v==='boolean')o[k]=v;
    else continue;
    n++;
  }
  return n?o:null;
}
export function cleanLabel(text){
  const s=String(text??'').replace(/[\u0000-\u001f\u007f]/g,' ').replace(/\s+/g,' ').trim().slice(0,40).trim();
  return !s||/@|\d{5,}/.test(s)?'':s;
}
const BOTS=/bot|crawl|spider|slurp|headless|lighthouse|preview|monitor/i;
const KINDS=['event','screen','ping','click'],SOURCES=['direct','internal','google','bing','referral'];

/** POST /api/site-events — one anonymous event. Invalid input is silently ignored (204). */
export async function ingest(sql,req,res,b){
  if(BOTS.test(String(req.headers['user-agent']||'')))return res.status(204).end();
  const mode=privacyMode(req);
  if(mode==='off')return res.status(204).end();   // Sec-GPC / DNT: not counted at all
  if(ours(clientIp(req)))return res.status(204).end();   // our own visits (owner 13.12)
  const e=b||{};
  if(mode==='eu'){   // nothing comes from browser storage; the visit and player ids are derived here
    const salt=await monthSalt(sql),ip=clientIp(req),ua=String(req.headers['user-agent']||'');
    if(!ip)return res.status(204).end();
    e.p=markOf(salt,ip,ua);e.v=markOf(salt,ip,ua,'v'+dayKey());
  }
  if(!/^[a-f0-9]{16}$/.test(String(e.v))||!KINDS.includes(e.kind)||!/^[a-z_:]{2,48}$/.test(String(e.name))||!['en','es'].includes(e.lang)||!/^\/[a-z\-/]{0,60}$/.test(String(e.path))||!SOURCES.includes(e.source)||!['mobile','desktop'].includes(e.device))return res.status(204).end();
  if(/premium|payment|paywall|subscri|billing/.test(e.name))return res.status(204).end();
  const player=/^[a-f0-9]{16}$/.test(String(e.p||''))?String(e.p):'';
  const params=e.kind==='ping'?null:cleanParams(e.params);
  const label=e.kind==='click'?cleanLabel(e.label):'';
  if(e.kind==='click'&&!label)return res.status(204).end();
  const country=countryOf(req);
  let ret=e.ret===true;
  if(mode==='eu')ret=(await sql`SELECT 1 FROM international_site_events WHERE player_id=${player} AND visit_id<>${e.v} LIMIT 1`).length>0;
  await sql`INSERT INTO international_site_events(visit_id,player_id,kind,name,label,params,lang,path,source,device,country,is_return,id_kind) VALUES(${e.v},${player},${e.kind},${e.name},${label},${params?JSON.stringify(params):null}::jsonb,${e.lang},${e.path},${e.source},${e.device},${country},${ret},${mode==='eu'?'mark':'id'})`;
  return res.status(204).end();
}

/** POST /api/admin/seo-import — the pult pushes Search Console snapshots with a shared token. */
export async function seoImport(sql,req,res,b){
  const want=process.env.ADMIN_IMPORT_TOKEN;
  if(!want)return out(res,503,{error:'Import is not configured'});
  const got=String(req.headers['x-import-token']||'');
  const a=Buffer.from(got),w=Buffer.from(want);
  if(a.length!==w.length||!timingSafeEqual(a,w))return out(res,401,{error:'Bad token'});
  if(!['queries','pages','index'].includes(b?.kind)||!b.data||typeof b.data!=='object')return out(res,400,{error:'Need {kind:"queries"|"pages"|"index", data:{...}}'});
  const json=JSON.stringify(b.data);if(json.length>2_000_000)return out(res,413,{error:'Snapshot is too large'});
  await sql`INSERT INTO international_seo_snapshots(kind,data) VALUES(${b.kind},${json}::jsonb)`;
  await sql`DELETE FROM international_seo_snapshots WHERE kind=${b.kind} AND id NOT IN (SELECT id FROM international_seo_snapshots WHERE kind=${b.kind} ORDER BY taken_at DESC LIMIT 60)`;
  return out(res,200,{ok:true});
}

let prunedAt=0;
/** Data older than 180 days is deleted (owner decision 07.12). At most once an hour per instance. */
async function prune(sql){
  if(Date.now()-prunedAt<3600000)return;prunedAt=Date.now();
  await sql`DELETE FROM international_site_events WHERE created_at<now()-interval '180 days'`;
}
const daysOf=req=>Math.min(180,Math.max(1,Math.floor(Number(new URL(req.url,'https://chezzies.app').searchParams.get('days')))||7));
const param=(req,k)=>new URL(req.url,'https://chezzies.app').searchParams.get(k)||'';

/** GET admin data endpoints; returns false if the path is not one of them. Caller has checked the admin session. */
export async function adminData(sql,req,res,path){
  if(path==='/api/admin/stats'){
    const days=daysOf(req);await prune(sql);
    const visits=await sql`SELECT visit_id,max(player_id) AS player,min(created_at) AS started,max(created_at) AS ended,max(country) AS country,max(lang) AS lang,max(device) AS device,(array_agg(source ORDER BY created_at))[1] AS source,(array_agg(path ORDER BY created_at))[1] AS landing,bool_or(is_return) AS ret,array_agg(name ORDER BY created_at) FILTER (WHERE kind='screen') AS screens,count(*) FILTER (WHERE kind='event')::int AS events,count(*) FILTER (WHERE kind='ping')::int AS pings,count(*) FILTER (WHERE kind='click')::int AS clicks FROM international_site_events WHERE created_at>now()-make_interval(days=>${days}) GROUP BY visit_id ORDER BY min(created_at) DESC LIMIT 20000`;
    const events=await sql`SELECT name,count(*)::int AS times,count(DISTINCT visit_id)::int AS visits FROM international_site_events WHERE kind='event' AND created_at>now()-make_interval(days=>${days}) GROUP BY name ORDER BY 3 DESC LIMIT 60`;
    const players=await sql`SELECT count(DISTINCT player_id) FILTER (WHERE player_id<>'')::int AS players FROM international_site_events WHERE created_at>now()-make_interval(days=>${days})`;
    const users=await sql`SELECT count(*)::int AS total,count(*) FILTER (WHERE created_at>now()-make_interval(days=>${days}))::int AS fresh FROM international_users`;
    const support=await sql`SELECT count(*)::int AS total,count(*) FILTER (WHERE NOT EXISTS (SELECT 1 FROM international_support_replies p WHERE p.request_id=r.id))::int AS unanswered FROM international_support_requests r`;
    const byDay=await sql`SELECT to_char((created_at AT TIME ZONE 'UTC')::date,'YYYY-MM-DD') AS day,count(DISTINCT visit_id)::int AS visits,count(DISTINCT player_id) FILTER (WHERE player_id<>'')::int AS players,count(*) FILTER (WHERE name='game:game_started')::int AS games FROM international_site_events WHERE created_at>now()-make_interval(days=>${days}) GROUP BY 1 ORDER BY 1`;
    out(res,200,{days,visits,events,players:players[0],users:users[0],support:support[0],byDay});return true;
  }
  if(path==='/api/admin/players'){
    const days=daysOf(req),q=param(req,'q').trim().toLowerCase().slice(0,20);await prune(sql);
    const rows=await sql`WITH fin AS (SELECT DISTINCT params->>'id' AS gid FROM international_site_events WHERE name IN ('game:game_finished','game:game_result') AND params ? 'id' AND created_at>now()-make_interval(days=>${days+1})),
      e AS (SELECT CASE WHEN x.player_id<>'' THEN x.player_id ELSE 'v'||x.visit_id END AS pid,x.*,(x.name='game:game_abandoned' AND fin.gid IS NULL) AS ab FROM international_site_events x LEFT JOIN fin ON x.name='game:game_abandoned' AND fin.gid=x.params->>'id' WHERE x.created_at>now()-make_interval(days=>${days}))
      SELECT pid,min(created_at) AS first_in_period,max(created_at) AS last_seen,count(DISTINCT visit_id)::int AS visits,count(DISTINCT (created_at AT TIME ZONE 'UTC')::date)::int AS days_active,max(id_kind) AS id_kind,
        (array_agg(country ORDER BY created_at DESC) FILTER (WHERE country<>''))[1] AS country,(array_agg(lang ORDER BY created_at DESC))[1] AS lang,(array_agg(device ORDER BY created_at DESC))[1] AS device,
        (array_agg(source ORDER BY created_at))[1] AS source,(array_agg(path ORDER BY created_at))[1] AS landing,count(*) FILTER (WHERE kind='ping')::int AS pings,
        count(*) FILTER (WHERE name='game:game_started')::int AS started,count(*) FILTER (WHERE name='game:game_finished')::int AS finished,
        count(DISTINCT COALESCE(params->>'id',id::text)) FILTER (WHERE ab)::int AS abandoned,count(*) FILTER (WHERE name='game:game_result' AND params->>'result'='win')::int AS won,
        (array_agg(name ORDER BY created_at DESC) FILTER (WHERE kind='screen'))[1] AS last_screen,bool_or(is_return) AS ret
      FROM e GROUP BY pid HAVING ${q}='' OR pid LIKE ${q+'%'} OR lower(max(country))=${q} ORDER BY max(created_at) DESC LIMIT 300`;
    const ids=rows.filter(r=>!r.pid.startsWith('v')).map(r=>r.pid);
    const first=ids.length?await sql`SELECT player_id,min(created_at) AS first_seen,count(DISTINCT visit_id)::int AS all_visits FROM international_site_events WHERE player_id = ANY(${ids}) GROUP BY player_id`:[];
    const f=new Map(first.map(r=>[r.player_id,r]));
    out(res,200,{days,players:rows.map(r=>({...r,id:r.pid,first_seen:f.get(r.pid)?.first_seen||r.first_in_period,all_visits:f.get(r.pid)?.all_visits||r.visits,seconds:r.pings*30}))});return true;
  }
  if(path==='/api/admin/player'){
    const id=param(req,'id');if(!/^v?[a-f0-9]{16}$/.test(id)){out(res,400,{error:'Нет такого игрока'});return true;}
    const rows=id.startsWith('v')
      ?await sql`SELECT visit_id,kind,name,label,params,lang,path,source,device,country,is_return,created_at FROM international_site_events WHERE visit_id=${id.slice(1)} ORDER BY created_at DESC,id DESC LIMIT 5000`
      :await sql`SELECT visit_id,kind,name,label,params,lang,path,source,device,country,is_return,created_at FROM international_site_events WHERE player_id=${id} ORDER BY created_at DESC,id DESC LIMIT 5000`;
    if(!rows.length){out(res,404,{error:'Игрок не найден'});return true;}
    rows.reverse();
    const visits=new Map();
    for(const r of rows){
      let v=visits.get(r.visit_id);
      if(!v){v={visit:r.visit_id,started:r.created_at,ended:r.created_at,country:r.country,lang:r.lang,device:r.device,source:r.source,landing:r.path,ret:r.is_return,pings:0,items:[]};visits.set(r.visit_id,v);}
      v.ended=r.created_at;if(r.country)v.country=r.country;
      if(r.kind==='ping'){v.pings++;continue;}
      v.items.push({t:r.created_at,kind:r.kind,name:r.name,label:r.label||undefined,params:r.params||undefined,path:r.path});
    }
    const list=[...visits.values()].map(v=>({...v,seconds:Math.max(v.pings*30,Math.round((new Date(v.ended)-new Date(v.started))/1000))})).reverse();
    const c=n=>rows.filter(r=>r.name===n).length;
    const last=rows[rows.length-1];
    out(res,200,{id,summary:{first_seen:rows[0].created_at,last_seen:last.created_at,visits:list.length,country:list.find(v=>v.country)?.country||'',lang:last.lang,device:last.device,source:list[list.length-1].source,landing:list[list.length-1].landing,seconds:list.reduce((s,v)=>s+v.seconds,0),started:c('game:game_started'),finished:c('game:game_finished'),won:rows.filter(r=>r.name==='game:game_result'&&r.params?.result==='win').length,abandoned:c('game:game_abandoned'),clicks:c('click'),truncated:rows.length>=5000},visits:list});return true;
  }
  if(path==='/api/admin/retention'){
    const days=daysOf(req);await prune(sql);
    const daily=await sql`WITH a AS (SELECT player_id,(created_at AT TIME ZONE 'UTC')::date AS d FROM international_site_events WHERE player_id<>'' GROUP BY 1,2),
      f AS (SELECT player_id,min(d) AS d0 FROM a GROUP BY 1),
      r AS (SELECT f.player_id,f.d0,bool_or(a.d=f.d0+1) AS r1,bool_or(a.d>f.d0 AND a.d<=f.d0+7) AS r7,bool_or(a.d>f.d0 AND a.d<=f.d0+30) AS r30 FROM f JOIN a USING(player_id) GROUP BY 1,2),
      t AS (SELECT (now() AT TIME ZONE 'UTC')::date AS today)
      SELECT to_char(d0,'YYYY-MM-DD') AS day,count(*)::int AS new_players,
        CASE WHEN d0<=max(t.today)-1 THEN count(*) FILTER (WHERE r1)::int END AS d1,
        CASE WHEN d0<=max(t.today)-7 THEN count(*) FILTER (WHERE r7)::int END AS d7,
        CASE WHEN d0<=max(t.today)-30 THEN count(*) FILTER (WHERE r30)::int END AS d30
      FROM r CROSS JOIN t WHERE d0>t.today-${days}::int GROUP BY d0 ORDER BY d0`;
    const weekly=await sql`WITH a AS (SELECT player_id,(created_at AT TIME ZONE 'UTC')::date AS d FROM international_site_events WHERE player_id<>'' GROUP BY 1,2),
      f AS (SELECT player_id,date_trunc('week',min(d))::date AS w0 FROM a GROUP BY 1),
      r AS (SELECT f.player_id,f.w0,bool_or(a.d>=f.w0+7 AND a.d<f.w0+14) AS w1,bool_or(a.d>=f.w0+14 AND a.d<f.w0+21) AS w2,bool_or(a.d>=f.w0+21 AND a.d<f.w0+28) AS w3,bool_or(a.d>=f.w0+28 AND a.d<f.w0+35) AS w4 FROM f JOIN a USING(player_id) GROUP BY 1,2),
      t AS (SELECT (now() AT TIME ZONE 'UTC')::date AS today)
      SELECT to_char(w0,'YYYY-MM-DD') AS week,count(*)::int AS players,
        CASE WHEN w0+7<=max(t.today) THEN count(*) FILTER (WHERE w1)::int END AS w1,
        CASE WHEN w0+14<=max(t.today) THEN count(*) FILTER (WHERE w2)::int END AS w2,
        CASE WHEN w0+21<=max(t.today) THEN count(*) FILTER (WHERE w3)::int END AS w3,
        CASE WHEN w0+28<=max(t.today) THEN count(*) FILTER (WHERE w4)::int END AS w4
      FROM r CROSS JOIN t WHERE w0>t.today-GREATEST(${days}::int,56) GROUP BY w0 ORDER BY w0 DESC LIMIT 16`;
    const avg=await sql`SELECT count(DISTINCT player_id)::int AS players,count(DISTINCT visit_id)::int AS visits,count(DISTINCT player_id||'|'||((created_at AT TIME ZONE 'UTC')::date)::text)::int AS player_days FROM international_site_events WHERE player_id<>'' AND created_at>now()-make_interval(days=>${days})`;
    const back=await sql`SELECT count(*)::int AS returning FROM (SELECT player_id FROM international_site_events WHERE player_id<>'' AND created_at>now()-make_interval(days=>${days}) GROUP BY player_id HAVING count(DISTINCT (created_at AT TIME ZONE 'UTC')::date)>1) s`;
    const s=avg[0];
    const sum=k=>daily.filter(d=>d[k]!==null&&d[k]!==undefined).reduce((a,d)=>({n:a.n+d.new_players,r:a.r+d[k]}),{n:0,r:0});
    out(res,200,{days,daily,weekly,totals:{players:s.players,visits:s.visits,avg_visits:s.players?Math.round(s.visits/s.players*10)/10:0,avg_days:s.players?Math.round(s.player_days/s.players*10)/10:0,returning:back[0].returning,d1:sum('d1'),d7:sum('d7'),d30:sum('d30')}});return true;
  }
  if(path==='/api/admin/games'){
    const days=daysOf(req);
    const totals=await sql`SELECT name,count(*)::int AS times,count(DISTINCT CASE WHEN player_id<>'' THEN player_id ELSE visit_id END)::int AS players FROM international_site_events WHERE kind='event' AND created_at>now()-make_interval(days=>${days}) GROUP BY name ORDER BY 2 DESC LIMIT 100`;
    const results=await sql`SELECT COALESCE(params->>'level','?') AS level,COALESCE(params->>'opponent','') AS opponent,COALESCE(params->>'result','?') AS result,count(*)::int AS n FROM international_site_events WHERE name='game:game_result' AND created_at>now()-make_interval(days=>${days}) GROUP BY 1,2,3 ORDER BY 1,3`;
    const started=await sql`SELECT COALESCE(params->>'level','?') AS level,COALESCE(params->>'opponent','') AS opponent,count(*)::int AS n FROM international_site_events WHERE name='game:game_started' AND created_at>now()-make_interval(days=>${days}) GROUP BY 1,2 ORDER BY 1`;
    const reasons=await sql`SELECT COALESCE(params->>'reason','?') AS reason,count(*)::int AS n FROM international_site_events WHERE name='game:game_finished' AND created_at>now()-make_interval(days=>${days}) GROUP BY 1 ORDER BY 2 DESC`;
    const abandoned=await sql`WITH fin AS (SELECT DISTINCT params->>'id' AS gid FROM international_site_events WHERE name IN ('game:game_finished','game:game_result') AND params ? 'id' AND created_at>now()-make_interval(days=>${days+1})),
      ab AS (SELECT DISTINCT ON (COALESCE(x.params->>'id',x.id::text)) x.params FROM international_site_events x LEFT JOIN fin ON fin.gid=x.params->>'id' WHERE x.name='game:game_abandoned' AND fin.gid IS NULL AND x.created_at>now()-make_interval(days=>${days}) ORDER BY COALESCE(x.params->>'id',x.id::text),x.created_at DESC)
      SELECT COALESCE(params->>'level','?') AS level,CASE WHEN params->>'moves' IS NULL THEN '?' WHEN (params->>'moves')::numeric=0 THEN '0' WHEN (params->>'moves')::numeric<=6 THEN '1-6' WHEN (params->>'moves')::numeric<=14 THEN '7-14' WHEN (params->>'moves')::numeric<=30 THEN '15-30' ELSE '31+' END AS moves,COALESCE(params->>'screen','?') AS screen,COALESCE(params->>'reason','?') AS reason,count(*)::int AS n FROM ab GROUP BY 1,2,3,4 ORDER BY 5 DESC LIMIT 200`;
    const screens=await sql`SELECT name,count(DISTINCT visit_id)::int AS visits FROM international_site_events WHERE kind='screen' AND created_at>now()-make_interval(days=>${days}) GROUP BY name ORDER BY 2 DESC LIMIT 40`;
    const buttons=await sql`SELECT label,COALESCE(params->>'screen','') AS screen,count(*)::int AS times,count(DISTINCT visit_id)::int AS visits FROM international_site_events WHERE kind='click' AND created_at>now()-make_interval(days=>${days}) GROUP BY 1,2 ORDER BY 3 DESC LIMIT 60`;
    out(res,200,{days,totals,results,started,reasons,abandoned,screens,buttons});return true;
  }
  if(path==='/api/admin/funnel'){
    // Game funnel by step (owner 13.12, applaw 3623): step name, language, time and the visit's source only.
    const days=daysOf(req);
    const steps=await sql`WITH v AS (SELECT visit_id,(array_agg(source ORDER BY created_at))[1] AS source FROM international_site_events WHERE created_at>now()-make_interval(days=>${days}) GROUP BY visit_id)
      SELECT e.lang,v.source,e.name,count(DISTINCT CASE WHEN e.player_id<>'' THEN e.player_id ELSE e.visit_id END)::int AS players FROM international_site_events e JOIN v USING(visit_id) WHERE e.name LIKE 'step:%' AND e.created_at>now()-make_interval(days=>${days}) GROUP BY 1,2,3 ORDER BY 1,2,3`;
    const back=await sql`SELECT lang,count(*)::int AS players FROM (SELECT lang,player_id FROM international_site_events WHERE name='step:open' AND player_id<>'' AND created_at>now()-make_interval(days=>${days}) GROUP BY 1,2 HAVING count(DISTINCT created_at::date)>=2) x GROUP BY 1`;
    // Game counters (02.01.2027): numbers per player, no ids in the answer. human = at least one tap on a button, a 30 s ping or a move.
    const counters=await sql`SELECT lang,human,name,params FROM (
      SELECT DISTINCT ON (e.pid,e.name,e.params->>'task') e.lang,h.human,h.board,e.name,e.params FROM (SELECT *,CASE WHEN player_id<>'' THEN player_id ELSE visit_id END AS pid FROM international_site_events WHERE name LIKE 'count:%' AND created_at>now()-make_interval(days=>${days})) e
      JOIN (SELECT CASE WHEN player_id<>'' THEN player_id ELSE visit_id END AS pid,bool_or(kind IN ('click','ping') OR name='step:first_move') AS human,bool_or(name='count:board') AS board FROM international_site_events WHERE created_at>now()-make_interval(days=>${days}) GROUP BY 1) h USING(pid)
      ORDER BY e.pid,e.name,e.params->>'task',(e.params->>'result'='solved') DESC NULLS LAST,e.created_at,e.id) x WHERE NOT (name='count:left_before_board' AND board) ORDER BY name,lang LIMIT 5000`;
    const stepsHuman=await sql`SELECT e.lang,e.name,count(DISTINCT e.pid)::int AS players FROM (SELECT lang,name,CASE WHEN player_id<>'' THEN player_id ELSE visit_id END AS pid FROM international_site_events WHERE name LIKE 'step:%' AND created_at>now()-make_interval(days=>${days})) e
      JOIN (SELECT CASE WHEN player_id<>'' THEN player_id ELSE visit_id END AS pid FROM international_site_events WHERE created_at>now()-make_interval(days=>${days}) GROUP BY 1 HAVING bool_or(kind IN ('click','ping') OR name='step:first_move')) h USING(pid) GROUP BY 1,2 ORDER BY 1,2`;
    out(res,200,{days,steps,back,counters,stepsHuman});return true;
  }
  if(path==='/api/admin/seo'){
    const rows=await sql`SELECT DISTINCT ON (kind) kind,taken_at,data FROM international_seo_snapshots ORDER BY kind,taken_at DESC`;
    out(res,200,{snapshots:Object.fromEntries(rows.map(r=>[r.kind,{taken_at:r.taken_at,data:r.data}]))});return true;
  }
  return false;
}

// ---- Help questions in the admin page ----
const num=v=>{const n=Number(v);return v!=null&&v!==''&&Number.isFinite(n)&&n>=0?Math.round(n):null;};
const code=v=>typeof v==='string'&&/^[a-z0-9_-]{1,30}$/i.test(v)?v:null;
// Board attached to a Help question (position, mode, bot level, last refused moves): validated, at most 2 KB.
const FEN=/^([pnbrqkPNBRQK1-8]{1,8}\/){7}[pnbrqkPNBRQK1-8]{1,8} [wb] (-|K?Q?k?q?) (-|[a-h][36]) \d{1,4} \d{1,4}$/;
const BOARD_MODES=new Set(['arena','puzzle','training','classic']);
const REFUSE_REASONS=new Set(['in_check','pinned','into_check','castle_moved','castle_blocked','castle_check','blocked','not_legal','opponent_piece']);
export function supportBoard(v){
  if(!v||typeof v!=='object'||Array.isArray(v))return null;
  const fen=String(v.fen||'').trim();
  if(fen.length>100||!FEN.test(fen)||!BOARD_MODES.has(v.mode))return null;
  const level=Number.isInteger(v.level)&&v.level>=1&&v.level<=20?v.level:undefined;
  const refused=(Array.isArray(v.refused)?v.refused:[]).slice(-5).filter(r=>r&&/^[a-h][1-8]$/.test(r.from)&&/^[a-h][1-8]$/.test(r.to)&&/^[pnbrqk]$/.test(r.piece)&&REFUSE_REASONS.has(r.reason)).map(r=>({from:r.from,to:r.to,piece:r.piece,reason:r.reason}));
  const board={fen,mode:v.mode,...(level?{level}:{}),refused};
  return JSON.stringify(board).length<=2048?board:null;
}
const BOARD_MODE_RU={arena:'Арена',puzzle:'Задача',training:'Испытание',classic:'Партия'};
const PIECE_RU={k:'Кр',q:'Ф',r:'Л',b:'С',n:'К',p:''},PIECE_WHO={k:'король',q:'ферзь',r:'ладья',b:'слон',n:'конь',p:'пешка'};
export function refuseRu(reason,piece){
  return ({in_check:'король под шахом, сначала защитить',pinned:'фигура связана: король остался бы под шахом',into_check:'король встал бы под шах',
    castle_moved:'рокировка нельзя: король или ладья уже ходили',castle_blocked:'рокировка нельзя: между королём и ладьёй стоят фигуры',
    castle_check:'рокировка нельзя: король под шахом или проходит битое поле',blocked:`${PIECE_WHO[piece]||'фигура'} не может перепрыгнуть фигуры`,
    opponent_piece:'эту фигуру соперника так не взять'})[reason]||'так фигура не ходит';
}
/** One line for the Telegram notification. */
export function boardLine(b){
  if(!b)return '';
  const head=`Доска: ${BOARD_MODE_RU[b.mode]||b.mode}${b.level?', уровень '+b.level:''}`;
  const last=b.refused.map(r=>`${PIECE_RU[r.piece]}${r.from}→${r.to} (${refuseRu(r.reason,r.piece)})`).join('; ');
  return head+(last?'; последние отказы: '+last:'; отказов не было')+`\nFEN: ${b.fen}`;
}
/** One /api/admin/support row: anonymous player id (to open the trail), registration date and a short, cleaned progress summary. */
export function supportRow(r){
  const w=r.world&&typeof r.world==='object'?r.world:null;
  const saved=num(w?.savedAt);
  const progress=w?{games:num(w.games),gamesPlayed:num(w.gamesPlayed),wins:num(w.wins),puzzles:num(w.puzzles),challenges:num(w.challenges),trainings:num(w.trainings),hero:code(w.hero),location:code(w.location),savedAt:saved&&saved>1e12?new Date(saved).toISOString():null}:null;
  return {id:r.id,ticket:String(r.id).slice(0,8).toUpperCase(),message:r.message,created_at:r.created_at,signed:!!r.signed,replies:r.replies||[],
    player_id:/^[a-f0-9]{16}$/.test(String(r.player_id||''))?r.player_id:null,
    board:supportBoard(r.board),
    account:r.signed?{registered_at:r.registered_at||null,progress,progress_at:r.progress_at||null}:null};
}
