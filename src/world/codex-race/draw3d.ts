import { drawWeb } from './web-effect';
import { LEAGUE } from '../garage';
import { BRIDGE_START, BRIDGE_END, FINISH, HALF, Race, type Levels, type Replay } from './engine';
import { Stage, Batch, box, bevelBox, lathe, sphere, wheelArch, sportsShell, sportsCabin, rgb, model, multiply, lookAt, perspective, ortho, project, type Color, type Vec } from './gl';

const C = {
  tire: rgb('#19242b'), rim: rgb('#b6ccd1',3), gold: rgb('#ffd16b',3), black: rgb('#26323b'),
  glass: rgb('#18303e',3), light: rgb('#fff3bd',4), red: rgb('#f85840',4), pale: rgb('#ead3a3',2),
  dark: rgb('#665043',2), wood: rgb('#b8a38e',1), green: rgb('#346c60'), white: rgb('#f5f2d8'),
  metal: rgb('#8dabb5',3), oil: rgb('#15242d',3), cyan: rgb('#8cddf0',4), shadow: rgb('#344d45'),
};
const TAU = Math.PI*2;

export class Renderer3D {
  readonly stage: Stage;
  private cube: Batch; private rounded: Batch; private ball: Batch; private cylinder: Batch;
  private cabin: Batch; private shell: Batch; private arch: Batch; private mug: Batch; private pawn: Batch; private shaft: Batch; private cone: Batch;
  private cameraX=0; private zoom=1; private pieceTransform:Float32Array|null=null;
  private overlay: CanvasRenderingContext2D;
  private portrait=document.createElement('canvas');
  private rivals:HTMLImageElement[];
  private paint: Color;
  private camera=new Float32Array(16);
  playerY=0;
  constructor(canvas:HTMLCanvasElement, overlay:HTMLCanvasElement, private race:Race, paint:string, actor:string, private ghost?:Replay, private ghostName='Me', private preview=false){
    this.stage=new Stage(canvas);this.overlay=overlay.getContext('2d')!;
    this.cube=this.stage.batch(box());this.rounded=this.stage.batch(bevelBox());this.ball=this.stage.batch(sphere());
    this.cylinder=this.stage.batch(lathe([[0,-.5],[.5,-.5],[.5,.5],[0,.5]],24));
    this.cone=this.stage.batch(lathe([[0,-.5],[.5,-.5],[0,.5]],24));
    this.cabin=this.stage.batch(sportsCabin());
    this.shell=this.stage.batch(sportsShell());
    this.arch=this.stage.batch(wheelArch());
    this.mug=this.stage.batch(lathe([[0,0],[.40,0],[.48,.06],[.5,.9],[.49,1],[.43,1],[.42,.94],[.40,.12],[0,.12]],40));
    this.pawn=this.stage.batch(lathe([[0,0],[.36,0],[.4,.05],[.4,.1],[.34,.15],[.32,.2],[.21,.23],[.15,.46],[.16,.52],[.24,.55],[.24,.60],[.15,.63],[.22,.68],[.25,.77],[.22,.86],[.13,.92],[0,.94]],32));
    this.shaft=this.stage.batch(lathe([[0,0],[.38,0],[.42,.05],[.42,.12],[.34,.17],[.30,.22],[.2,.3],[.15,.64],[.22,.70],[.28,.74],[.28,.82],[0,.82]],28));
    this.paint=rgb(paint,3);this.cameraX=race.center(0);
    this.rivals=race.rivals.map(r=>{const image=new Image();image.src=`/world-art/race-${LEAGUE[r.index].im}.png`;return image;});
    const image=new Image();image.onload=()=>{
      const bake=(mask?:HTMLImageElement)=>{
        const source=document.createElement('canvas');source.width=image.naturalWidth;source.height=image.naturalHeight;
        const ctx=source.getContext('2d')!;ctx.drawImage(image,0,0);if(mask){ctx.globalCompositeOperation='destination-in';ctx.drawImage(mask,0,0,source.width,source.height);}
        const crop=race.hero==='inventor'?[.53,.16,.36,.3]:race.hero==='mage'?[.45,.23,.3,.24]:[.13,.14,.36,.25];
        this.portrait.width=128;this.portrait.height=128;const pc=this.portrait.getContext('2d')!;
        pc.beginPath();pc.ellipse(64,64,62,62,0,0,TAU);pc.clip();pc.drawImage(source,crop[0]*source.width,crop[1]*source.height,crop[2]*source.width,crop[3]*source.height,0,0,128,128);
      };
      if(actor.includes('-level-')){const mask=new Image();mask.onload=()=>bake(mask);mask.src=actor.replace('.png','-mask.svg');}else bake();
    };image.src=actor;
  }
  private part(batch:Batch,x:number,y:number,z:number,sx:number,sy:number,sz:number,color:Color,yaw=0,rx=0,rz=0){const m=model(x,y,z,sx,sy,sz,yaw,rx,rz);batch.add(this.pieceTransform?multiply(this.pieceTransform,m):m,color);}
  private piece(x:number,z:number,size:number,kind:number,dark=false){
    const color=dark?rgb('#313e41',3):C.pale, y=0;
    if(kind===0){this.part(this.pawn,x,y,z,size,size,size,color);return;}
    this.part(this.shaft,x,y,z,size,size,size,color);
    const top=size*.8;
    if(kind===1){
      this.part(this.cylinder,x,top+size*.05,z,size*.64,size*.17,size*.64,color);
      for(let k=0;k<6;k++){const a=k/6*TAU;this.part(this.cube,x+Math.cos(a)*size*.25,top+size*.18,z+Math.sin(a)*size*.25,size*.17,size*.2,size*.17,color,a);}
    }else if(kind===2){
      this.part(this.rounded,x,top+size*.1,z,size*.34,size*.5,size*.30,color,0,-.35);
      this.part(this.rounded,x,top+size*.33,z-size*.12,size*.28,size*.25,size*.48,color,0,-.2);
      for(const side of [-1,1]){this.part(this.cone,x+side*size*.095,top+size*.51,z+size*.04,size*.1,size*.2,size*.1,color);this.part(this.ball,x+side*size*.15,top+size*.36,z-size*.13,size*.045,size*.045,size*.045,C.black);}
    }else{
      this.part(this.cylinder,x,top+size*.08,z,size*.55,size*.12,size*.55,color);
      this.part(this.ball,x,top+size*.23,z,size*.4,size*.36,size*.4,color);
      this.part(this.cube,x,top+size*.45,z,size*.1,size*.4,size*.1,color);this.part(this.cube,x,top+size*.50,z,size*.30,size*.09,size*.1,color);
    }
  }
  private castle(x:number,z:number,turn:number){
    const base=model(x,0,z,1,1,1,turn), put=(mesh:Batch,dx:number,y:number,dz:number,sx:number,sy:number,sz:number,col:Color)=>mesh.add(multiply(base,model(dx,y,dz,sx,sy,sz)),col);
    put(this.rounded,0,4,0,140,10,98,C.dark);put(this.cube,0,33,0,110,58,50,C.pale);
    for(const dx of [-55,55]){
      put(this.cylinder,dx,46,0,39,86,39,C.pale);put(this.cylinder,dx,86,0,45,12,45,C.pale);
      for(let k=0;k<5;k++){const a=k/5*TAU;put(this.cube,dx+Math.cos(a)*16,96,Math.sin(a)*16,12,16,12,C.pale);}
      put(this.rounded,dx,62,20,10,19,2,C.dark);
    }
    for(let dx=-36;dx<=36;dx+=18)put(this.cube,dx,67,0,12,15,50,C.pale);
    put(this.rounded,0,22,26,29,38,3,C.dark);put(this.rounded,0,21,28,23,32,2,rgb('#bd8450',2));
    put(this.cylinder,0,91,0,3,66,3,C.metal);put(this.cube,16,116,0,30,17,2,rgb('#ef7350'));
    for(let y=20;y<60;y+=14)for(let dx=-36;dx<=36;dx+=18)put(this.cube,dx+(y%28?0:7),y,25.5,16,.7,1,C.dark);
  }
  private tabletopProp(y:number,side:number,index:number) {
    const r=this.race,z=r.y-y,x=r.center(y)+side*(220+(index%3)*34),zone=r.zone(y);
    if(zone===1){
      if(index%3===0){ // Oversized glazed mug with a dark opening and loop handle.
        this.part(this.mug,x,0,z,100,100,100,rgb('#bc635a',3));this.part(this.cylinder,x,88,z,81,1,81,rgb('#593b2b'));this.part(this.ball,x-15,89,z-10,32,1,15,rgb('#977254'));
        for(let k=0;k<12;k++){const a=k/12*TAU;this.part(this.ball,x+side*(53+22*Math.sin(a)),50+31*Math.cos(a),z,13,13,16,rgb('#e16d55',3));}
      }else if(index%3===1){this.part(this.cylinder,x,7,z,180,12,180,C.white);this.part(this.cylinder,x,16,z,130,9,130,rgb('#e4b96c'));for(let k=0;k<5;k++)this.part(this.cube,x+(k-2)*22,22,z,4,2,110,rgb('#a56c3a'));this.part(this.rounded,x+12,27,z-12,32,9,26,C.gold);}
      else {this.part(this.rounded,x,65,z,90,130,75,rgb('#5aabab'));this.part(this.cube,x,138,z,90,20,75,C.white,0,0,.1);this.part(this.rounded,x,70,z+39,61,50,2,C.white);this.part(this.ball,x,70,z+42,28,30,3,rgb('#ef9457'));}
      return;
    }
    if(zone===3){
      if(index%3===0){ // Screwdriver and loose bolts.
        this.part(this.rounded,x,20,z,45,35,100,rgb('#e97144'),.3);this.part(this.cylinder,x-22,20,z-97,9,120,9,C.metal,.3,Math.PI/2);
        for(let j=0;j<3;j++){this.part(this.cylinder,x+side*45,15,z+j*35,25,25,25,C.metal);this.part(this.cube,x+side*45,29,z+j*35,20,2,4,C.black);}
      }else if(index%3===1){this.part(this.cylinder,x,25,z,140,50,140,rgb('#e8c66f'));this.part(this.cylinder,x,51,z,72,2,72,C.dark);this.part(this.cylinder,x,53,z,50,2,50,C.wood);}
      else {this.part(this.rounded,x,40,z,140,80,90,rgb('#406f94'));this.part(this.rounded,x,81,z,149,8,98,rgb('#284b67'));this.part(this.cube,x,104,z,75,8,8,C.metal);for(const side of [-1,1])this.part(this.cube,x+side*35,93,z,8,24,8,C.metal);this.part(this.cube,x,48,z+47,26,18,4,C.gold);}
      return;
    }
    if(zone===4){
      if(index%2===0){const cols=['#e1ac32','#d74e48','#436eac'];this.part(this.ball,x,40,z,80,80,80,rgb(cols[index%3],3));this.part(this.ball,x,70,z+19,35,13,30,C.white);this.part(this.cube,x,78,z+19,5,2,15,C.black);}
      else {for(let j=0;j<3;j++){const yy=20+j*38,col=rgb(['#e89b44','#61a8ae','#cf695f'][j]);this.part(this.rounded,x+(j%2?12:0),yy,z,60,37,60,col,j*.17);this.part(this.rounded,x+(j%2?12:0),yy,z+31,35,25,2,C.white);this.piece(x+(j%2?12:0),z+34,16,j%2,true);}this.part(this.rounded,x-side*55,4,z+90,110,6,130,rgb('#6597b8'),.3);}

      return;
    }
    this.scenery(y,index%8,side);
  }
  private scenery(y:number,index:number,side:number){
    const r=this.race,z=r.y-y,x=r.center(y)+side*(215+(index%3)*12);
    if(index<4){this.piece(x,z,65+index*7,index);return;}
    if(index===4){this.castle(x+side*25,z,side*.3);return;}
    if(index===5){
      // A little stack of notebooks and a pencil shows the miniature scale.
      this.part(this.rounded,x,10,z,100,16,135,rgb('#3b8394'),side*.25);this.part(this.cube,x,12,z,91,8,127,C.white,side*.25);
      this.part(this.rounded,x-8,24,z+5,90,12,115,rgb('#d37754'),-.15);
      this.part(this.cylinder,x+10,38,z,8,145,8,C.gold,side*.4,Math.PI/2);
      this.part(this.cone,x+10-Math.sin(side*.4)*79,38,z-Math.cos(side*.4)*79,8,18,8,C.pale,side*.4,Math.PI/2);
    }else{
      const color=index%2?rgb('#c46143',3):rgb('#508b94',3);
      this.part(this.rounded,x,15,z,74,30,48,color,.2*side);
      for(let a=-1;a<=1;a++)for(const b of [-1,1])this.part(this.cylinder,x+a*22,33,z+b*12,14,8,14,color);
      this.part(this.rounded,x+side*38,11,z+42,42,22,42,C.gold,.45);
    }
  }
  private car(x:number,y:number,angle:number,color:Color,lv:Levels,hero:string,air=0,stun=false,moving=true){
    const r=this.race,style=hero==='rival'?1:r.bodyStyle,sport=style===0,buggy=style===2,truck=style===3;
    const tyreRadius=(sport?10:buggy?13:12)+lv.wheels*.35;
    const deck=r.bridge(y)?7:r.zone(y)===4?-1.5:8.5;
    const root=model(r.center(y)+x,deck+tyreRadius+.3+air*42,r.y-y,1,1,1,-angle,air>0?-.08:0,-Math.sin(angle)*.025);
    const put=(mesh:Batch,x:number,y:number,z:number,w:number,h:number,d:number,c:Color,ry=0,rx=0,rz=0)=>mesh.add(multiply(root,model(x,y,z,w,h,d,ry,rx,rz)),c);
    const paint:Color=[color[0]*.85,color[1]*.85,color[2]*.85,3],trim=rgb('#20272d'),rubber=rgb('#171b20'),chrome=rgb('#b5bdc3',3),glass=rgb('#254b60',3);
    const wheelR=(sport?10:buggy?13:12)+lv.wheels*.35,axle=truck?28:27,track=buggy?27:23;
    const tube=(a:Vec,b:Vec,radius:number,c:Color)=>{const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],length=Math.hypot(dx,dy,dz);put(this.cylinder,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,radius*2,length,radius*2,c,Math.atan2(dx,dz),Math.acos(dy/length));};
    // Chassis and four individually modelled wheels. Keep tyre diameter restrained.
    put(this.rounded,0,2,0,39,7,78,trim);
    for(const end of [-1,1]){
      tube([-track,0,end*axle],[track,0,end*axle],1.6,trim);
      for(const side of [-1,1]){
        put(this.cylinder,side*track,0,end*axle,wheelR*2,8,wheelR*2,rubber,0,0,Math.PI/2);
        put(this.cylinder,side*(track+4.3),0,end*axle,wheelR*1.35,1.3,wheelR*1.35,chrome,0,0,Math.PI/2);
        put(this.cylinder,side*(track+5),0,end*axle,wheelR*.95,1,wheelR*.95,trim,0,0,Math.PI/2);
        for(let k=0;k<6;k++){const a=k/6*TAU+y/wheelR;put(this.cube,side*(track+5.7),Math.cos(a)*wheelR*.3,end*axle+Math.sin(a)*wheelR*.3,.8,1.2,wheelR*.72,chrome,0,a-Math.PI/2);}
        put(this.cylinder,side*(track+6),0,end*axle,3,1,3,chrome,0,0,Math.PI/2);
        if(!sport)for(let k=0;k<16;k++){const a=k/16*TAU+y/wheelR;put(this.rounded,side*track,Math.cos(a)*(wheelR-.2),end*axle+Math.sin(a)*(wheelR-.2),8,1.2,2.4,rgb('#24292d'),0,-a);}
        if(!buggy)put(this.arch,side*(track-1),0,end*axle,8,wheelR+2,wheelR+2,paint);
      }
    }
    if(sport){
      put(this.shell,0,10,0,48,38,92,paint);
      put(this.cabin,0,19,3,33,23,42,glass);
      put(this.rounded,0,31,5,25,2,21,paint);
      for(const side of [-1,1]){tube([side*16,20,10],[side*12,31,10],.7,paint);put(this.rounded,side*23,8,2,3,3,39,trim);put(this.rounded,side*23,19,25,2,4,10,trim);}
      if(lv.motor>=2)put(this.rounded,0,23,37,42,2,8,trim);
    }else if(truck){
      put(this.rounded,0,12,0,44,15,85,paint);
      put(this.rounded,0,21,-18,42,18,34,paint);
      put(this.cabin,0,27,-19,40,22,34,glass);put(this.rounded,0,39,-17,33,3,19,paint);
      put(this.rounded,0,21,24,39,2,35,trim);
      for(const side of [-1,1]){put(this.rounded,side*21,27,24,4,18,37,paint);put(this.rounded,side*24,23,-14,5,3,5,trim);}
      put(this.rounded,0,27,43,44,18,3,paint);
      for(let k=-2;k<=2;k++)put(this.cube,k*7,23,24,1,1,33,chrome);
      for(const side of [-1,1])put(this.rounded,side*14,22,45,5,3,1,chrome);
    }else if(buggy){
      put(this.shell,0,9,-7,37,25,69,paint);
      for(const side of [-1,1]){put(this.rounded,side*8,15,8,12,5,18,trim);put(this.rounded,side*8,22,15,12,17,4,rgb('#9d4740'));tube([side*17,9,-10],[side*15,34,2],1.3,chrome);tube([side*15,34,2],[side*16,34,19],1.3,chrome);tube([side*16,34,19],[side*20,10,29],1.3,chrome);}
      tube([-15,34,2],[15,34,2],1.3,chrome);tube([-16,34,19],[16,34,19],1.3,chrome);
      put(this.rounded,0,15,32,26,10,19,chrome);for(let k=0;k<5;k++)put(this.cube,0,21,25+k*3,23,1,1,trim);
    }else{
      put(this.rounded,0,12,0,45,18,85,paint);put(this.rounded,0,17,-28,42,9,27,paint);
      put(this.cabin,0,22,8,39,27,47,glass);put(this.rounded,0,36,9,33,3,31,paint);
      for(const side of [-1,1]){tube([side*19,23,10],[side*15,36,10],1,paint);put(this.rounded,side*23,7,8,4,3,33,trim);}
      put(this.cylinder,0,23,44,21,7,21,rubber,0,Math.PI/2);put(this.cylinder,0,23,48,12,1,12,chrome,0,Math.PI/2);
      for(const side of [-1,1])put(this.rounded,side*14,39,9,2,3,27,trim);
    }
    // Shared finishing details, with small functional equipment mounted below the silhouette.
    for(const side of [-1,1]){
      put(this.rounded,side*15,14,-42,11,4,3,trim);put(this.rounded,side*15,14,-44,8,2,1,C.light);
      put(this.rounded,side*16,12,43,10,3,2,C.red);put(this.rounded,side*14,6,45,7,3,3,chrome);put(this.rounded,side*14,6,47,4,1.5,1,trim);
      if(!buggy){put(this.rounded,side*24,23,-6,6,3,4,paint);put(this.rounded,side*24,24,-4,4,1,1,chrome);put(this.rounded,side*22.4,20,12,1,1,5,chrome);}
      if(lv.armor)put(this.rounded,side*22.5,10,5,2,3+lv.armor,24,trim);
      if(lv.gun){put(this.cylinder,side*11,21,-27,3,17,3,chrome,0,Math.PI/2);put(this.cylinder,side*11,21,-36,2,1,2,trim,0,Math.PI/2);}
    }
    put(this.rounded,0,10,-44,20,4,2,trim);for(let k=-3;k<=3;k++)put(this.cube,k*2.5,10,-45,.6,3,.6,chrome);
    put(this.rounded,0,9,45,10,4,1,C.white);
    if(lv.ram)put(this.rounded,0,6,-47,30+lv.ram,3,4,chrome);
    if(lv.motor>=3&&moving)for(const side of [-1,1])put(this.cone,side*14,6,53,3,9+Math.sin(r.time*30)*2,3,C.cyan,0,-Math.PI/2);
    if(stun)for(let i=0;i<5;i++){const a=i/5*TAU+r.time*2;put(this.ball,Math.cos(a)*28,42,Math.sin(a)*28,2,2,2,C.gold);}
  }

  draw(w:number,h:number,dt:number){
    const r=this.race,c=this.overlay;
    for(const b of this.stage.batches)b.count=0;
    let low=Infinity,high=-Infinity;
    for(let d=-100;d<=1000;d+=50){const y=r.y+d;low=Math.min(low,r.center(y)-r.width(y)-30);high=Math.max(high,r.center(y)+r.width(y)+30);}
    this.cameraX+=((low+high)/2-this.cameraX)*Math.min(1,dt*6);
    if(this.preview)this.cameraX=r.center(r.y)+r.x;
    const target:Vec=this.preview?[this.cameraX,15,0]:[this.cameraX,0,-270];
    let eye:Vec=[this.cameraX,750,300];
    const setup=(zoom:number)=>{eye=this.preview?[this.cameraX+100,104,-133]:[this.cameraX,750*zoom,-270+570*zoom];this.camera=multiply(perspective(w/h,this.preview?.7:.95),lookAt(eye,target));};
    let needed=1;setup(needed);
    if(!this.preview)for(let attempt=0;attempt<35;attempt++){
      let fits=true;
      for(let d=-100;d<=1000;d+=50)for(const side of [-1,1]){const y=r.y+d,p=project(this.camera,r.center(y)+side*(r.width(y)+28),20,-d,w,h);if(p.x<18||p.x>w-18)fits=false;}
      if(fits)break;needed*=1.01;setup(needed);
    }
    // Ease the zoom both ways: an instant zoom-out step made the whole track jump on curves.
    this.zoom+=(needed-this.zoom)*Math.min(1,dt*(needed>this.zoom?7:1.8));setup(this.zoom);
    const light=multiply(ortho(680),lookAt([this.cameraX-500,1000,350],[this.cameraX,0,-280]));
    // Stable shadows: lock the light grid to the table (scene z of table origin = r.y) so shadow edges
    // do not crawl and flicker while the track scrolls.
    {const texel=2/2048,lx=light[8]*r.y+light[12],ly=light[9]*r.y+light[13];light[12]+=Math.round(lx/texel)*texel-lx;light[13]+=Math.round(ly/texel)*texel-ly;}
    this.part(this.cube,0,-380,-300,5000,30,3500,rgb('#607b85'));
    for(const [lo,hi] of [[-2000,BRIDGE_START],[BRIDGE_END,FINISH+2000]]) {
      const a=Math.max(lo,r.y-800),b=Math.min(hi,r.y+1800); if(a>=b)continue;
      this.part(this.cube,0,-32,r.y-(a+b)/2,2200,52,b-a,C.wood);
      const edge=hi===BRIDGE_START?hi:lo;
      if(Math.abs(edge-r.y)<1800)for(const side of [-1,1])this.part(this.cube,side*800,-210,r.y-edge+(hi===BRIDGE_START?80:-80),65,360,65,C.dark);
    }
    // Large tabletop materials and asymmetric clusters establish distinct rooms.
    for(let row=Math.floor((r.y-700)/160);row<(r.y+1650)/160;row++){
      const y=row*160+80,z=r.y-y,zone=r.zone(y);if(r.bridge(y))continue;
      if(zone===1){
        this.part(this.cube,-140,-4,z,1100,3,161,rgb('#e7ded0'));
        for(let k=-4;k<=4;k++)this.part(this.cube,k*145-140,-2,z,10,1,161,rgb('#bb8580'));
        if(row%2===0)this.part(this.cube,-140,-1,z,1100,1,10,rgb('#bb8580'));
      }else if(zone===3){
        this.part(this.cube,100,-4,z,1150,3,161,rgb('#32565b'));
        for(let k=-5;k<=5;k++)this.part(this.cube,k*100+100,-2,z,1,1,161,rgb('#698b83'));
        for(const d of [-50,0,50])this.part(this.cube,100,-2,z+d,1150,1,1,rgb('#698b83'));
      }else if(zone===4){this.part(this.cube,0,-4,z,1200,3,161,rgb('#276546',5));for(const side of [-1,1])this.part(this.rounded,side*600,12,z,35,28,161,C.dark);}
      else if(zone===5){this.part(this.cube,0,-4,z,1150,3,161,rgb('#868594'));for(let k=-3;k<=3;k++)this.part(this.cube,k*170,-2,z,2,1,161,rgb('#a5a3ae'));this.part(this.cube,0,-2,z,1150,1,2,rgb('#a5a3ae'));}
    }
    // Felt underlay, raised chessboard with dark wooden edges and brass pins.
    for(let row=Math.floor((r.y-500)/15);row<(r.y+1450)/15;row++){
      const y=row*15+7.5,x=r.center(y),z=r.y-y,curve=(r.center(y+23)-r.center(y-23))/46,angle=-Math.atan(curve);
      const strip=(px:number,py:number,pz:number,sx:number,sy:number,sz:number,col:Color,yaw=0)=>{const m=model(px,py,pz,sx,sy,sz,yaw);if(!yaw)m[8]=-curve*sz;this.cube.add(m,col);};
      const width=r.width(y), len=17*Math.sqrt(1+curve*curve);
      if(r.bridge(y)) {
        strip(x,0,z,width*2,14,len-2,C.wood,angle);
        for(const side of [-1,1])strip(x+side*48,-17,z,12,22,len+3,C.dark,angle);
        for(const side of [-1,1])strip(x+side*(width-6),8,z,7,2,len-5,row%2?C.gold:C.black,angle);
        strip(x-width+20,9,z,row%5===0?30:15,1,2,C.dark);
      } else {
        if(r.zone(y)!==4)strip(x,-3,z,width*2+60,6,len+2,C.green,angle);
        if(r.zone(y)!==4)strip(x,1,z,width*2+20,10,len,C.dark,angle);
        const zone=r.zone(y);
        if(zone===0||zone===5){for(let col=0;col<5;col++){const dx=(col-2)*width*.4;strip(x+dx,7,z,width*.4+.5,3,17,(Math.floor(row/3)+col)%2===0?C.pale:rgb('#805e46',2));}}
        else {
          const color=zone===1?rgb('#d9b985',2):zone===3?rgb('#527b8b'):rgb('#276546',5);
          strip(x,r.zone(y)===4?-3:7,z,width*2,3,17,color);
          for(const side of [-1,1])strip(x+side*(width-9),9,z,5,1,17,zone===3?(row%3?C.gold:C.black):C.white);
          if(row%12===0)strip(x,9,z,4,1,23,zone===4?C.gold:C.white);
          if(y>3200&&y<3850){strip(x-width*.45,10,z,width*1.05,2,17,rgb('#ae7236',3));}
          if(y>7300&&y<7900){strip(x+width*.5,10,z,width*.85,2,17,rgb('#7dbcc9',3));}
        }
      }
    }
    for(let k=Math.floor((r.y-450)/330);k<(r.y+1400)/330;k++)for(const side of [-1,1]) {
      const y=k*330+(side>0?137:0),index=Math.abs(k*7+side*3)%8;
      if((k+side)%4===0)continue;
      if(!this.preview&&!r.bridge(y)&&!r.hammers.some(h=>h.side===side&&Math.abs(h.y-y)<160))this.tabletopProp(y,side,index);
    }

    for(const y of [4400,9300])if(Math.abs(y-r.y)<1200){const x=r.center(y),z=r.y-y;for(const side of [-1,1]){for(let j=0;j<4;j++)this.part(this.rounded,x+side*207,12+j*23,z,95,22,170,rgb(j%2?'#cf7657':'#4c9398'),side*.07);}this.part(this.rounded,x,112,z,510,18,170,rgb('#477e99'));this.part(this.cube,x,109,z+86,470,9,2,C.white);}
    for(const s of r.skids)if(s.life>0){for(const side of [-1,1])this.part(this.cube,s.x+side*22,9,r.y-s.y,4,.15,11,rgb('#5a4b3b'));}
    for(const o of r.things){
      if(o.y<r.y-250||o.y>r.y+1250||(o.used&&o.kind!=='oil'&&o.kind!=='ramp'))continue;
      const x=r.center(o.y)+o.x,z=r.y-o.y;
      if(o.kind==='pawn'||o.kind==='rook'){this.piece(x,z,42,o.kind==='pawn'?0:1);continue;}
      if(o.kind==='oil'){this.part(this.ball,x,9,z,70,1.6,49,C.oil);this.part(this.ball,x+23,9,z-15,39,1.4,27,C.oil);this.part(this.ball,x-7,10,z-4,28,.4,13,rgb('#4a7084',3));}
      if(o.kind==='ramp'){
        this.part(this.cube,x,17,z,87,9,73,rgb('#d58a38',3),0,-.28);
        for(const side of [-1,1])this.part(this.cube,x+side*41,21,z,4,8,76,C.gold,0,-.28);
        for(let k=0;k<2;k++)for(const side of [-1,1])this.part(this.cube,x+side*9,23+k*4,z+12-k*23,6,1,29,C.white,-side*.7,-.28);
      }
      if(o.kind==='boost'){
        this.part(this.rounded,x,10,z,60,3,78,rgb('#208b87',3));
        for(let k=0;k<3;k++)for(const side of [-1,1])this.part(this.cube,x+side*8,12,z+22-k*20,6,1,25,C.cyan,-side*.7);
      }
      if(o.kind==='star'){
        const spin=r.time*1.4;
        for(let j=0;j<5;j++){const a=j/5*TAU+spin;this.part(this.cone,x+Math.sin(a)*8,22+Math.sin(r.time*3+o.y)*3+Math.cos(a)*8,z,9,18,5,C.gold,0,0,-a);}
        this.part(this.ball,x,22+Math.sin(r.time*3+o.y)*3,z,16,16,5,C.gold);
      }
    }
    if(FINISH-r.y<1250){for(let col=0;col<10;col++)for(let row=0;row<2;row++)this.part(this.cube,r.center(FINISH)+(col-4.5)*30,10,r.y-FINISH+row*16,30,1,16,(col+row)%2?C.black:C.white);}
    for(const h of r.hammers){if(Math.abs(h.y-r.y)>1300)continue;
      const z=r.y-h.y,x=r.center(h.y),phase=r.hammerPhase(h),side=h.side;
      this.piece(x+side*220,z,115,1,true);this.part(this.cylinder,x+side*220,20,z,97,5,97,C.gold);this.part(this.cylinder,x+side*220,92,z,73,4,73,C.gold);this.part(this.cylinder,x+side*208,95,z,22,32,22,C.metal,0,Math.PI/2);
      const lift=phase<1.6?1:phase<2.3?1-(phase-1.6)/.7*.18:phase<2.5?.82*(1-(phase-2.3)/.2):phase<2.8?0:Math.min(1,(phase-2.8)/.7);
      const hx=x+side*(85+lift*55),hy=24+lift*180,px=x+side*218,py=95,dx=hx-px,dy=hy-py;
      this.part(this.cylinder,(px+hx)/2,(py+hy)/2,z,12,Math.hypot(dx,dy),12,C.gold,0,0,-Math.atan2(dx,dy));
      this.part(this.rounded,hx,hy,z,78,40,65,C.metal,0,0,side*lift*.25);
      this.part(this.rounded,hx,hy+22,z,42,6,55,C.gold);for(const d of [-1,1]){this.part(this.rounded,hx+d*37,hy,z,7,43,69,C.dark);for(const dz of [-22,22])this.part(this.ball,hx+d*28,hy+21,z+dz,7,4,7,C.gold);}
      if(phase>1.6&&phase<2.8){const color=phase<2.5?rgb('#f4a941',4):rgb('#ed6255',4);this.part(this.cube,x+side*85,11,z,120,1,112,color);for(const d of [-1,1])this.part(this.cube,x+side*85,12,z+d*42,95,1,5,C.white);}
    }
    for(const d of r.debris){this.pieceTransform=model(d.x,d.z,r.y-d.y,1,1,1,d.angle*.35,d.angle,0);this.piece(0,0,42,d.kind==='pawn'?0:1);this.pieceTransform=null;}
    const otherLv:Levels={motor:1,wheels:1,armor:0,ram:0,gun:0};
    for(const rival of r.rivals)if(Math.abs(rival.y-r.y)<1300)this.car(rival.x,rival.y,Math.atan((r.center(rival.y+20)-r.center(rival.y-20))/40)*.75+(rival.target-rival.x)/250+rival.yaw+(rival.falling?1.4-rival.falling:0),rgb(LEAGUE[rival.index].paint,3),otherLv,'rival',rival.falling?-300*Math.pow(1-rival.falling/1.4,2)/42:0,rival.stun>0,!rival.falling&&rival.v>20);
    const air=Math.sin(r.air/1.1*Math.PI)+r.drop/42;
    this.car(r.x,r.y,r.angle+(r.falling?1.4-r.falling:0),this.paint,r.lv,r.hero,air,false,r.v>20);
    this.stage.render(this.camera,eye,light);
    c.clearRect(0,0,w,h);
    const at=(x:number,y:number,height=30)=>project(this.camera,r.center(y)+x,height,r.y-y,w,h);
    const me=at(r.x,r.y,48+air*42);this.playerY=me.y;
    const portrait=(image:HTMLImageElement|HTMLCanvasElement,p:{x:number;y:number},size:number)=>{
      const ready=image instanceof HTMLCanvasElement?image.width===128:image.complete&&image.naturalWidth>0;
      if(ready)c.drawImage(image,p.x-size/2,p.y-size*.75,size,size);
    };
    if(!r.falling&&!this.preview){c.fillStyle='#f9d65c';c.beginPath();c.moveTo(me.x,me.y-28);c.lineTo(me.x-5,me.y-36);c.lineTo(me.x+5,me.y-36);c.fill();}
    if(r.impact>0){ const p=at(r.impactX,r.impactY,35),t=1-r.impact/.45;c.save();c.globalAlpha=1-t;c.strokeStyle="#ffe7a0";c.lineWidth=3;for(let i=0;i<10;i++){const a=i/10*TAU;c.beginPath();c.moveTo(p.x+Math.cos(a)*(8+t*22),p.y+Math.sin(a)*(8+t*22));c.lineTo(p.x+Math.cos(a)*(17+t*35),p.y+Math.sin(a)*(17+t*35));c.stroke();}c.restore();}
    for(let i=0;i<r.rivals.length;i++){
      const rival=r.rivals[i];if(rival.falling)continue;const p=at(rival.x,rival.y,48);
      if(p.y<110||p.y>h-140)continue;
      portrait(this.rivals[i],p,21);
      if(rival.net>0)drawWeb(c,p.x,p.y+9,rival.net);
      if(i===2){c.font='bold 10px system-ui';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#123540';c.fillStyle='#fff6da';c.strokeText(LEAGUE[rival.index].name,p.x,p.y-34);c.fillText(LEAGUE[rival.index].name,p.x,p.y-34);}
    }
    if(this.ghost?.version===1&&r.time*1000<this.ghost.time){
      const g=this.ghost,t=r.time*1000;let i=0;while(i<g.t.length-2&&g.t[i+1]<t)i++;
      const f=Math.max(0,Math.min(1,(t-g.t[i])/Math.max(1,g.t[i+1]-g.t[i]))),gy=g.y[i]+(g.y[i+1]-g.y[i])*f,gx=(g.x[i]+(g.x[i+1]-g.x[i])*f)*HALF;
      const p=at(gx,gy,25);if(Number.isFinite(p.x)){c.save();c.globalAlpha=.42;c.fillStyle='#b1ffff';c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.roundRect(p.x-17,p.y-27,34,54,10);c.fill();c.stroke();portrait(this.portrait,p,25);c.restore();c.fillStyle='#e5fffb';c.font='bold 11px system-ui';c.textAlign='center';c.fillText('Ghost · '+this.ghostName,p.x,p.y-34);}
    }
    for(const shot of r.shots)if(shot.life>0){
      const start=at(r.x,r.y+35,40),end=at(shot.target?.x??shot.x,shot.target?.y??shot.y,30);
      c.save();c.globalAlpha=Math.min(1,shot.life*5);c.shadowBlur=13;c.shadowColor=r.hero==='inventor'?'#ff5845':'#4edfff';
      if(r.hero==='knight'){const p=at(shot.x,shot.y,32);c.fillStyle='#ffbb46';c.beginPath();c.ellipse(p.x,p.y+6,6,14,0,0,TAU);c.fill();c.fillStyle='#273c4a';c.beginPath();c.arc(p.x,p.y,6,0,TAU);c.fill();}
      else{c.strokeStyle=r.hero==='inventor'?'#ff5143':'#60deff';c.lineWidth=5;c.beginPath();c.moveTo(start.x,start.y);for(let i=1;i<=10;i++)c.lineTo(start.x+(end.x-start.x)*i/10+(r.hero==='mage'&&i<10?Math.sin(i*9+r.time*40)*12:0),start.y+(end.y-start.y)*i/10);c.stroke();c.strokeStyle='#fff8dc';c.lineWidth=1.5;c.stroke();}c.restore();
    }
    if(r.countdown>0&&!this.preview){c.fillStyle='#143d49d9';c.beginPath();c.roundRect(w/2-42,h*.4-45,84,88,24);c.fill();c.fillStyle='#fff4d1';c.font='bold 55px system-ui';c.textAlign='center';c.fillText(String(Math.ceil(r.countdown)),w/2,h*.4+19);}
  }
  dispose(){this.stage.dispose();}
}
