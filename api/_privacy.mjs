// Privacy rules for first-party statistics (owner decision 07.12, applaw):
// - EU/EEA + UK + CH: the browser stores nothing for statistics. Returns are counted on the server with a
//   pseudonymous mark = hash(IP + User-Agent + monthly salt). The salt is random, secret, kept only for the
//   current UTC month and deleted on rotation. Raw IP is never written to the statistics tables.
// - Sec-GPC: 1 or DNT: 1: not counted at all.
// - Everyone else: unchanged (random device id kept in the browser).
// No JS fingerprinting: only what the browser sends by itself (IP, User-Agent).
import {createHash,randomBytes} from 'node:crypto';

export const EU_COUNTRIES=new Set(['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE',
  'IS','LI','NO','GB','CH']);
const header=(req,k)=>String(req?.headers?.[k]??'').trim();
export const countryOf=req=>{const c=header(req,'x-vercel-ip-country').toUpperCase();return /^[A-Z]{2}$/.test(c)?c:'';};
export const optedOut=req=>header(req,'sec-gpc')==='1'||header(req,'dnt')==='1';
/** 'off' — do not count; 'eu' — server-side mark only, nothing in the browser; 'std' — as before.
 * Unknown country is treated as EU: the stricter rule is the safe default. */
export function privacyMode(req){
  if(optedOut(req))return 'off';
  const c=countryOf(req);
  return !c||EU_COUNTRIES.has(c)?'eu':'std';
}
export const monthKey=(d=new Date())=>d.toISOString().slice(0,7);
export const dayKey=(d=new Date())=>d.toISOString().slice(0,10);
export function clientIp(req){
  const f=header(req,'x-forwarded-for').split(',')[0].trim();
  return f||header(req,'x-real-ip');
}
/** Pseudonymous 16-hex mark. Same person, same browser, same month → same mark; next month → unrelated. */
export function markOf(salt,ip,ua,extra=''){
  return createHash('sha256').update(salt).update('\0').update(ip).update('\0').update(ua).update('\0').update(extra).digest('hex').slice(0,16);
}
let cached={month:'',salt:''};
/** The current month's salt; created on first use, previous months' salts are deleted. */
export async function monthSalt(sql,now=new Date()){
  const month=monthKey(now);
  if(cached.month===month)return cached.salt;
  await sql`CREATE TABLE IF NOT EXISTS international_stats_salt (month TEXT PRIMARY KEY,salt TEXT NOT NULL)`;
  await sql`INSERT INTO international_stats_salt(month,salt) VALUES(${month},${randomBytes(32).toString('hex')}) ON CONFLICT (month) DO NOTHING`;
  await sql`DELETE FROM international_stats_salt WHERE month<>${month}`;
  const rows=await sql`SELECT salt FROM international_stats_salt WHERE month=${month}`;
  cached={month,salt:rows[0].salt};
  return cached.salt;
}
