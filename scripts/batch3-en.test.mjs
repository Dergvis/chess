import test from 'node:test';import assert from 'node:assert';import {Chess} from 'chess.js';import {strategyBoards} from './batch3-en.mjs';
test('#391 strategy boards: legal positions and moves',()=>{for(const [fen,label,,san] of strategyBoards){const c=new Chess(fen);if(san)assert.ok(c.move(san),label+' '+san);}});
test('#391 idea 2: without g6, Qxf7 is mate',()=>{const c=new Chess(strategyBoards[1][0]);c.move('Nf6');c.move('Qxf7');assert.ok(c.isCheckmate());});
test('#391 idea 5 line',()=>{const c=new Chess(strategyBoards[4][0]);for(const m of ['Kd6','Kd8','e6','Ke8','e7','Kf7','Kd7'])assert.ok(c.move(m),m);});
test('#391 idea 4 line',()=>{const c=new Chess(strategyBoards[3][0]);c.move('Rxd8+');assert.ok(c.move('Kxd8'));});
test('#391 idea 1 line',()=>{const c=new Chess();for(const m of ['e4','e5','Nf3','Nc6','Bc4','Bc5','O-O'])c.move(m);assert.equal(c.fen(),strategyBoards[0][0]);});
