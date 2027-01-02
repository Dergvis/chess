import test from 'node:test';import assert from 'node:assert';import {Chess} from 'chess.js';
import {batch13En,champions,womenChampions} from './batch13-en.mjs';import {pastorBoards} from './batch1-es.mjs';
test('#862: four boards match the moves; the three defenses stop the mate',()=>{
 const g=new Chess();const L=[['e4','e5'],['Bc4','Nc6'],['Qh5','Nf6'],['Qxf7#']];L.forEach((m,i)=>{m.forEach(x=>g.move(x));assert.equal(g.fen().split(' ')[0],pastorBoards[i][0].split(' ')[0]);});assert.ok(g.isCheckmate());
 const noMate=ms=>{const x=new Chess();ms.forEach(m=>x.move(m));for(const m of x.moves()){const y=new Chess(x.fen());y.move(m);assert.ok(!y.isCheckmate(),m);}return x;};
 noMate(['e4','e5','Bc4','Nc6','Qh5','g6']);noMate(['e4','e5','Bc4','Nc6','Qh5','g6','Qf3','Nf6']);noMate(['e4','e5','Bc4','Nc6','Qh5','Qe7']);
 const k=noMate(['e4','e5','Bc4','Nf6']);k.move('Qh5');assert.ok(k.moves().includes('Nxh5'));});
test('Batch 13: lists complete; titles and intros fit; no banned words',()=>{assert.equal(champions.length,19);assert.equal(womenChampions.length,17);
 for(const l of [champions,womenChampions])l.forEach((r,i)=>assert.equal(r[0],String(i+1)));
 for(const p of batch13En){assert.ok(p.title.length<=60,p.title);assert.ok(p.metaDesc.length<=165,p.slug+p.metaDesc.length);assert.ok(p.intro.split(/\s+/).length<=20,p.slug);assert.ok(!/Updated|colour|centre|practise|safe/i.test(JSON.stringify(p)),p.slug);}});
