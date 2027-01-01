import test from 'node:test';import assert from 'node:assert';import {Chess} from 'chess.js';
import {batch12Boards as B,batch12En} from './batch12-en.mjs';
const mates=f=>new Chess(f).moves({verbose:true}).filter(m=>{const x=new Chess(f);x.move(m);return x.isCheckmate();}).map(m=>m.from+m.to);
test('Batch 12: each mate-in-one has exactly one solution',()=>{for(const [k,s] of Object.entries({backRankRook:'e1e8',kingHelps:'a1a8',queenHelps:'g2g7',queenRow:'b2b8',backRank:'d1d8'}))assert.deepEqual(mates(B[k]),[s],k);});
test('Batch 12: tactics work against every reply',()=>{
 const wins=(fen,mv,sq)=>{const g=new Chess(fen);g.move(mv);assert.ok(g.isCheck());for(const r of g.moves({verbose:true})){const x=new Chess(g.fen());x.move(r);const q=r.from===sq?r.to:sq;assert.ok(x.moves({verbose:true}).some(y=>y.to===q&&y.captured),mv+' '+r.san);}};
 wins(B.fork,'Nc7','a8');wins(B.skewer,'Re1','e8');wins(B.discovered,'Nc5','a6');
 const p=new Chess(B.pin);p.move('Bb5');assert.equal(p.moves({square:'c6'}).length,0);
});
test('Batch 12: every try solution is legal; titles and intros fit; no banned words',()=>{for(const p of batch12En){for(const [,,x] of p.sections)if(x?.try)assert.ok(new Chess(x.try.fen).move({from:x.try.solution.slice(0,2),to:x.try.solution.slice(2,4)}));assert.ok(p.title.length<=60,p.title);assert.ok(p.intro.split(/\s+/).length<=20,p.slug);assert.ok(!/Updated|colour|centre|practise/i.test(JSON.stringify(p)),p.slug);}});
