import { drawWeb } from './web-effect';
import { LEAGUE } from '../garage';
import { BRIDGE_START, BRIDGE_END, FINISH, HALF, Race, type Levels, type Replay } from './engine';

const TAU = Math.PI * 2;
function rounded(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r = 8) { c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); }
function oval(c: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.fill(); }
function path(c: CanvasRenderingContext2D, points: number[]) { c.beginPath(); c.moveTo(points[0], points[1]); for (let i = 2; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]); c.closePath(); c.fill(); }
function sprite(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas'); canvas.width = w * 2; canvas.height = h * 2;
  const c = canvas.getContext('2d')!; c.scale(2, 2); draw(c); return canvas;
}
// All scenery is original procedural artwork, rasterized once per screen.
function piece(kind: string, dark = false) {
  return sprite(100, 125, c => {
    c.fillStyle = '#25180d38'; oval(c, 61, 108, 32, 10);
    const g = c.createLinearGradient(20, 0, 77, 0);
    g.addColorStop(0, dark ? '#2d393d' : '#98653e'); g.addColorStop(.32, dark ? '#849497' : '#ffe0a0'); g.addColorStop(.57, dark ? '#4c6267' : '#ddb477'); g.addColorStop(1, dark ? '#172a31' : '#805536'); c.fillStyle = g;
    oval(c, 46, 104, 28, 10); rounded(c, 18, 94, 56, 10, 3); oval(c, 46, 94, 28, 8);
    path(c, [26, 91, 35, 76, 39, 52, 53, 52, 57, 76, 66, 91]);
    oval(c, 46, 57, 19, 6);
    if (kind === 'pawn') { oval(c, 46, 37, 18, 18); }
    else if (kind === 'rook') {
      rounded(c, 25, 29, 42, 27, 3); for (let i = 0; i < 3; i++) rounded(c, 23 + i * 16, 18, 13, 19, 2);
    } else if (kind === 'knight') {
      path(c, [29, 57, 35, 37, 29, 30, 42, 16, 43, 6, 53, 17, 60, 22, 68, 39, 59, 44, 49, 34, 53, 57]);
      c.fillStyle = '#172a31'; oval(c, 51, 26, 2, 2);
    } else {
      path(c, [30, 51, 25, 27, 37, 36, 46, 20, 55, 36, 68, 27, 62, 51]);
      rounded(c, 42, 8, 8, 21, 1); rounded(c, 36, 13, 20, 7, 1);
    }
    c.strokeStyle = dark ? '#d7e9db55' : '#fff5c75c'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(29, 97); c.lineTo(62, 97); c.stroke();
    c.strokeStyle = '#472a1720'; c.lineWidth = 1;
    for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(35 + k * 5, 64); c.lineTo(32 + k * 6, 84); c.stroke(); }
  });
}
function castle() {
  return sprite(145, 145, c => {
    c.fillStyle = '#30231830'; oval(c, 83, 127, 60, 13);
    const g = c.createLinearGradient(0, 0, 130, 0); g.addColorStop(0, '#b77850'); g.addColorStop(.4, '#ffe3aa'); g.addColorStop(1, '#9a5f3c'); c.fillStyle = g;
    rounded(c, 23, 61, 97, 61, 4);
    for (const x of [13, 98]) { rounded(c, x, 31, 31, 96, 5); for (let i = 0; i < 3; i++) rounded(c, x - 2 + i * 12, 20, 10, 23, 1); }
    for (let i = 0; i < 4; i++) rounded(c, 43 + i * 15, 51, 10, 19, 1);
    c.fillStyle = '#664733'; rounded(c, 56, 85, 31, 37, 16);
    c.fillStyle = '#bf8c60'; rounded(c, 61, 94, 21, 28, 3);
    c.strokeStyle = '#82563955'; for (let y = 70; y < 120; y += 13) { c.beginPath(); c.moveTo(25, y); c.lineTo(117, y); c.stroke(); }
    c.fillStyle = '#ce533e'; path(c, [72, 15, 104, 24, 72, 34]); c.fillStyle = '#6f5c40'; rounded(c, 69, 14, 4, 39, 1);
  });
}
function car(lv: Levels, paint: string, hero: string) {
  return sprite(100, 140, c => {
    c.translate(50, 67);
    for (const side of [-1, 1]) for (const end of [-1, 1]) {
      c.fillStyle = lv.wheels ? '#253239' : '#795239'; rounded(c, side * 24 - 8 - lv.wheels, end * 25 - 14, 16 + lv.wheels * 2, 29 + lv.wheels, 5);
      c.fillStyle = lv.wheels >= 3 ? '#eecb68' : '#9eaeb2'; rounded(c, side * 29 - 3, end * 25 - 8, 5, 16, 2);
      c.fillStyle = '#ffffff28'; for (let i = 0; i < 4; i++) c.fillRect(side * 24 - 5, end * 25 - 10 + i * 6, 10, 2);
    }
    c.fillStyle = '#273743'; rounded(c, -24, -43, 48, 87, 14);
    const g = c.createLinearGradient(-25, 0, 25, 0); g.addColorStop(0, '#243a43'); g.addColorStop(.2, paint); g.addColorStop(.43, '#fff1b9'); g.addColorStop(.57, paint); g.addColorStop(1, paint); c.fillStyle = g; rounded(c, -22, -44, 44, 83, 14);
    c.fillStyle = '#ffffffb0'; rounded(c, -13, -38, 7, 24, 3);
    c.fillStyle = '#1a3949'; rounded(c, -17, -7, 34, 34, 10); c.fillStyle = '#88babe'; rounded(c, -14, -5, 28, 15, 7);
    c.fillStyle = '#ffedb2'; rounded(c, -19, -41, 9, 5, 2); rounded(c, 10, -41, 9, 5, 2);
    c.fillStyle = '#eb674b'; rounded(c, -20, 33, 9, 6, 2); rounded(c, 11, 33, 9, 6, 2);
    if (lv.motor) { c.fillStyle = '#b9cbd1'; for (let i = 0; i < lv.motor; i++) rounded(c, -13 + i * 8, 37, 5, 14, 2); }
    if (lv.motor >= 2) { c.fillStyle = '#2d4853'; rounded(c, -31, 32, 62, 7, 2); }
    if (lv.armor) for (const side of [-1, 1]) { c.fillStyle = '#9eafb5'; rounded(c, side * 23 - 4, -13, 8, 11 + lv.armor * 7, 2); c.fillStyle = '#eaf7f5'; for (let i = 0; i < lv.armor; i++) oval(c, side * 23, -7 + i * 7, 1.5, 1.5); }
    if (lv.ram) { c.fillStyle = lv.ram >= 3 ? '#ffd36e' : '#bac8cc'; path(c, [-28, -44, -26, -49 - lv.ram * 2, -15, -45, 0, -52 - lv.ram * 2, 15, -45, 26, -49 - lv.ram * 2, 28, -44]); }
    if (lv.gun) {
      c.fillStyle = '#263f4b'; rounded(c, -8, -26, 16, 21, 5);
      c.fillStyle = hero === 'inventor' ? '#ff665a' : hero === 'mage' ? '#a2f3ff' : '#b5c6cd';
      if (hero === 'mage') path(c, [0, -46, -9, -30, -2, -30, -6, -15, 10, -35, 2, -35]);
      else { rounded(c, -4, -43, 8, 22, 2); if (lv.gun === 4) rounded(c, 8, -41, 5, 19, 2); }
    }
  });
}
export class Renderer {
  private pieces = ['pawn', 'rook', 'knight', 'king'].map(k => piece(k));
  private castle = castle();
  private kart: HTMLCanvasElement;
  private others: HTMLCanvasElement[];
  private portraits: HTMLImageElement[];
  private hero = new Image();
  private heroPortrait = document.createElement('canvas');
  private camera = 0;
  private wood: CanvasPattern | null;
  constructor(private c: CanvasRenderingContext2D, private race: Race, paint: string, actor: string, private ghost?: Replay, private ghostName = 'Me') {
    this.kart = car(race.lv, paint, race.hero);
    const rivalLv = { motor: 1, wheels: 1, armor: 0, ram: 0, gun: 0 };
    this.others = race.rivals.map(r => car(rivalLv, LEAGUE[r.index].paint, 'rival'));
    this.portraits = race.rivals.map(r => { const i = new Image(); i.src = `/world-art/race-${LEAGUE[r.index].im}.png`; return i; });
    const preparePortrait = (mask?: HTMLImageElement) => {
      const source = document.createElement('canvas'); source.width = this.hero.naturalWidth; source.height = this.hero.naturalHeight;
      const ctx = source.getContext('2d')!; ctx.drawImage(this.hero, 0, 0);
      if (mask) { ctx.globalCompositeOperation = 'destination-in'; ctx.drawImage(mask, 0, 0, source.width, source.height); }
      const crop = race.hero === 'inventor' ? [.53, .16, .36, .3] : race.hero === 'mage' ? [.45, .23, .3, .24] : [.13, .14, .36, .25];
      this.heroPortrait.width = 128; this.heroPortrait.height = 128;
      const pc = this.heroPortrait.getContext('2d')!;
      pc.beginPath(); pc.ellipse(64, 67, 59, 61, 0, 0, TAU); pc.clip();
      pc.drawImage(source, crop[0] * source.width, crop[1] * source.height, crop[2] * source.width, crop[3] * source.height, 0, 0, 128, 128);
    };
    this.hero.onload = () => {
      if (actor.includes('-level-')) { const mask = new Image(); mask.onload = () => preparePortrait(mask); mask.src = actor.replace('.png', '-mask.svg'); }
      else preparePortrait();
    };
    this.hero.src = actor;
    this.wood = c.createPattern(sprite(240, 240, ctx => {
      ctx.fillStyle = '#d8ae7e'; ctx.fillRect(0, 0, 240, 240);
      ctx.strokeStyle = '#95674520'; ctx.lineWidth = 1;
      for (let i = 0; i < 35; i++) { ctx.beginPath(); ctx.moveTo(0, i * 7); ctx.bezierCurveTo(70, i * 7 + 6, 130, i * 7 - 10, 240, i * 7 + 2); ctx.stroke(); }
    }), 'repeat');
    this.camera = race.center(0);
  }
  draw(w: number, h: number, dt: number) {
    const c = this.c, r = this.race, playerY = h - 235;
    let low=Infinity,high=-Infinity;for(let d=-150;d<1200;d+=50){low=Math.min(low,r.center(r.y+d)-r.width(r.y+d)-30);high=Math.max(high,r.center(r.y+d)+r.width(r.y+d)+30);}
    const scale=Math.min(w/410,(w-30)/(high-low));
    this.camera += ((low+high)/2 - this.camera) * Math.min(1, dt * 6);
    const sx = (x: number) => w / 2 + (x - this.camera) * scale;
    const sy = (y: number) => playerY - (y - r.y) * scale;
    c.clearRect(0, 0, w, h); c.fillStyle = this.wood || '#d8ae7e'; c.fillRect(0, 0, w, h);
    c.fillStyle='#49636f';c.fillRect(0,sy(BRIDGE_END),w,(BRIDGE_END-BRIDGE_START)*scale);
    // A thick, bevelled winding board, rendered as curved quadrilateral tiles.
    const bottom = r.y - (h - playerY) / scale - 100, top = r.y + playerY / scale + 100;
    for (let y = Math.floor(bottom / 60) * 60; y < top; y += 60) {
      const a = sx(r.center(y)), b = sx(r.center(y + 60)), ya = sy(y), yb = sy(y + 60), hw = r.width(y) * scale;
      c.fillStyle = '#352b2340'; path(c, [a - hw - 7, ya + 12, a + hw + 18, ya + 12, b + hw + 18, yb + 12, b - hw - 7, yb + 12]);
      c.fillStyle = '#83552f'; path(c, [a - hw - 9, ya, a + hw + 9, ya, b + hw + 9, yb, b - hw - 9, yb]);
      c.fillStyle = '#f4d49a'; path(c, [a - hw - 5, ya, a + hw + 5, ya, b + hw + 5, yb, b - hw - 5, yb]);
      for (let col = 0; col < 5; col++) {
        c.fillStyle = (r.zone(y)===0||r.zone(y)===5)?(((Math.floor(y / 60) + col) & 1) ? '#a97955' : '#f3dfb9'):r.zone(y)===1?'#d9b985':r.zone(y)===3?'#527b8b':r.zone(y)===4?'#287460':'#d9b985';
        if(r.surface(y,(col-2)*60)==='syrup')c.fillStyle='#ae7236';if(r.surface(y,(col-2)*60)==='slick')c.fillStyle='#7dbcc9';
        const left = (col * .4 - 1) * hw, right = left + .4 * hw;
        path(c, [a + left, ya + .5, a + right + .5, ya + .5, b + right + .5, yb, b + left, yb]);
      }
    }
    if (sy(FINISH) > -80 && sy(FINISH) < h) {
      for (let i = 0; i < 10; i++) for (let j = 0; j < 2; j++) { c.fillStyle = (i + j) % 2 ? '#23424b' : '#fff9e8'; c.fillRect(sx(r.center(FINISH) - HALF + i * 30), sy(FINISH) + j * 15 * scale, 30 * scale + 1, 15 * scale + 1); }
    }
    for (const s of r.skids) if (s.life > 0) { c.fillStyle = `rgba(43,35,33,${s.life * .12})`; c.fillRect(sx(s.x - 14), sy(s.y), 3 * scale, 8 * scale); c.fillRect(sx(s.x + 14), sy(s.y), 3 * scale, 8 * scale); }
    for (const o of r.things) {
      if (o.used && o.kind !== 'ramp') continue;
      const y = sy(o.y); if (y < -100 || y > h + 100) continue;
      const x = sx(r.center(o.y) + o.x); c.save(); c.translate(x, y); c.scale(scale, scale);
      if (o.kind === 'oil') { c.fillStyle = '#192c39'; oval(c, 0, 0, 32, 22); oval(c, 23, -12, 16, 12); c.strokeStyle = '#b48ae7'; c.lineWidth = 3; c.beginPath(); c.ellipse(-3, -4, 21, 11, -.2, .5, 4.3); c.stroke(); c.strokeStyle = '#68c6cf'; c.beginPath(); c.ellipse(-3, -4, 13, 6, -.2, .5, 4.3); c.stroke(); }
      if (o.kind === 'ramp') { c.fillStyle = '#68463a'; path(c, [-43, 23, 43, 23, 43, -25, -43, -25]); c.fillStyle = '#e78742'; path(c, [-43, 23, 43, 23, 37, -35, -37, -35]); c.fillStyle = '#ffe8a9'; path(c, [-23, 8, 0, -16, 23, 8, 13, 10, 0, -3, -13, 10]); }
      if (o.kind === 'boost') { c.fillStyle = '#3b9f8c'; rounded(c, -28, -38, 56, 65, 9); c.fillStyle = '#dcffe3'; for (let k = 0; k < 3; k++) path(c, [-18, 15 - k * 18, 0, -1 - k * 18, 18, 15 - k * 18, 11, 18 - k * 18, 0, 8 - k * 18, -11, 18 - k * 18]); }
      if (o.kind === 'star') { c.fillStyle = '#91632755'; oval(c, 4, 10, 13, 6); c.fillStyle = '#ffdc60'; c.strokeStyle = '#b37b25'; c.lineWidth = 2; c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, radius = i % 2 ? 8 : 17; c.lineTo(Math.cos(a) * radius, Math.sin(a) * radius); } c.closePath(); c.fill(); c.stroke(); }
      if (o.kind === 'pawn' || o.kind === 'rook') c.drawImage(this.pieces[o.kind === 'pawn' ? 0 : 1], -32, -67, 64, 80);
      c.restore();
    }
    for (let k = Math.floor(bottom / 210); k < top / 210; k++) for (const side of [-1, 1]) {
      const y = k * 210 + (side === 1 ? 105 : 0), index = Math.abs(k * 3 + side) % 7;
      if(r.bridge(y))continue;
      const x = sx(r.center(y) + side * (HALF + 66)), screenY = sy(y);
      if (index < 4) c.drawImage(this.pieces[index], x - 42 * scale, screenY - 100 * scale, 84 * scale, 105 * scale);
      else if (index === 4) c.drawImage(this.castle, x - 56 * scale, screenY - 110 * scale, 112 * scale, 112 * scale);
      else {
        c.save(); c.translate(x, screenY); c.rotate(side * .24); c.fillStyle = '#3d493f28'; rounded(c, -22, -18, 52, 50, 6);
        c.fillStyle = index === 5 ? '#619ba2' : '#cc7657'; rounded(c, -26, -26, 46, 46, 5);
        c.fillStyle = '#fff0c2'; c.font = 'bold 25px Georgia'; c.textAlign = 'center'; c.fillText(index === 5 ? '♞' : '♜', -3, 7); c.restore();
      }
    }
    for(const hammer of r.hammers){const y=sy(hammer.y);if(y<0||y>h)continue;const phase=r.hammerPhase(hammer),x=sx(r.center(hammer.y)+hammer.side*85);if(phase>1.6&&phase<2.8){c.fillStyle=phase<2.5?'#f4a941aa':'#ed6255bb';c.fillRect(x-60*scale,y-56*scale,120*scale,112*scale);}c.drawImage(this.pieces[1],sx(r.center(hammer.y)+hammer.side*205)-40*scale,y-80*scale,80*scale,100*scale);c.strokeStyle='#d8ab55';c.lineWidth=8*scale;c.beginPath();c.moveTo(sx(r.center(hammer.y)+hammer.side*205),y);c.lineTo(x,y-(phase<2.5?45:0)*scale);c.stroke();c.fillStyle='#748b95';c.fillRect(x-35*scale,y-(phase<2.5?60:15)*scale,70*scale,30*scale);}
    for(const d of r.debris){c.save();c.translate(sx(d.x),sy(d.y)-d.z*scale);c.rotate(d.angle);c.scale(scale,scale);c.drawImage(this.pieces[d.kind==='pawn'?0:1],-24,-40,48,60);c.restore();}
    const drawCar = (x: number, y: number, angle: number, sprite: HTMLCanvasElement, portrait: HTMLImageElement | HTMLCanvasElement, air = 0, net = 0) => {
      const px = sx(r.center(y) + x), py = sy(y), size = scale * .7;
      c.fillStyle = '#202c3045'; oval(c, px + 5 + air * 12, py + 12 + air * 20, 27 * size, 38 * size);
      c.save(); c.translate(px, py - air * 20); c.rotate(angle); c.scale(size * (1 + air * .23), size * (1 + air * .23)); c.drawImage(sprite, -50, -67, 100, 140); c.restore();
      const loaded = portrait instanceof HTMLCanvasElement ? portrait.width === 128 : portrait.complete && portrait.naturalWidth > 0;
      if (loaded) { const ph = 43 * size, pw = portrait instanceof HTMLCanvasElement ? ph : Math.min(48 * size, ph * portrait.naturalWidth / portrait.naturalHeight); c.drawImage(portrait, px - pw / 2, py - 20 * size - air * 20, pw, ph); }
      if(net>0)drawWeb(c,px,py,net,scale);
    };
    if (this.ghost?.version === 1) {
      const g = this.ghost, t = r.time * 1000; let index = 0;
      while (index < g.t.length - 2 && g.t[index + 1] < t) index++;
      const f = Math.min(1, Math.max(0, (t - g.t[index]) / Math.max(1, g.t[index + 1] - g.t[index])));
      const gy = g.y[index] + (g.y[index + 1] - g.y[index]) * f, gx = (g.x[index] + (g.x[index + 1] - g.x[index]) * f) * HALF;
      if (Number.isFinite(gy) && t < g.time) { c.globalAlpha = .32; drawCar(gx, gy, 0, this.kart, this.heroPortrait); c.globalAlpha = 1; c.fillStyle = '#264852'; c.font = 'bold 12px sans-serif'; c.textAlign = 'center'; c.fillText('Ghost · ' + this.ghostName, sx(r.center(gy) + gx), sy(gy) - 48); }
    }
    for (let i = 0; i < r.rivals.length; i++) { const rival = r.rivals[i], y = sy(rival.y); if (y > 80 && y < h + 80) { c.save();c.globalAlpha=rival.falling?rival.falling/1.4:1; drawCar(rival.x, rival.y, (rival.target - rival.x) / 150 + rival.yaw + (rival.falling?1.4-rival.falling:0), this.others[i], this.portraits[i], 0, rival.net); c.restore(); if (i === 2) { c.fillStyle = '#234451'; c.font = 'bold 11px sans-serif'; c.textAlign = 'center'; c.fillText(LEAGUE[rival.index].name, sx(r.center(rival.y) + rival.x), y - 48 * scale); } } }
    if (r.v > 20 && (r.lv.motor || r.boost)) { c.fillStyle = r.lv.motor >= 3 ? '#7be5ff' : '#ffc95e'; const px = sx(r.center(r.y) + r.x); path(c, [px - 7, playerY + 26, px, playerY + 38 + 10 * Math.sin(r.time * 32), px + 7, playerY + 26]); }
    c.save();c.globalAlpha=r.falling?Math.max(0,r.falling/1.4):1;
    drawCar(r.x, r.y, r.angle+(r.falling?1.4-r.falling:0), this.kart, this.heroPortrait, Math.sin(r.air / 1.1 * Math.PI));c.restore();
    for (const shot of r.shots) if (shot.life > 0) {
      const tx = sx(r.center(shot.target?.y ?? shot.y) + (shot.target?.x ?? shot.x)), ty = sy(shot.target?.y ?? shot.y), px = sx(r.center(r.y) + r.x), py = playerY - 27;
      c.save(); c.globalAlpha = Math.min(1, shot.life * 5);
      if (r.hero === 'knight') { c.fillStyle = '#ffd279'; oval(c, sx(r.center(shot.y) + shot.x), sy(shot.y) + 8, 9, 17); c.fillStyle = '#385363'; oval(c, sx(r.center(shot.y) + shot.x), sy(shot.y), 8, 8); }
      else { c.strokeStyle = r.hero === 'inventor' ? '#ff554b' : '#88e7ff'; c.lineWidth = 7; c.beginPath(); c.moveTo(px, py); for (let i = 1; i <= 10; i++) c.lineTo(px + (tx - px) * i / 10 + (r.hero === 'mage' && i < 10 ? Math.sin(i * 9 + r.time * 40) * 16 : 0), py + (ty - py) * i / 10); c.stroke(); c.strokeStyle = '#fffde4'; c.lineWidth = 2; c.stroke(); }
      c.restore();
    }
    if (r.countdown > 0) { c.fillStyle = '#163e4bde'; rounded(c, w / 2 - 47, h * .38 - 48, 94, 96, 28); c.fillStyle = '#fff4d5'; c.font = 'bold 60px sans-serif'; c.textAlign = 'center'; c.fillText(String(Math.ceil(r.countdown)), w / 2, h * .38 + 21); }
  }
}
