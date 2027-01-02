// #255: every mate-in-2/3 exercise has exactly one first move and forces mate against every defence.
import test from 'node:test';import assert from 'node:assert';import {Chess} from 'chess.js';import {mate23} from './batch2-es.mjs';
function mateIn(g,n){for(const m of g.moves()){g.move(m);let ok;if(g.isCheckmate())ok=true;else if(n===1||g.isGameOver())ok=false;else{ok=true;for(const r of g.moves()){g.move(r);const s=mateIn(g,n-1);g.undo();if(!s){ok=false;break;}}}g.undo();if(ok)return true;}return false;}
function keys(fen,n){const g=new Chess(fen),out=[];for(const m of g.moves()){g.move(m);let ok=!g.isCheckmate()&&!g.isGameOver()&&g.moves().every(r=>{g.move(r);const s=mateIn(g,n-1);g.undo();return s;});g.undo();if(ok)out.push(m);}return out;}
test('mate en 2 y 3: única primera jugada, sin mate más corto',()=>{for(const [fen,n,key] of mate23){assert.ok(!mateIn(new Chess(fen),n-1),fen+' has shorter mate');assert.deepStrictEqual(keys(fen,n),[key],fen);}});
