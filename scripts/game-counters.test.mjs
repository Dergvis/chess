import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
const code=ts.transpileModule(readFileSync(new URL('../src/gameCounters.ts',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
const m={exports:{}};vm.runInNewContext(code,m);
const {createGameCounters,taskNumber}=m.exports;
const make=()=>{const s={t:0,got:[]};s.c=createGameCounters((n,p,l)=>s.got.push([n,{...p},l]),()=>s.t,()=>'choose');return s;};

test('First steps puzzle numbers',()=>{
 assert.equal(taskNumber('hero-capture'),0);assert.equal(taskNumber('first-steps-1'),1);assert.equal(taskNumber('first-steps-10'),10);
 for(const x of ['first-steps-0','first-steps-11','first-mate-1','',null])assert.equal(taskNumber(x),undefined);
});
test('Board, first move, wrong taps, streak and solved',()=>{
 const s=make(),c=s.c;s.t=4000;c.tap();c.tap();s.t=9000;c.tap();
 c.world('challenge_started',{challenge:'hero-capture'});c.world('puzzle_started',{id:'hero-capture'});c.tap();
 s.t=12000;c.trail('illegal_tap',{reason:'empty'});c.trail('illegal_tap',{reason:'wait'});
 s.t=14000;c.trail('move_made');c.world('puzzle_failed',{id:'hero-capture',reason:'move'});
 s.t=20000;c.trail('move_made');c.world('puzzle_solved',{id:'hero-capture'});
 assert.deepEqual(s.got,[['board',{sec:9,taps:3},false],['first_move',{sec:14},false],['first_solved',{sec:20,wrong:2,streak:2},false],['task_end',{task:0,result:'solved',wrong:2,streak:2,sec:11},false]]);
});
test('A right move in between breaks the streak',()=>{
 const s=make(),c=s.c;c.world('puzzle_started',{id:'first-steps-3'});
 c.trail('illegal_tap',{});c.trail('illegal_tap',{});c.trail('move_made');c.trail('move_rejected',{});c.trail('move_made');c.world('puzzle_solved',{id:'first-steps-3'});
 assert.deepEqual(s.got.at(-1)[1],{task:3,result:'solved',wrong:3,streak:2,sec:0});
});
test('Left puzzle: once; solved after coming back is still reported; hidden time is not counted',()=>{
 const s=make(),c=s.c;c.world('puzzle_started',{id:'first-steps-1'});s.t=5000;c.hide();c.hide();
 s.t=905000;c.show();s.t=907000;c.hide();c.show();c.world('puzzle_solved',{id:'first-steps-1'});
 const t=s.got.filter(x=>x[0]==='task_end');
 assert.deepEqual(t.map(x=>[x[1].result,x[1].sec,x[2]]),[['left',5,true],['solved',7,false]]);
});
test('Next puzzle without solving marks the previous one as left',()=>{
 const s=make(),c=s.c;c.world('puzzle_started',{id:'first-steps-1'});c.world('puzzle_started',{id:'mate-1'});c.hide();
 assert.deepEqual(s.got.filter(x=>x[0]==='task_end').map(x=>[x[1].task,x[1].result]),[[1,'left']]);
});
test('Left before the board: seconds, taps and the screen name only',()=>{
 const s=make(),c=s.c;c.tap();s.t=7400;c.hide();c.show();c.hide();
 assert.deepEqual(s.got,[['left_before_board',{sec:7,taps:1,screen:'choose'},true]]);
});
test('Service names survive the Spanish build (not dictionary words)',()=>{
 const es=JSON.parse(readFileSync(new URL('../docs/i18n/es.json',import.meta.url),'utf8'));
 for(const w of ['board','first_move','first_solved','task_end','left_before_board','solved','left'])assert.ok(!(w in es),w);
});
