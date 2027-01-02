import {test} from 'node:test';import assert from 'node:assert';import {Chess} from 'chess.js';import {batch7En,batch7Boards,reach} from './batch7-en.mjs';
test('batch7: boards legal, e4 legal, knight can go back, pawn only forward',()=>{
 for(const p of batch7En)for(const [fen] of (p.boards||[]))assert.ok(new Chess(fen),fen);
 const c=new Chess(batch7Boards.start);c.move('e4');assert.strictEqual(c.fen().split(' ')[0],batch7Boards.afterE4.split(' ')[0]);
 const b=new Chess(batch7Boards.backwards);const nb=b.moves({square:'d5',verbose:true}).map(m=>m.to);for(const s of ['c3','e3','b4','f4'])assert.ok(nb.includes(s),s);assert.deepStrictEqual(b.moves({square:'d3'}),['d4']);
});
test('batch7: squares a piece reaches on an empty board (chess.js, lone piece + far kings)',()=>{
 for(const [t,sq,,,n] of reach){const g=new Chess();g.clear();
  // kings on squares that do not block the piece's lines from sq
  const far={d4:['h7','a7'],a1:['c8','h3'],e4:['a1','h8']}[sq];
  if(t==='k'){g.put({type:'k',color:'w'},sq);g.put({type:'k',color:'b'},'a8');}
  else{g.put({type:t,color:'w'},sq);g.put({type:'k',color:'w'},far[0]);g.put({type:'k',color:'b'},far[1]);}
  const got=g.moves({square:sq}).length;assert.strictEqual(got,n,t+sq+' got '+got);}
});
