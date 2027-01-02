import neonAccount from './neon-account.mjs';
import {privacyMode} from './_privacy.mjs';
const methods=new Map([
 ['/api/site-events',['GET','POST']],['/api/admin/code',['POST']],['/api/admin/login',['POST']],['/api/admin/logout',['POST']],['/api/admin/stats',['GET']],['/api/admin/players',['GET']],['/api/admin/player',['GET']],['/api/admin/retention',['GET']],['/api/admin/funnel',['GET']],['/api/admin/games',['GET']],['/api/admin/seo',['GET']],['/api/admin/seo-import',['POST']],['/api/admin/support',['GET']],['/api/admin/feedback',['GET']],['/api/feedback',['POST']],['/api/admin/reply',['POST']],
 ['/api/auth/register',['POST']],['/api/auth/login',['POST']],['/api/auth/logout',['POST']],['/api/auth/me',['GET']],['/api/auth/request-password-reset',['POST']],['/api/auth/reset-password',['POST']],['/api/player/progress',['GET','PUT']],['/api/world/account',['GET','PUT']],['/api/world/health',['GET']],['/api/support/my',['GET']],['/api/support/messages',['POST']],['/api/support/telegram-webhook',['POST']]
]);
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 const path=req.query?.route ? '/api/'+String(req.query.route).replace(/\/$/,'') : new URL(req.url,'https://chezzies.app').pathname.replace(/\/$/,'');
 if(!methods.get(path)?.includes(req.method))return res.status(404).json({error:'This endpoint is not available.'});
 const host=process.env.VERCEL_URL;
 const origins=new Set(['https://chezzies.app','https://www.chezzies.app',host?'https://'+host:'',process.env.VERCEL_BRANCH_URL?'https://'+process.env.VERCEL_BRANCH_URL:'']);
 if(req.headers.origin&&!origins.has(req.headers.origin))return res.status(403).json({error:'This origin is not allowed.'});
 // The page asks once how it may count: 'eu' (store nothing), 'off' (GPC/DNT) or 'std'. No database needed.
 if(path==='/api/site-events'&&req.method==='GET'){res.setHeader('Cache-Control','private, no-store');res.setHeader('Vary','Sec-GPC, DNT, X-Vercel-IP-Country');return res.status(200).json({mode:privacyMode(req)});}
 if(process.env.DATABASE_URL)return neonAccount(req,res,path);
 if(!process.env.CHEZZIES_API_ORIGIN||!process.env.API_BRIDGE_TOKEN)return res.status(503).json({error:'Account service is not connected yet. You can continue playing as a guest.'});
 let upstream;try{upstream=new URL(process.env.CHEZZIES_API_ORIGIN);if(upstream.protocol!=='https:'||upstream.username||upstream.password||/(^|\.)chezzies\.ru$/.test(upstream.hostname))throw Error();}catch{return res.status(503).json({error:'The international account service is not configured correctly.'});}
 const target=new URL(path,upstream);const query=new URL(req.url,'https://chezzies.app').searchParams;
 // Preserve only the existing support guest identifier; never forward arbitrary destinations.
 if(path==='/api/support/my'&&query.has('guestId'))target.searchParams.set('guestId',query.get('guestId'));
 const cookie=String(req.headers.cookie||'').split(';').map(s=>s.trim()).find(s=>s.startsWith('chezzies_international_session='));
 const body=req.method==='GET'?undefined:typeof req.body==='string'?req.body:JSON.stringify(req.body||{});
 if(body&&Buffer.byteLength(body)>4*1024*1024)return res.status(413).json({error:'Request is too large.'});
 try{const response=await fetch(target,{method:req.method,headers:{'Content-Type':'application/json','x-chezzies-bridge':process.env.API_BRIDGE_TOKEN,...(cookie?{Cookie:cookie}:{})},body,redirect:'manual',signal:AbortSignal.timeout(15000)});
  const session=response.headers.getSetCookie?.()||[];for(const value of session){if(value.startsWith('chezzies_international_session='))res.setHeader('Set-Cookie',value.replace(/;\s*Domain=[^;]*/gi,''));}
  res.setHeader('Content-Type','application/json');return res.status(response.status).send(await response.text());
 }catch{return res.status(502).json({error:'The account service is temporarily unavailable. Please try again.'});}
}

