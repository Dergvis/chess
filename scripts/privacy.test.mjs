import test from 'node:test';
import assert from 'node:assert/strict';
import {privacyMode,markOf,clientIp,EU_COUNTRIES,monthSalt} from '../api/_privacy.mjs';
const req=h=>({headers:h});
test('Mode: EU/EEA, UK and CH store nothing; GPC/DNT are not counted; others unchanged',()=>{
 for(const c of ['ES','DE','FR','IE','GB','CH','NO','IS','LI'])assert.equal(privacyMode(req({'x-vercel-ip-country':c})),'eu',c);
 for(const c of ['US','MX','AR','CO','CL','PE','EC','BR'])assert.equal(privacyMode(req({'x-vercel-ip-country':c})),'std',c);
 assert.equal(privacyMode(req({'x-vercel-ip-country':'US','sec-gpc':'1'})),'off');
 assert.equal(privacyMode(req({'x-vercel-ip-country':'MX','dnt':'1'})),'off');
 assert.equal(privacyMode(req({'x-vercel-ip-country':'ES','sec-gpc':'1'})),'off');
 assert.equal(privacyMode(req({})),'eu');   // unknown country: the stricter rule
 assert.equal(EU_COUNTRIES.size,32);
});
test('Mark: stable within a salt, unrelated across salts, no raw IP inside',()=>{
 const a=markOf('s1','203.0.113.7','UA'),b=markOf('s1','203.0.113.7','UA'),c=markOf('s2','203.0.113.7','UA'),d=markOf('s1','203.0.113.8','UA');
 assert.match(a,/^[a-f0-9]{16}$/);assert.equal(a,b);assert.notEqual(a,c);assert.notEqual(a,d);
 assert.ok(!a.includes('203'));
 assert.equal(clientIp(req({'x-forwarded-for':'203.0.113.7, 10.0.0.1'})),'203.0.113.7');
});
test('Salt: one per month, previous months deleted',async()=>{
 const rows=new Map(),log=[];
 const sql=(strings,...v)=>{const q=strings.join('?');log.push(q);
  if(q.startsWith('INSERT')){if(!rows.has(v[0]))rows.set(v[0],v[1]);}
  else if(q.startsWith('DELETE')){for(const k of [...rows.keys()])if(k!==v[0])rows.delete(k);}
  else if(q.startsWith('SELECT'))return Promise.resolve(rows.has(v[0])?[{salt:rows.get(v[0])}]:[]);
  return Promise.resolve([]);};
 rows.set('2026-11','old');
 const s=await monthSalt(sql,new Date('2026-12-07T10:00:00Z'));
 assert.match(s,/^[a-f0-9]{64}$/);assert.deepEqual([...rows.keys()],['2026-12']);
});
