import {createHash, randomBytes, randomInt, randomUUID, scrypt as scryptCallback, timingSafeEqual} from 'node:crypto';
import {promisify} from 'node:util';
import {neon} from '@neondatabase/serverless';
import {statsDb,ingest,seoImport,adminData,supportRow,supportBoard,boardLine} from './_stats.mjs';

const scrypt=promisify(scryptCallback), name='chezzies_international_session';
const sha=value=>createHash('sha256').update(value).digest('hex');
const out=(res,status,body)=>res.status(status).json(body);
const emailOf=value=>String(value||'').trim().toLowerCase();
const validEmail=value=>value.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const publicUser=u=>({id:u.id,email:u.email,childName:u.child_name,provider:'email'});
let initialized;
async function db(){
  const sql=neon(process.env.DATABASE_URL);
  initialized||=(async()=>{
    await sql`CREATE TABLE IF NOT EXISTS international_users (id UUID PRIMARY KEY,email TEXT NOT NULL UNIQUE,child_name TEXT NOT NULL,password_hash TEXT NOT NULL,created_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
    await sql`CREATE TABLE IF NOT EXISTS international_sessions (token_hash TEXT PRIMARY KEY,user_id UUID NOT NULL REFERENCES international_users(id) ON DELETE CASCADE,expires_at TIMESTAMPTZ NOT NULL)`;
    await sql`CREATE INDEX IF NOT EXISTS international_sessions_user_idx ON international_sessions(user_id)`;
    await sql`CREATE TABLE IF NOT EXISTS international_world_saves (user_id UUID PRIMARY KEY REFERENCES international_users(id) ON DELETE CASCADE,save_json JSONB NOT NULL,updated_at BIGINT NOT NULL)`;
    await sql`CREATE TABLE IF NOT EXISTS international_player_progress (user_id UUID PRIMARY KEY REFERENCES international_users(id) ON DELETE CASCADE,progress_json JSONB NOT NULL,updated_at TIMESTAMPTZ NOT NULL)`;
    await sql`CREATE TABLE IF NOT EXISTS international_reset_tokens (token_hash TEXT PRIMARY KEY,user_id UUID NOT NULL REFERENCES international_users(id) ON DELETE CASCADE,expires_at TIMESTAMPTZ NOT NULL,used_at TIMESTAMPTZ)`;
    await sql`CREATE TABLE IF NOT EXISTS international_auth_attempts (key_hash TEXT PRIMARY KEY,attempts INTEGER NOT NULL,window_start TIMESTAMPTZ NOT NULL)`;
    await sql`CREATE TABLE IF NOT EXISTS international_support_requests (id UUID PRIMARY KEY,user_id UUID REFERENCES international_users(id) ON DELETE SET NULL,message TEXT NOT NULL,created_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
    await sql`ALTER TABLE international_support_requests ADD COLUMN IF NOT EXISTS guest_hash TEXT`;
    await sql`ALTER TABLE international_support_requests ADD COLUMN IF NOT EXISTS telegram_message_id BIGINT`;
    await sql`CREATE UNIQUE INDEX IF NOT EXISTS international_support_telegram_idx ON international_support_requests(telegram_message_id)`;
    await sql`CREATE INDEX IF NOT EXISTS international_support_guest_idx ON international_support_requests(guest_hash)`;
    await sql`ALTER TABLE international_support_requests ADD COLUMN IF NOT EXISTS player_id TEXT`;
    await sql`ALTER TABLE international_support_requests ADD COLUMN IF NOT EXISTS board JSONB`;
    await sql`CREATE TABLE IF NOT EXISTS international_support_replies (id BIGSERIAL PRIMARY KEY,request_id UUID NOT NULL REFERENCES international_support_requests(id) ON DELETE CASCADE,telegram_message_id BIGINT NOT NULL UNIQUE,message TEXT NOT NULL,created_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
  })().catch(e=>{initialized=undefined;throw e;});
  await initialized;return sql;
}
// Feedback popup (owner 25.11): text only, no voice, no name or contacts. Answers are short choices + free text.
let feedbackReady;
const FB_AGE=['4-6','7-9','10-12','13+','adult'],FB_SINCE=['new','months','year','years'];
const fbText=v=>String(v||'').replace(/\s+/g,' ').trim().slice(0,1000);
async function feedbackDb(sql){feedbackReady||=(async()=>{
  await sql`CREATE TABLE IF NOT EXISTS international_feedback (id BIGSERIAL PRIMARY KEY,player_id TEXT,lang TEXT,age TEXT,chess_since TEXT,liked TEXT,disliked TEXT,problems TEXT,friends TEXT,ideas TEXT,hero TEXT,games INTEGER,country TEXT,device TEXT,created_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
  await sql`CREATE INDEX IF NOT EXISTS international_feedback_created_idx ON international_feedback(created_at DESC)`;
})().catch(e=>{feedbackReady=undefined;throw e;});await feedbackReady;}
async function hashPassword(password){const salt=randomBytes(16).toString('hex');return `scrypt:${salt}:${(await scrypt(password,salt,64)).toString('hex')}`;}
async function verifyPassword(password,stored){const [a,s,h]=String(stored).split(':');if(a!=='scrypt'||!/^[a-f0-9]{32}$/.test(s)||!/^[a-f0-9]{128}$/.test(h))return false;return timingSafeEqual(await scrypt(password,s,64),Buffer.from(h,'hex'));}
function tokenOf(req){return String(req.headers.cookie||'').match(/(?:^|;\s*)chezzies_international_session=([^;]*)/)?.[1]||'';}
function guestOf(req){return String(req.headers.cookie||'').match(/(?:^|;\s*)chezzies_support_guest=([a-f0-9]{64})(?:;|$)/)?.[1]||'';}
function setGuestCookie(req,res,token){res.appendHeader('Set-Cookie',`chezzies_support_guest=${token}; Path=/api/support; HttpOnly; SameSite=Lax; Max-Age=31536000${process.env.VERCEL==='1'||req.headers['x-forwarded-proto']==='https'?'; Secure':''}`);}
const webhookSecret=()=>sha(`chezzies-telegram-webhook:${process.env.TELEGRAM_BOT_TOKEN||''}`);
let webhookReady=false;
async function registerWebhook(){
  if(webhookReady||process.env.VERCEL_ENV!=='production')return;
  const response=await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/setWebhook`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({url:'https://chezzies.app/api/support/telegram-webhook/',secret_token:webhookSecret(),allowed_updates:['message'],drop_pending_updates:false}),signal:AbortSignal.timeout(10000)});
  const result=await response.json();if(!response.ok||!result.ok)throw Error('telegram-webhook-registration-failed');
  webhookReady=true;
}
function setCookie(req,res,token,age){res.setHeader('Set-Cookie',`${name}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${age}${process.env.VERCEL==='1'||req.headers['x-forwarded-proto']==='https'?'; Secure':''}`);}
async function currentUser(sql,req){const token=tokenOf(req);if(!/^[a-f0-9]{64}$/.test(token))return null;const r=await sql`SELECT u.id,u.email,u.child_name FROM international_sessions s JOIN international_users u ON u.id=s.user_id WHERE s.token_hash=${sha(token)} AND s.expires_at>now() LIMIT 1`;return r[0]||null;}
async function session(sql,req,res,id){const token=randomBytes(32).toString('hex');await sql`INSERT INTO international_sessions(token_hash,user_id,expires_at) VALUES(${sha(token)},${id},now()+interval '30 days')`;setCookie(req,res,token,2592000);}
async function limited(sql,key,max=8){const r=await sql`INSERT INTO international_auth_attempts(key_hash,attempts,window_start) VALUES(${sha(key)},1,now()) ON CONFLICT(key_hash) DO UPDATE SET attempts=CASE WHEN international_auth_attempts.window_start<now()-interval '15 minutes' THEN 1 ELSE international_auth_attempts.attempts+1 END,window_start=CASE WHEN international_auth_attempts.window_start<now()-interval '15 minutes' THEN now() ELSE international_auth_attempts.window_start END RETURNING attempts`;return r[0].attempts>max;}
function validSave(s){return s&&s.version===1&&s.player&&['inventor','mage','knight',null].includes(s.player.selectedCharacter)&&Array.isArray(s.worldProgress?.completedChallenges)&&Array.isArray(s.games)&&s.mastery&&typeof s.mastery==='object'&&!Array.isArray(s.mastery)&&Number.isSafeInteger(s.updatedAt)&&s.updatedAt>=0&&s.updatedAt<Date.now()+86400000;}
async function sendResetEmail(email,token){const base=process.env.VERCEL_ENV==='preview'&&process.env.VERCEL_URL?`https://${process.env.VERCEL_URL}`:'https://chezzies.app';const link=`${base}/play/reset-password/?token=${encodeURIComponent(token)}`;const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.RESET_EMAIL_FROM,to:email,subject:'Reset your CHEZZIES password',text:`Open this link to reset your CHEZZIES password:\n${link}\n\nThis link expires in one hour. If you did not request it, ignore this email.`,html:`<p>Open the button below to reset your CHEZZIES password.</p><p><a href="${link}">Reset password</a></p><p>This link expires in one hour. If you did not request it, ignore this email.</p>`}),signal:AbortSignal.timeout(10000)});if(!r.ok)throw Error('reset-email-failed');}

const clientIp=req=>String(req.headers['x-forwarded-for']||req.socket?.remoteAddress||'unknown').split(',')[0].trim();
function adminTokenOf(req){return String(req.headers.cookie||'').match(/(?:^|;\s*)chezzies_admin=([a-f0-9]{64})(?:;|$)/)?.[1]||'';}
// Read-only key for the owner's agent console (pult, owner 06.12.2026): GET admin data only, never codes/replies/logout.
// Only the SHA-256 of the key is stored here; the key itself lives in the console's secrets.
const PULT_READ_SHA='e9087e4bac2ab41a056e5ea1001f971638d85e00451c0e0d308ce43e1f4827bc';
function pultReader(req){const k=String(req.headers['x-pult-key']||'');return req.method==='GET'&&/^[a-f0-9]{64}$/.test(k)&&sha(k)===PULT_READ_SHA;}
async function isAdmin(sql,req){const t=adminTokenOf(req);if(!t)return false;const r=await sql`SELECT 1 FROM international_admin_sessions WHERE token_hash=${sha(t)} AND expires_at>now() LIMIT 1`;return r.length>0;}
async function tg(method,body){try{const r=await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/${method}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(10000)});return await r.json();}catch{return null;}}

export default async function account(req,res,path){
  if(path==='/api/world/health')return out(res,200,{mode:'production',production:true,version:1});
  let sql;try{sql=await db();}catch(e){console.error('[account database]',e.message);return out(res,503,{error:'Account storage is temporarily unavailable. Guest play still works.'});}
  try{
    const b=typeof req.body==='string'?JSON.parse(req.body):req.body||{};
    // ---- Owner admin: anonymous visit statistics and Help questions ----
    if(path==='/api/site-events'||path.startsWith('/api/admin/'))await statsDb(sql);
    if(path==='/api/site-events')return ingest(sql,req,res,b);
    if(path==='/api/feedback'){
      await feedbackDb(sql);
      const f={liked:fbText(b.liked),disliked:fbText(b.disliked),problems:fbText(b.problems),friends:fbText(b.friends),ideas:fbText(b.ideas)};
      const age=FB_AGE.includes(b.age)?b.age:null,since=FB_SINCE.includes(b.since)?b.since:null;
      if(!Object.values(f).some(Boolean)&&!age&&!since)return out(res,400,{error:'Please answer at least one question.'});
      const address=String(req.headers['x-forwarded-for']||req.socket?.remoteAddress||'unknown').split(',')[0].trim();
      if(await limited(sql,`feedback:${sha(address)}`,3))return out(res,429,{error:'Thank you! We already have your answers.'});
      const country=/^[A-Z]{2}$/.test(String(req.headers['x-vercel-ip-country']||''))?String(req.headers['x-vercel-ip-country']):null;
      const player=/^[A-Za-z0-9_-]{6,64}$/.test(String(b.p||''))?String(b.p):null,lang=b.lang==='es'?'es':'en',hero=/^[a-z_]{2,20}$/.test(String(b.hero||''))?String(b.hero):null;
      const games=Number.isInteger(b.games)&&b.games>=0&&b.games<100000?b.games:null,device=/Mobi|Android|iPhone/i.test(String(req.headers['user-agent']||''))?'phone':'desktop';
      await sql`INSERT INTO international_feedback(player_id,lang,age,chess_since,liked,disliked,problems,friends,ideas,hero,games,country,device) VALUES(${player},${lang},${age},${since},${f.liked||null},${f.disliked||null},${f.problems||null},${f.friends||null},${f.ideas||null},${hero},${games},${country},${device})`;
      // Telegram gets only a short notice; the answers themselves stay in the admin page.
      if(process.env.TELEGRAM_BOT_TOKEN&&process.env.TELEGRAM_CHAT_ID)await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:process.env.TELEGRAM_CHAT_ID,text:`CHEZZIES: новый отзыв (${lang.toUpperCase()}${country?', '+country:''}) — chezzies.app/admin/#feedback`,disable_web_page_preview:true}),signal:AbortSignal.timeout(8000)}).catch(()=>{});
      return out(res,200,{ok:true});
    }
    if(path==='/api/admin/seo-import')return seoImport(sql,req,res,b);
    if(path==='/api/admin/code'){
      if(!process.env.TELEGRAM_BOT_TOKEN||!process.env.TELEGRAM_CHAT_ID)return out(res,503,{error:'Telegram не настроен'});
      if(await limited(sql,`admincode:${clientIp(req)}`,3))return out(res,429,{error:'Слишком часто. Подождите 15 минут.'});
      const code=String(randomInt(100000,1000000));
      await sql`INSERT INTO international_admin_codes(code_hash,expires_at) VALUES(${sha('admin:'+code)},now()+interval '10 minutes') ON CONFLICT(code_hash) DO UPDATE SET expires_at=EXCLUDED.expires_at,used_at=NULL`;
      const t=await tg('sendMessage',{chat_id:process.env.TELEGRAM_CHAT_ID,text:`🔐 Код входа в админку CHEZZIES: ${code}\nДействует 10 минут. Если вы его не запрашивали — просто не используйте.`});
      return t?.ok?out(res,200,{ok:true}):out(res,502,{error:'Не удалось отправить код в Telegram'});
    }
    if(path==='/api/admin/login'){
      if(await limited(sql,`adminlogin:${clientIp(req)}`,5))return out(res,429,{error:'Слишком много попыток. Подождите 15 минут.'});
      const code=String(b.code||'').trim();if(!/^\d{6}$/.test(code))return out(res,400,{error:'Нужен 6-значный код'});
      const r=await sql`UPDATE international_admin_codes SET used_at=now() WHERE code_hash=${sha('admin:'+code)} AND used_at IS NULL AND expires_at>now() RETURNING code_hash`;
      if(!r.length)return out(res,401,{error:'Код неверный или устарел'});
      const token=randomBytes(32).toString('hex');
      await sql`INSERT INTO international_admin_sessions(token_hash,expires_at) VALUES(${sha(token)},now()+interval '7 days')`;
      res.setHeader('Set-Cookie',`chezzies_admin=${token}; Path=/api/admin; HttpOnly; SameSite=Strict; Max-Age=604800${process.env.VERCEL==='1'?'; Secure':''}`);
      return out(res,200,{ok:true});
    }
    if(path.startsWith('/api/admin/')&&!pultReader(req)&&!await isAdmin(sql,req))return out(res,401,{error:'Нужен вход'});
    if(path==='/api/admin/logout'){const t=adminTokenOf(req);if(t)await sql`DELETE FROM international_admin_sessions WHERE token_hash=${sha(t)}`;res.setHeader('Set-Cookie','chezzies_admin=; Path=/api/admin; HttpOnly; SameSite=Strict; Max-Age=0');return out(res,200,{ok:true});}
    if(req.method==='GET'&&await adminData(sql,req,res,path))return;
    if(path==='/api/admin/feedback'){await feedbackDb(sql);const rows=await sql`SELECT id,player_id,lang,age,chess_since,liked,disliked,problems,friends,ideas,hero,games,country,device,created_at FROM international_feedback ORDER BY created_at DESC LIMIT 300`;return out(res,200,{feedback:rows});}
    if(path==='/api/admin/support'){
      // Account facts for signed-in askers: registration date and a short game summary only (no e-mail, child name or password data).
      const rows=await sql`SELECT r.id,r.message,r.created_at,r.player_id,r.board,(r.user_id IS NOT NULL) AS signed,u.created_at AS registered_at,
        CASE WHEN w.user_id IS NULL THEN NULL ELSE json_build_object('games',CASE WHEN jsonb_typeof(w.save_json->'games')='array' THEN jsonb_array_length(w.save_json->'games') END,
          'gamesPlayed',w.save_json#>>'{achievements,gamesPlayed}','wins',w.save_json#>>'{achievements,wins}','puzzles',w.save_json#>>'{achievements,puzzlesSolved}',
          'challenges',CASE WHEN jsonb_typeof(w.save_json#>'{worldProgress,completedChallenges}')='array' THEN jsonb_array_length(w.save_json#>'{worldProgress,completedChallenges}') END,
          'trainings',CASE WHEN jsonb_typeof(w.save_json->'trainingSessions')='array' THEN jsonb_array_length(w.save_json->'trainingSessions') END,
          'hero',w.save_json#>>'{player,selectedCharacter}','location',w.save_json#>>'{worldProgress,location}','savedAt',w.updated_at) END AS world,
        pp.updated_at AS progress_at,
        COALESCE((SELECT json_agg(json_build_object('message',p.message,'createdAt',p.created_at) ORDER BY p.created_at) FROM international_support_replies p WHERE p.request_id=r.id),'[]'::json) AS replies
        FROM international_support_requests r LEFT JOIN international_users u ON u.id=r.user_id LEFT JOIN international_world_saves w ON w.user_id=r.user_id LEFT JOIN international_player_progress pp ON pp.user_id=r.user_id
        ORDER BY r.created_at DESC LIMIT 200`;
      return out(res,200,{requests:rows.map(supportRow)});
    }
    if(path==='/api/admin/reply'){
      const text=String(b.text||'').trim();if(!/^[0-9a-f-]{36}$/.test(String(b.id||'')))return out(res,400,{error:'Нет вопроса'});if(!text||text.length>4000)return out(res,400,{error:'Пустой или слишком длинный ответ'});
      const r=await sql`SELECT id,telegram_message_id FROM international_support_requests WHERE id=${String(b.id||'')}::uuid LIMIT 1`;if(!r[0])return out(res,404,{error:'Вопрос не найден'});
      const t=await tg('sendMessage',{chat_id:process.env.TELEGRAM_CHAT_ID,text:`Ответ из админки на #${String(r[0].id).slice(0,8).toUpperCase()}:\n\n${text}`,...(r[0].telegram_message_id?{reply_parameters:{message_id:Number(r[0].telegram_message_id),allow_sending_without_reply:true}}:{})});
      if(!t?.ok)return out(res,502,{error:'Telegram не принял ответ, попробуйте ещё раз'});
      await sql`INSERT INTO international_support_replies(request_id,telegram_message_id,message) VALUES(${r[0].id},${t.result.message_id},${text})`;
      return out(res,200,{ok:true});
    }
    if(path==='/api/support/telegram-webhook'){
      const received=String(req.headers['x-telegram-bot-api-secret-token']||'');
      const expected=webhookSecret();
      if(!process.env.TELEGRAM_BOT_TOKEN||received.length!==expected.length||!timingSafeEqual(Buffer.from(received),Buffer.from(expected)))return out(res,403,{error:'Forbidden'});
      if(Buffer.byteLength(JSON.stringify(b))>100000)return out(res,413,{error:'Update is too large'});
      const message=b.message;
      if(String(message?.chat?.id)!==String(process.env.TELEGRAM_CHAT_ID)||message?.from?.is_bot||!Number.isSafeInteger(message?.message_id)||!Number.isSafeInteger(message?.reply_to_message?.message_id)||typeof message?.text!=='string')return out(res,200,{ok:true});
      const reply=message.text.trim();if(!reply||reply.length>4000)return out(res,200,{ok:true});
      const parent=message.reply_to_message.message_id;
      const request=await sql`SELECT id FROM international_support_requests WHERE telegram_message_id=${parent} UNION SELECT request_id AS id FROM international_support_replies WHERE telegram_message_id=${parent} LIMIT 1`;
      if(request[0])await sql`INSERT INTO international_support_replies(request_id,telegram_message_id,message) VALUES(${request[0].id},${message.message_id},${reply}) ON CONFLICT(telegram_message_id) DO NOTHING`;
      return out(res,200,{ok:true});
    }
    if(path==='/api/support/my'){
      const u=await currentUser(sql,req),guest=guestOf(req);
      if(!u&&!guest)return out(res,200,{requests:[]});
      const requests=await sql`SELECT id,message,created_at FROM (SELECT id,message,created_at FROM international_support_requests WHERE (${u?.id||null}::uuid IS NOT NULL AND user_id=${u?.id||null}) OR (${guest?sha(guest):null}::text IS NOT NULL AND guest_hash=${guest?sha(guest):null}) ORDER BY created_at DESC LIMIT 50) recent ORDER BY created_at ASC`;
      const ids=requests.map(r=>r.id);
      const replies=ids.length?await sql`SELECT request_id,message,created_at FROM international_support_replies WHERE request_id=ANY(${ids}::uuid[]) ORDER BY created_at ASC`:[];
      return out(res,200,{requests:requests.map(r=>({ticket:r.id.slice(0,8).toUpperCase(),message:r.message,createdAt:r.created_at,replies:replies.filter(a=>a.request_id===r.id).map(a=>({message:a.message,createdAt:a.created_at}))}))});
    }
    if(path==='/api/support/messages'){
      const message=String(b.message||'').trim();
      if(!message||message.length>2000)return out(res,400,{error:'Write a question of up to 2,000 characters.'});
      if(!process.env.TELEGRAM_BOT_TOKEN||!process.env.TELEGRAM_CHAT_ID)return out(res,503,{error:'Support is temporarily unavailable. Please try again later.'});
      await registerWebhook();
      const u=await currentUser(sql,req);
      const address=String(req.headers['x-forwarded-for']||req.socket?.remoteAddress||'unknown').split(',')[0].trim();
      if(await limited(sql,`support:${u?.id||sha(address)}`,5))return out(res,429,{error:'Too many questions. Please try again later.'});
      const id=randomUUID(),ticket=id.slice(0,8).toUpperCase(),board=supportBoard(b.board),line=boardLine(board);
      const telegram=await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,{
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({chat_id:process.env.TELEGRAM_CHAT_ID,text:`CHEZZIES question #${ticket}\n\n${message}${line?'\n\n'+line:''}`,disable_web_page_preview:true}),
        signal:AbortSignal.timeout(10000)
      });
      const sent=await telegram.json();
      if(!telegram.ok||!sent.ok||!Number.isSafeInteger(sent.result?.message_id))return out(res,502,{error:'Could not deliver your question. Please try again later.'});
      const guest=guestOf(req)||randomBytes(32).toString('hex');
      const player=/^[a-f0-9]{16}$/.test(String(b.p||''))?String(b.p):null;
      await sql`INSERT INTO international_support_requests(id,user_id,guest_hash,telegram_message_id,message,player_id,board) VALUES(${id},${u?.id||null},${sha(guest)},${sent.result.message_id},${message},${player},${board?JSON.stringify(board):null}::jsonb)`;
      if(!guestOf(req))setGuestCookie(req,res,guest);
      return out(res,201,{ticket});
    }
    if(path==='/api/auth/register'){
      const email=emailOf(b.email),password=String(b.password||''),childName=String(b.childName||'').trim();
      if(!validEmail(email))return out(res,400,{error:'Enter a valid email address'});
      if(password.length<8||password.length>256)return out(res,400,{error:'Use 8 to 256 characters for your password'});
      if(!childName||childName.length>80)return out(res,400,{error:'Enter a child name of up to 80 characters'});
      if(await limited(sql,`register:${email}`,5))return out(res,429,{error:'Too many attempts. Try again later.'});
      const id=randomUUID(),r=await sql`INSERT INTO international_users(id,email,child_name,password_hash) VALUES(${id},${email},${childName},${await hashPassword(password)}) ON CONFLICT(email) DO NOTHING RETURNING id,email,child_name`;
      if(!r.length)return out(res,409,{error:'This email is already registered. Sign in or reset your password.'});
      await session(sql,req,res,id);return out(res,201,{user:publicUser(r[0])});
    }
    if(path==='/api/auth/login'){
      const email=emailOf(b.email),password=String(b.password||'');
      if(!validEmail(email)||!password)return out(res,401,{error:'Incorrect email or password'});
      if(await limited(sql,`login:${email}`))return out(res,429,{error:'Too many attempts. Try again later.'});
      const r=await sql`SELECT id,email,child_name,password_hash FROM international_users WHERE email=${email} LIMIT 1`;
      if(!r[0]||!(await verifyPassword(password,r[0].password_hash)))return out(res,401,{error:'Incorrect email or password'});
      await sql`DELETE FROM international_auth_attempts WHERE key_hash=${sha(`login:${email}`)}`;
      await session(sql,req,res,r[0].id);return out(res,200,{user:publicUser(r[0])});
    }
    if(path==='/api/auth/me'){const u=await currentUser(sql,req);return out(res,200,{user:u?publicUser(u):null});}
    if(path==='/api/auth/logout'){const t=tokenOf(req);if(t)await sql`DELETE FROM international_sessions WHERE token_hash=${sha(t)}`;setCookie(req,res,'',0);return out(res,200,{ok:true});}
    if(path==='/api/auth/request-password-reset'){
      const email=emailOf(b.email);if(!validEmail(email))return out(res,400,{error:'Enter a valid email address'});
      if(!process.env.RESEND_API_KEY||!process.env.RESET_EMAIL_FROM)return out(res,503,{error:'Password reset email is not configured yet. Please contact support.'});
      if(await limited(sql,`reset:${email}`,3))return out(res,429,{error:'Too many requests. Try again later.'});
      const r=await sql`SELECT id,email FROM international_users WHERE email=${email} LIMIT 1`;
      if(r[0]){const token=randomBytes(32).toString('hex');await sql`INSERT INTO international_reset_tokens(token_hash,user_id,expires_at) VALUES(${sha(token)},${r[0].id},now()+interval '1 hour')`;await sendResetEmail(r[0].email,token);}
      return out(res,200,{ok:true});
    }
    if(path==='/api/auth/reset-password'){
      const token=String(b.token||''),password=String(b.password||'');
      if(!/^[a-f0-9]{64}$/.test(token))return out(res,400,{error:'This link has expired or has already been used'});
      if(password.length<8||password.length>256)return out(res,400,{error:'Use 8 to 256 characters for your password'});
      const r=await sql`UPDATE international_reset_tokens SET used_at=now() WHERE token_hash=${sha(token)} AND used_at IS NULL AND expires_at>now() RETURNING user_id`;
      if(!r.length)return out(res,400,{error:'This link has expired or has already been used'});
      await sql`UPDATE international_users SET password_hash=${await hashPassword(password)} WHERE id=${r[0].user_id}`;
      await sql`DELETE FROM international_sessions WHERE user_id=${r[0].user_id}`;
      return out(res,200,{ok:true});
    }
    const u=await currentUser(sql,req);if(!u)return out(res,401,{error:'login-required'});
    if(path==='/api/player/progress'&&req.method==='GET'){
      const r=await sql`SELECT progress_json,updated_at FROM international_player_progress WHERE user_id=${u.id}`;
      return out(res,200,{progress:r[0]?.progress_json||null,updatedAt:r[0]?.updated_at||null});
    }
    if(path==='/api/player/progress'&&req.method==='PUT'){
      const progress=b.progress;
      if(!progress||typeof progress!=='object'||Array.isArray(progress))return out(res,400,{error:'Invalid progress.'});
      const text=JSON.stringify(progress);
      if(Buffer.byteLength(text)>500000)return out(res,413,{error:'Progress is too large.'});
      const now=new Date().toISOString(),r=await sql`INSERT INTO international_player_progress(user_id,progress_json,updated_at)
        VALUES(${u.id},${text}::jsonb,${now}) ON CONFLICT(user_id) DO UPDATE
        SET progress_json=excluded.progress_json,updated_at=excluded.updated_at RETURNING progress_json,updated_at`;
      return out(res,200,{ok:true,progress:r[0].progress_json,updatedAt:r[0].updated_at});
    }
    if(path==='/api/world/account'&&req.method==='GET'){const r=await sql`SELECT save_json FROM international_world_saves WHERE user_id=${u.id}`;return r.length?out(res,200,r[0].save_json):out(res,404,{});}
    if(path==='/api/world/account'&&req.method==='PUT'){
      if(!validSave(b))return out(res,400,{error:'invalid-save'});
      const text=JSON.stringify(b);if(Buffer.byteLength(text)>4*1024*1024)return out(res,413,{error:'Save is too large.'});
      const r=await sql`INSERT INTO international_world_saves(user_id,save_json,updated_at) VALUES(${u.id},${text}::jsonb,${b.updatedAt}) ON CONFLICT(user_id) DO UPDATE SET save_json=excluded.save_json,updated_at=excluded.updated_at WHERE international_world_saves.updated_at<=excluded.updated_at RETURNING user_id`;
      return r.length?out(res,200,{saved:true}):out(res,409,{error:'newer-save'});
    }
    return out(res,404,{error:'This endpoint is not available.'});
  }catch(e){console.error('[account api]',e.message);return out(res,500,{error:'Account request failed. Please try again.'});}
}
