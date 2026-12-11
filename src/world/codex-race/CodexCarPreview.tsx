import { bodyStyle } from './body';
import {useEffect,useRef} from 'react';
import type {WorldSave} from '../types';
import {garage,PAINTS,CAR,trackId,tier} from '../garage';
import {character} from '../growth';
import {actorImage} from '../weapons';
import {Race} from './engine';
import {Renderer3D} from './draw3d';
import {Renderer} from './draw';

export function CodexCarPreview({save}:{save:WorldSave}){
 const surface=useRef<HTMLCanvasElement>(null),overlay=useRef<HTMLCanvasElement>(null);
 const hero=save.player.selectedCharacter||'inventor',g=garage(save),parts=character(save).equippedParts.length;
 useEffect(()=>{
  const cv=surface.current!,ov=overlay.current!,ctx=ov.getContext('2d')!;
  const race=new Race(hero,tier(g.lv),g.lvl,trackId());race.bodyStyle=bodyStyle(save);race.countdown=0;race.things.length=0;race.rivals.forEach(r=>r.y=3000);
  const paint=PAINTS[g.paint<0?CAR[hero].paint:g.paint],actor=actorImage(hero,parts);
  let renderer:Renderer3D|Renderer;
  try{renderer=new Renderer3D(cv,ov,race,paint,actor,undefined,'Me',true);}catch{renderer=new Renderer(ctx,race,paint,actor);}
  let width=0,height=0,raf=0,last=performance.now();
  const resize=()=>{const box=ov.getBoundingClientRect();width=box.width;height=box.height;const dpr=Math.min(2.5,Math.max(1.5,devicePixelRatio||1));cv.width=ov.width=Math.round(width*dpr);cv.height=ov.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);};
  const observer=new ResizeObserver(resize);observer.observe(ov);resize();
  const draw=(now:number)=>{const dt=Math.min(.1,(now-last)/1000);last=now;renderer.draw(width,height,dt);raf=requestAnimationFrame(draw);};raf=requestAnimationFrame(draw);
  return()=>{cancelAnimationFrame(raf);observer.disconnect();if(renderer instanceof Renderer3D)renderer.dispose();};
 },[bodyStyle(save),hero,g.paint,g.lv.motor,g.lv.wheels,g.lv.armor,g.lv.ram,g.lv.gun,parts]);
 return <div style={{height:210,width:'100%',position:'relative',overflow:'hidden',borderRadius:18,marginBottom:12}} aria-label="Hero car"><canvas ref={surface} style={{position:'absolute',width:'100%',height:'100%'}}/><canvas ref={overlay} style={{position:'absolute',width:'100%',height:'100%'}}/></div>;
}
