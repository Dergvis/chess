import test from 'node:test';import assert from 'node:assert/strict';import {Chess} from 'chess.js';
import {miniGames,ruleSheet} from './batch5-en.mjs';
test('#201 mini-games: legal positions, only Rook Mate has mate in 1',()=>{for(const [n,fen] of miniGames){const g=new Chess(fen);const m=g.moves().filter(x=>{const d=new Chess(fen);d.move(x);return d.isCheckmate();});
 if(n==='Rook Mate')assert.deepEqual(m,['Ra8#']);else assert.equal(m.length,0,n);}});
test('#232 sheet: special moves legal, mate and stalemate',()=>{const B=Object.fromEntries(ruleSheet.blocks.map(b=>[b[0],b]));
 const mv=f=>new Chess(f).moves();assert.ok(mv(B['3. Castling: the king and rook move together'][1]).includes('O-O')&&mv(B['3. Castling: the king and rook move together'][1]).includes('O-O-O'));
 assert.ok(mv(B['4. En passant: a special pawn capture'][1]).includes('exd6'));assert.ok(mv(B['5. Promotion'][1]).some(x=>x.startsWith('a8=Q')));
 const s=B['6. Check, checkmate, stalemate'];const g=new Chess(s[1]);g.move('Ra8');assert.ok(g.isCheckmate());assert.ok(new Chess(s[4]).isStalemate());});
