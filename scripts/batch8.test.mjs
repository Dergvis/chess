import test from 'node:test';import assert from 'node:assert/strict';
import pkg from 'chess.js';const {Chess}=pkg;
import {batch8En,batch8Boards} from './batch8-en.mjs';
test('batch8: try moves legal; quiz mate is mate; fork is check',()=>{
 const tries=batch8En.flatMap(p=>p.sections.map(s=>s[2]?.try).filter(Boolean));
 assert.equal(tries.length,2);
 for(const t of tries){const c=new Chess(t.fen);const m=c.move({from:t.solution.slice(0,2),to:t.solution.slice(2,4)});assert.ok(m,t.solution);assert.ok(c.in_check?c.in_check():c.inCheck());}
 const c=new Chess(batch8Boards.scholar);c.move('Qxf7');assert.ok(c.in_checkmate?c.in_checkmate():c.isCheckmate());
 for(const p of batch8En)for(const b of p.boards||[])assert.ok(new Chess(b[0]));
});
