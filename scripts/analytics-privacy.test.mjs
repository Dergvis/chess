import test from 'node:test';
import assert from 'node:assert/strict';
import {build} from 'esbuild';
import vm from 'node:vm';

// Bundle src/analytics.ts with Google and Vercel stubbed out, then run it in a fake browser.
const bundle=(await build({entryPoints:[new URL('../src/analytics.ts',import.meta.url).pathname],bundle:true,write:false,format:'cjs',platform:'neutral',
 plugins:[{name:'stubs',setup(b){b.onResolve({filter:/^@vercel\/analytics$|googleAnalytics/},a=>({path:a.path,namespace:'stub'}));
  b.onLoad({filter:/.*/,namespace:'stub'},()=>({contents:'export function inject(){}\nexport function trackGoogle(){}',loader:'js'}));}}]})).outputFiles[0].text;
async function visit(serverMode,{gpc=false,saved={}}={}){
 const local=new Map(Object.entries(saved)),session=new Map(),posts=[];
 const store=m=>({getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)});
 const fetch=async(url,opt={})=>{if(!opt.method)return {json:async()=>({mode:serverMode})};posts.push(JSON.parse(opt.body));return {};};
 const ctx={module:{exports:{}},crypto:globalThis.crypto,URL,Blob,JSON,Promise,setInterval(){},CustomEvent:class{constructor(t,o){this.detail=o?.detail;}},
  location:{hostname:'chezzies.app',pathname:'/es/play/'},document:{referrer:'https://www.google.es/',addEventListener(){},visibilityState:'visible'},
  navigator:{globalPrivacyControl:gpc},matchMedia:()=>({matches:true}),localStorage:store(local),sessionStorage:store(session),fetch};
 ctx.window={addEventListener(){},dispatchEvent(){}};ctx.exports=ctx.module.exports;
 vm.runInNewContext(bundle,ctx);
 const a=ctx.module.exports;a.recordVisit();a.track('game_start');a.trackGameEvent('game_started',{id:'g1',level:1});
 for(let i=0;i<5;i++)await new Promise(r=>setImmediate(r));
 return {local,session,posts};
}
test('Spain (EU): nothing in localStorage/sessionStorage, events still go to the server without ids',async()=>{
 const r=await visit('eu',{saved:{'chezzies-player':'0123456789abcdef','chezzies-visited':'1','chezzies-world-progress':'{}'}});
 assert.deepEqual([...r.local.keys()],['chezzies-world-progress']);   // old statistics ids removed, game progress kept
 assert.equal(r.session.size,0);
 assert.ok(r.posts.length>=2);
 for(const p of r.posts){assert.equal(p.p,'');assert.equal(p.v,'0000000000000000');assert.equal(p.ret,false);}
});
test('USA / Latin America: unchanged — random ids in the browser',async()=>{
 const r=await visit('std');
 assert.match(r.local.get('chezzies-player'),/^[a-f0-9]{16}$/);assert.equal(r.local.get('chezzies-visited'),'1');
 assert.ok(r.posts.every(p=>p.p===r.local.get('chezzies-player')));
});
test('GPC / DNT: nothing stored, nothing sent',async()=>{
 for(const r of [await visit('std',{gpc:true}),await visit('off')]){assert.equal(r.posts.length,0);assert.equal(r.local.size,0);assert.equal(r.session.size,0);}
});
