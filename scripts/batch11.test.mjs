import test from 'node:test';import assert from 'node:assert';import {Chess} from 'chess.js';
import {batch11Boards as B,batch11En} from './batch11-en.mjs';
const mates=f=>{const g=new Chess(f);return g.moves({verbose:true}).filter(m=>{const x=new Chess(f);x.move(m);return x.isCheckmate();}).map(m=>m.from+m.to);};
test('Batch 11: stalemate, bare kings, mate-not-stalemate, fork',()=>{
 assert.ok(new Chess(B.stalemate).isStalemate());assert.ok(new Chess(B.kings).isInsufficientMaterial());
 assert.deepEqual(mates(B.notStalemate),['f2f8']);const s=new Chess(B.notStalemate);s.move('Qf7');assert.ok(s.isStalemate());
 const f=new Chess(B.forkQueen);f.move('Ne7+');assert.ok(f.isCheck());for(const m of f.moves()){const x=new Chess(f.fen());x.move(m);assert.ok(x.moves().some(y=>y.startsWith('Nxc8')),m);}
});
test('Batch 11: title ≤60, first screen ≤20 words in intro, no banned words',()=>{for(const p of batch11En){assert.ok(p.title.length<=60,p.title);assert.ok(p.intro.split(/\s+/).length<=20,p.slug);assert.ok(!/\bsafe for kids\b|Updated|colour|centre|practise/i.test(JSON.stringify(p)),p.slug);}});
test('Batch 11: only Qf7 and Qa2 are stalemate on the “not stalemate” board',()=>{const s=new Chess(B.notStalemate).moves().filter(m=>{const x=new Chess(B.notStalemate);x.move(m);return x.isStalemate();});assert.deepEqual(s.sort(),['Qa2','Qf7']);});
