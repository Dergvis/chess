import test from 'node:test';import assert from 'node:assert';import {Chess} from 'chess.js';import {fastLines} from './batch4-en.mjs';
test('#269 fastest mates: legal lines end in checkmate at the shown position',()=>{for(const [n,line,fen] of fastLines){const c=new Chess();for(const m of line.split(' '))assert.ok(c.move(m),n+' '+m);assert.ok(c.isCheckmate(),n);assert.equal(c.fen(),fen,n);}});
