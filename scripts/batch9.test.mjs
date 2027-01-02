import test from 'node:test';import assert from 'node:assert';import {Chess} from 'chess.js';
import {batch9Boards as B} from './batch9-en.mjs';
test('Batch 9: Fool’s Mate and White 3-move mate are legal and checkmate',()=>{
 const f=new Chess();for(const m of ['f3','e5','g4'])f.move(m);assert.equal(f.fen(),B.foolBefore);f.move('Qh4');assert.ok(f.isCheckmate());assert.equal(f.fen(),B.foolMate);
 const w=new Chess();for(const m of ['e4','g5','d4','f6','Qh5'])w.move(m);assert.ok(w.isCheckmate());assert.equal(w.fen(),B.whiteMate3);
 const s=new Chess();for(const m of ['e4','e5','Bc4','Nc6','Qh5','Nf6','Qxf7'])s.move(m);assert.ok(s.isCheckmate());
});
