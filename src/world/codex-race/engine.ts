import { LEAGUE, type Part, type Ghost } from '../garage';
import type { HeroId } from '../types';

export const FINISH = 13800, HALF = 150;
export const BRIDGE_START = 5100, BRIDGE_END = 6300;
export type Levels = Record<Part, number>;
export type Kind = 'pawn' | 'rook' | 'oil' | 'ramp' | 'boost' | 'star';
export type Thing = { y: number; x: number; kind: Kind; used: boolean };
export type Rival = { x: number; y: number; v: number; target: number; stun: number; net: number; bump: number; oil: number; finish: number; index: number; kick: number; yaw: number; falling: number; rescue: number; falls: number; lastPush: number };
export type Replay = Ghost & { y: number[]; version: 1 };
export type Shot = { life: number; x: number; y: number; target: Rival | null; hit: boolean };
export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
export function seeded(id: string) {
  let seed = 2166136261;
  for (const ch of id) seed = Math.imul(seed ^ ch.charCodeAt(0), 16777619);
  return () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
}
export class Race {
  readonly hammers = [{y:1000,side:-1},{y:1600,side:1},{y:12000,side:-1},{y:12600,side:1},{y:13200,side:-1}].map((h,i)=>({...h,offset:i*.85,hit:[-1,-1,-1,-1]}));
  hammerHits = 0;
  readonly debris: {x:number;y:number;z:number;vx:number;vy:number;vz:number;angle:number;spin:number;life:number;kind:Kind}[] = [];
  readonly things: Thing[] = [];
  readonly rivals: Rival[];
  readonly run: Replay = { t: [], x: [], y: [], time: 0, version: 1 };
  readonly shots: Shot[] = Array.from({ length: 4 }, () => ({ life: 0, x: 0, y: 0, target: null, hit: false }));
  readonly skids = Array.from({ length: 180 }, () => ({ x: 0, y: 0, life: 0 }));
  readonly phase: number;
  x = 0; y = 0; vx = 0; v = 0; angle = 0; time = 0; countdown = 2.4;
  spin = 0; air = 0; boost = 0; cooldown = 0; bump = 0;
  bodyStyle = 1;
  zoneSeen = -1;
  heading = 0; steering = 0; drift = 0; pushedOff = 0;
  falling = 0; falls = 0; impact = 0; impactX = 0; impactY = 0; yaw = 0; rescue = 0; bridgeWarned = false;
  stars = 0; knocked = 0; hits = 0; jumps = 0; spins = 0; fired = 0;
  message = 'Hold “Go” to start!'; messageTime = 3;
  done = false; place = 4; skidIndex = 0; sample = 0; skidClock = 0;
  constructor(readonly hero: HeroId, readonly lv: Levels, readonly league: number, readonly week: string, readonly course=0) {
    const random = seeded(week+(course?'castle':'')); this.phase = random() * Math.PI * 2;
    const kinds: Kind[] = ['pawn', 'rook', 'oil', 'ramp', 'boost'];
    for (let y = 800; y < FINISH - 450; y += 320) {
      const x = (Math.floor(random() * 5) - 2) * 53;
      this.things.push({ y, x, kind: kinds[Math.floor(random() * kinds.length)], used: false });
      for (let i = 0; i < 3; i++) this.things.push({ y: y + 100 + i * 42, x: -x * .8, kind: 'star', used: false });
    }
    // A readable opening introduces each toy before the denser weekly section.
    this.things.splice(0, 16,
      { y: 650, x: 0, kind: 'boost', used: false },
      { y: 1300, x: 0, kind: 'oil', used: false },
      { y: 1900, x: 0, kind: 'ramp', used: false },
      { y: 2040, x: 0, kind: 'rook', used: false },
      ...[1980, 2050, 2120].map(y => ({ y, x: 0, kind: 'star' as const, used: false })));
    for (const o of this.things) if (o.y > BRIDGE_START - 350 && o.y < BRIDGE_END + 350) { o.kind = 'star'; o.x = 0; }
    for(const [y,x] of [[6850,-75],[7100,75],[8350,-75],[8600,75]])this.things.push({y,x,kind:'pawn',used:false});
    this.things.push({y:8900,x:35,kind:'ramp',used:false});
    if(course){for(const h of this.hammers){h.y=h.y<2000?h.y+900:h.y-1800;}for(const o of this.things)if(o.kind==='oil')o.kind='boost';}
    this.things.sort((a, b) => a.y - b.y);
    this.rivals = [0, 1, 2].map((i) => ({ x: (i - 1) * 85, y: 65 + i * 65, v: 0, target: (i - 1) * 85, stun: 0, net: 0, kick: 0, yaw: 0, falling: 0, rescue: 0, falls: 0, lastPush: -100, bump: 0, oil: 6 + i, finish: 0, index: i === 2 ? league - 1 : Math.max(0, league - 3 + i) }));
  }
  zone(y:number) { if(this.course)return this.bridge(y)?2:y<4200?5:y<9600?3:0; return y<2200?0:y<BRIDGE_START?1:y<=BRIDGE_END?2:y<9600?3:y<11700?4:5; }
  zoneName(y:number) { return ['Chess start','Big breakfast','Ruler bridge','Workshop','Play table','Rook castle'][this.zone(y)]; }
  hammerPhase(h:{offset:number}) { return (this.time+h.offset)%4.2; }
  surface(y:number,x:number) { if(y>3200&&y<3850&&x<20)return 'syrup';if(y>7300&&y<7900&&x>0)return 'slick';return 'normal'; }
  bridge(y: number) { return y >= BRIDGE_START && y <= BRIDGE_END; }
  width(y: number) { const neck=28*Math.max(0,1-Math.abs(y-4400)/350)+24*Math.max(0,1-Math.abs(y-9300)/350);return 76 + (74-neck) * clamp(Math.max(BRIDGE_START-y, y-BRIDGE_END) / 350, 0, 1); }
  center(y: number) {
    const bend = (p: number) => (this.course?310:265)*Math.sin(p/(this.course?760:620)+this.phase)+115*Math.sin(p/(this.course?460:1100)+this.phase*.7);
    const t = clamp((y-(BRIDGE_START-500))/(BRIDGE_END-BRIDGE_START+1000),0,1);
    const straight = bend(BRIDGE_START-500)*(1-t)+bend(BRIDGE_END+500)*t;
    const blend = clamp(Math.min(y-(BRIDGE_START-500),BRIDGE_END+500-y)/500,0,1);
    return bend(y)*(1-blend*blend*(3-2*blend))+straight*blend*blend*(3-2*blend);
  }
  get drop() { return this.falling > 0 ? -300 * Math.pow(1-this.falling/1.4, 2) : 0; }
  fall() { this.falling=1.4; this.falls++; this.air=0; this.v=0; this.vx=0; this.say('Fell off! Back to the bridge'); }

  rivalFall(r:Rival) { if(r.falling||r.rescue||r.finish)return; r.falling=1.4;r.falls++;r.v=0;r.kick=0;
    if(this.time-r.lastPush<2){this.pushedOff++;this.say('A rival fell off the bridge!');}
  }
  knock(o:Thing, speed=this.v, lateral=this.vx, count=true) {
    o.used=true; if(count)this.knocked++;
    if(this.debris.length>=24)this.debris.shift();
    this.debris.push({x:this.center(o.y)+o.x,y:o.y,z:12,vx:lateral*.65+(o.x-this.x)*2,vy:speed*.65,vz:120+Math.min(180,Math.abs(speed)*.4),angle:0,spin:3+Math.abs(speed)/90,life:3.5,kind:o.kind});
  }
  contact(a:{x:number;y:number;v:number;vx:number;yaw:number},b:{x:number;y:number;v:number;vx:number;yaw:number}) {
    const dx=this.center(a.y)+a.x-this.center(b.y)-b.x,dy=a.y-b.y;
    const px=54-Math.abs(dx),py=84-Math.abs(dy); if(px<=0||py<=0)return 0;
    const side=px<py,n= Math.sign(side?dx:dy)||1;
    const penetration=(side?px:py)+.01;
    if(side){a.x+=n*penetration/2;b.x-=n*penetration/2;}else{a.y+=n*penetration/2;b.y-=n*penetration/2;}
    const closing=((side?a.vx:a.v)-(side?b.vx:b.v))*n;
    if(closing>=0)return 0;
    const impulse=-closing*.56;
    if(side){a.vx+=n*impulse;b.vx-=n*impulse;}else{a.v+=n*impulse;b.v-=n*impulse;}
    const torque=clamp((side?dy/84:dx/54)*impulse*.001,-.12,.12);
    a.yaw+=torque;b.yaw-=torque;
    return impulse;
  }
  say(message: string) { this.message = message; this.messageTime = 1.8; }
  hit(r: Rival) { r.stun = .9; r.net = this.lv.gun >= 3 ? 1.7 : 0; this.hits++; this.say(this.lv.gun >= 3 ? 'Caught in the net!' : 'Hit!'); }
  fire() {
    if (!this.lv.gun || this.cooldown > 0 || this.done || this.countdown > 0 || this.falling > 0) return;
    this.cooldown = [0, 4.4, 3.3, 2.9, 2.5][this.lv.gun]; this.fired++;
    let count = 0;
    for (const r of this.rivals) {
      if (r.y < this.y - 25 || r.y > this.y + 620 || r.finish || r.falling || r.rescue) continue;
      const shot = this.shots.find(s => s.life <= 0); if (!shot) break;
      shot.life = this.hero === 'knight' ? 1.1 : .32; shot.x = this.x; shot.y = this.y + 30; shot.target = r; shot.hit = false;
      if (this.hero !== 'knight') { this.hit(r); shot.hit = true; }
      if (++count >= (this.lv.gun === 4 ? 2 : 1)) break;
    }
    if (!count) {
      const th = this.things.find(o => !o.used && (o.kind === 'pawn' || o.kind === 'rook') && o.y > this.y && o.y < this.y + 500 && Math.abs(o.x - this.x) < 60);
      const shot = this.shots.find(s => s.life <= 0)!;
      shot.life = .35; shot.x = this.x; shot.y = th?.y ?? this.y + 450; shot.target = null; shot.hit = true;
      if (th) { this.knock(th,420,0); this.say('Piece knocked down!'); }
    }
  }
  step(dt: number, steer: number, pedal = 0) {
    if (this.done) return;
    if (this.countdown > 0) { this.countdown = Math.max(0, this.countdown - dt); return; }
    for(let i=this.debris.length-1;i>=0;i--){const d=this.debris[i];d.life-=dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.z+=d.vz*dt;d.vz-=600*dt;d.angle+=d.spin*dt;
      if(d.z<12){d.z=12;d.vz=Math.abs(d.vz)>45?-d.vz*.3:0;d.vx*=Math.exp(-dt*9);d.vy*=Math.exp(-dt*9);d.spin*=Math.exp(-dt*8);}if(d.life<=0)this.debris.splice(i,1);}
    this.time += dt; this.messageTime -= dt;
    this.cooldown = Math.max(0, this.cooldown - dt); this.bump -= dt;
    this.spin = Math.max(0, this.spin - dt); this.air = Math.max(0, this.air - dt); this.boost = Math.max(0, this.boost - dt);
    this.impact=Math.max(0,this.impact-dt); this.yaw*=Math.exp(-dt*5); this.rescue=Math.max(0,this.rescue-dt);
    const wasFalling=this.falling>0;
    if(wasFalling) { this.falling=Math.max(0,this.falling-dt); if(!this.falling) { this.x=0; this.vx=0; this.yaw=0; this.heading=0; this.steering=0; this.rescue=1.2; this.say('Back on the track!'); } }
    if(this.zoneSeen!==this.zone(this.y)){this.zoneSeen=this.zone(this.y);this.say(this.zoneName(this.y));}
    if(!this.bridgeWarned && this.y>BRIDGE_START-650) { this.bridgeWarned=true; this.say('Narrow bridge! Stay in the middle'); }
    if(!wasFalling) {
    const speed = 315 + this.lv.motor * 24;
    const edge = !this.bridge(this.y) && Math.abs(this.x) > this.width(this.y) - 22;
    const surface=this.surface(this.y,this.x);
    const targetSpeed = speed * (surface==='syrup'?.68:1) * (this.boost > 0 && pedal > 0 ? 1.27 : 1) * (this.spin > 0 ? .67 : 1) * (edge ? .76 : 1);
    // The opposite pedal brakes to zero before engaging the other direction.
    // Releasing both pedals coasts to a stop; there is no automatic throttle.
    if (pedal === 0) this.v = Math.sign(this.v) * Math.max(0, Math.abs(this.v) - 145 * dt);
    else if (this.v * pedal < 0) this.v = Math.sign(this.v) * Math.max(0, Math.abs(this.v) - 680 * dt);
    else this.v += ((pedal > 0 ? targetSpeed : -targetSpeed * .4) - this.v) * Math.min(1, dt * 2.8);
    if (Math.abs(this.v) < .001) this.v = 0;
    const grip=(3.2+this.lv.wheels*.7)*(surface==='slick'?.42:1)*(this.spin>0?.22:1);
    const curve=(this.center(this.y+20)-this.center(this.y-20))/40;
    const motion=Math.min(1,Math.abs(this.v)/90),direction=this.v<0?-1:1;
    // Steering turns the chassis first; tyre grip then brings velocity into line.
    this.steering+=(steer-this.steering)*Math.min(1,dt*9);
    const desiredHeading=this.steering*.66*motion*direction;
    this.heading+=(desiredHeading-this.heading)*Math.min(1,dt*(2.8+this.lv.wheels*.2));
    const desired=Math.sin(this.heading)*Math.abs(this.v)-curve*this.v*.08;
    this.vx+=(desired-this.vx)*Math.min(1,grip*dt);
    this.drift=this.vx-desired;
    if(edge)this.vx-=Math.sign(this.x)*650*dt*motion;
    this.x=clamp(this.x+this.vx*dt,-HALF-12,HALF+12);
    this.y=Math.max(-240,this.y+this.v*Math.cos(this.heading)*dt);
    if(this.y<=-240&&this.v<0)this.v=0;
    this.angle=this.spin>0?this.angle+dt*12:Math.atan(curve)+this.heading+this.yaw;
    if(this.bridge(this.y) && Math.abs(this.x)>this.width(this.y)-8 && !this.rescue) this.fall();
    }
    this.sample += dt; this.skidClock += dt;
    if (this.sample >= .1) { this.sample -= .1; this.run.t.push(Math.round(this.time * 1000)); this.run.x.push(this.x / HALF); this.run.y.push(this.y); }
    for (const s of this.skids) s.life -= dt;
    if (!this.air && this.skidClock > .035 && (Math.abs(this.vx) > 65 || this.spin)) {
      this.skidClock = 0; const s = this.skids[this.skidIndex++ % this.skids.length]; s.x = this.x + this.center(this.y); s.y = this.y; s.life = 2.8;
    }
    for (const o of this.things) {
      if (this.falling || o.used || Math.abs(o.y - this.y) > 27 || Math.abs(o.x - this.x) > (o.kind === 'ramp' ? 45 : 32)) continue;
      if (this.air > 0 && o.kind !== 'star') continue;
      o.used = true;
      if (o.kind === 'star') { this.stars++; continue; }
      if (o.kind === 'boost') { this.boost = 1.5; this.say('Speed boost!'); }
      else if (o.kind === 'oil') { this.spin = 1.05 - this.lv.wheels * .16; this.spins++; this.say('Oil! Spinning!'); }
      else if (o.kind === 'ramp') { this.air = 1.1; this.jumps++; this.say('Jump!'); }
      else if (this.lv.ram >= (o.kind === 'rook' ? 3 : 1)) { this.knock(o); this.say('Ram — bam!'); }
      else { this.knock(o); this.v *= .52 + this.lv.armor * .09; this.say(this.lv.armor ? 'Armor saved you!' : 'Boom! Keep going!'); }
    }
    for (let i = 0; i < this.rivals.length; i++) {
      const r = this.rivals[i]; r.stun -= dt; r.net -= dt; r.bump -= dt; r.oil -= dt; r.rescue=Math.max(0,r.rescue-dt); r.yaw*=Math.exp(-dt*5);
      if (r.finish) continue;
      if(r.falling>0){r.falling=Math.max(0,r.falling-dt);if(!r.falling){r.x=0;r.target=0;r.kick=0;r.yaw=0;r.stun=0;r.net=0;r.rescue=1.2;}continue;}
      const gap = r.y - this.y;
      // Rubber-banding is bounded: upgrades still decide the final straight.
      const base = 245 + (this.league - 1) * 46 + i * 5;
      const catchup = this.y < FINISH - 1600 ? clamp(1 - gap / 1800, .78, 1.2) : 1;
      r.v += (base * catchup * (this.surface(r.y,r.x)==='syrup'?.68:1) * (r.stun > 0 ? .46 : 1) * (r.net > 0 ? .58 : 1) - r.v) * dt * 3;
      for (const o of this.things) {
        if (o.used || o.y < r.y || o.y > r.y + 110 + this.league * 35 || o.kind === 'star' || o.kind === 'boost' || o.kind === 'ramp') continue;
        if (Math.abs(o.x - r.target) < 42) r.target = clamp(o.x + (o.x > 0 ? -75 : 75), -115, 115);
      }
      if(this.league>=3)for(const h of this.hammers)if(h.y-r.y>-70&&h.y-r.y<360)r.target=-h.side*65;
      r.target=clamp(r.target,-this.width(r.y+180)+35,this.width(r.y+180)-35);
      // AI has the same finite tyre response: an impact cannot be erased by snapping to a lane.
      const wanted=clamp((r.target-r.x)*(1.2+this.league*.25),-125,125);
      r.kick+=(wanted-r.kick)*Math.min(1,dt*(this.time-r.lastPush<.6?1.1:3.4));
      r.x+=r.kick*dt;
      if(!this.bridge(r.y))r.x=clamp(r.x,-HALF-12,HALF+12);
      r.y += r.v * dt;
      for (const o of this.things) if (!o.used && Math.abs(o.y - r.y) < 15 && Math.abs(o.x - r.x) < 27 && r.stun <= 0 && (o.kind === 'oil' || o.kind === 'rook' || o.kind === 'pawn')) { if(o.kind!=='oil')this.knock(o,r.v,r.kick,false); r.stun = .65; r.v *= .7; }
      if (!this.bridge(r.y) && i === 2 && this.league >= 4 && r.oil <= 0 && gap > 80 && gap < 480 && this.y < FINISH - 800) {
        this.things.push({ y: r.y - 45, x: r.x, kind: 'oil', used: false }); r.oil = LEAGUE[this.league - 1].oil;
      }
      if(!this.falling && !this.rescue && !r.rescue && this.air<=0){
        const other={x:r.x,y:r.y,v:r.v,vx:r.kick,yaw:r.yaw};const impulse=this.contact(this,other);
        r.x=other.x;r.y=other.y;r.v=other.v;r.kick=other.vx;r.yaw=other.yaw;if(impulse>8)r.lastPush=this.time;
        if(impulse>12 && this.bump<=0){this.bump=.18;this.impact=.25;this.impactX=(this.x+r.x)/2;this.impactY=(this.y+r.y)/2;this.say('Bam! Crash');}
      }
      if (r.y >= FINISH) r.finish = this.time;
    }
    for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) {
      const a = this.rivals[i], b = this.rivals[j];
      if(a.falling||b.falling||a.rescue||b.rescue||a.finish||b.finish)continue;
      const aa={x:a.x,y:a.y,v:a.v,vx:a.kick,yaw:a.yaw},bb={x:b.x,y:b.y,v:b.v,vx:b.kick,yaw:b.yaw};this.contact(aa,bb);
      Object.assign(a,{x:aa.x,y:aa.y,v:aa.v,kick:aa.vx,yaw:aa.yaw});Object.assign(b,{x:bb.x,y:bb.y,v:bb.v,kick:bb.vx,yaw:bb.yaw});
    }
    if(!this.falling&&!this.rescue&&this.bridge(this.y)&&Math.abs(this.x)>this.width(this.y)-8)this.fall();
    for(const r of this.rivals)if(this.bridge(r.y)&&Math.abs(r.x)>this.width(r.y)-8)this.rivalFall(r);
    for(const h of this.hammers){const phase=this.hammerPhase(h),cycle=Math.floor((this.time+h.offset)/4.2);if(phase<2.5||phase>2.8)continue;
      if(!this.falling&&!this.rescue&&this.air<=0&&Math.abs(this.y-h.y)<58&&Math.abs(this.x-h.side*85)<62&&h.hit[0]!==cycle){h.hit[0]=cycle;this.hammerHits++;this.v*=.4;this.vx-=h.side*110;this.yaw=-h.side*.18;this.impact=.3;this.impactX=this.x;this.impactY=this.y;this.say('Boom! Pass the hammer on the other side');}
      this.rivals.forEach((r,i)=>{if(!r.falling&&!r.rescue&&Math.abs(r.y-h.y)<58&&Math.abs(r.x-h.side*85)<62&&h.hit[i+1]!==cycle){h.hit[i+1]=cycle;r.v*=.4;r.kick-=h.side*110;r.stun=.45;}});
    }
    for (const s of this.shots) {
      if (s.life <= 0) continue; s.life -= dt;
      if (this.hero === 'knight' && s.target && !s.hit) {
        const dx = s.target.x - s.x, dy = s.target.y - s.y, distance = Math.hypot(dx, dy);
        if(s.target.falling||s.target.rescue){s.life=0;continue;}
        if (distance < 1100 * dt + 20) { this.hit(s.target); s.hit = true; s.life = .15; }
        else { s.x += dx / distance * 1100 * dt; s.y += dy / distance * 1100 * dt; }
      }
    }
    this.place = 1 + this.rivals.filter(r => r.y > this.y).length;
    if (this.y >= FINISH) { this.done = true; this.run.time = Math.round(this.time * 1000); this.run.t.push(this.run.time); this.run.x.push(this.x / HALF); this.run.y.push(FINISH); }
  }
}
