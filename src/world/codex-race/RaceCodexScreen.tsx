import { bodyStyle } from './body';
import { loadCourse } from './course';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { WorldSave } from '../types';
import { garage, tier, CAR, PAINTS, GUN, LEAGUE, canRace, startRace, winLeague, trackId, type Driver } from '../garage';
import { actorImage } from '../weapons';
import { character } from '../growth';
import { heroConfig } from '../heroConfig';
import { FINISH, Race } from './engine';
import { Renderer } from './draw';
import { Renderer3D } from './draw3d';
import { emit } from '../events';
import { records, recordRun } from './records';
import { RaceInput, type Action } from './input';
import { Ico } from '../Ico';
import './race.css';

type Props = { save: WorldSave; commit: (f: (s: WorldSave) => any) => any; who: Driver; onExit: (again: boolean) => void };
type Result = { place: number; time: number; stars: number; knocked: number; hits: number; jumps: number; spins: number; pushedOff: number; record: boolean; opened: number };
const seconds = (t: number) => t.toFixed(1) + ' s';
export function RaceCodexScreen({ save, commit, who, onExit }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null), engine = useRef<Race | null>(null), inputs = useRef(new RaceInput());
  const canvas3d = useRef<HTMLCanvasElement>(null);
  const saved = useRef(false), restart = useRef(false);
  const [end, setEnd] = useState<Result | null>(null), [paused, setPaused] = useState(false);
  useEffect(() => { if (end) emit('race_finished', { who, place: end.place, stars: end.stars, time: Math.round(end.time), record: !!end.record, knocked: end.knocked }); }, [end]);
  const pauseRef = useRef(false);
  const [hud, setHud] = useState({ place: 4, time: 0, stars: 0, progress: 0, cooldown: 0, message: 'Hold “Go” to start!', countdown: 3, speed: 0, pedal: 0 });
  const g = garage(save), hero = save.player.selectedCharacter || 'inventor', gun = Math.ceil(g.lv.gun / 2);
  const league = Math.max(1, Math.min(5, g.lvl));
  const gunName = gun ? heroConfig[hero].upgrades[gun === 4 ? 4 : gun - 1] : '';
  const resetInput = () => { inputs.current.clear(); };
  useEffect(() => {
    const cv = canvas.current!, ctx = cv.getContext('2d')!;
    const r = new Race(hero, tier(g.lv), league, trackId(), loadCourse(save)); r.bodyStyle=bodyStyle(save); engine.current = r;
    const best = records(save), other = who === 'me' ? 'dad' : 'me', ghostWho = best[other] ? other : who;
    const paint = PAINTS[g.paint < 0 ? CAR[hero].paint : g.paint], actor = actorImage(hero, character(save).equippedParts.length), ghostName = ghostWho === 'dad' ? 'Grown-up' : 'Me';
    let renderer!: Renderer | Renderer3D;
    const fallback = () => { if (renderer instanceof Renderer3D) renderer.dispose(); renderer = new Renderer(ctx, r, paint, actor, best[ghostWho], ghostName); canvas3d.current!.style.display = 'none'; };
    try { renderer = new Renderer3D(canvas3d.current!, cv, r, paint, actor, best[ghostWho], ghostName); } catch { fallback(); }
    const contextLost = (e: Event) => { e.preventDefault(); fallback(); };
    const glCanvas = canvas3d.current!; glCanvas.addEventListener('webglcontextlost', contextLost);
    let width = 0, height = 0, raf = 0, previous = performance.now(), hudClock = 0;
    const resize = () => { const box = cv.getBoundingClientRect(); width = box.width; height = box.height; const dpr = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(width * dpr); cv.height = Math.round(height * dpr); glCanvas.width = cv.width; glCanvas.height = cv.height; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const observer = new ResizeObserver(resize); observer.observe(cv); resize();
    const blur = () => { resetInput(); pauseRef.current = true; setPaused(true); };
    const visibility = () => { if (document.hidden) blur(); };
    const keydown = (e: KeyboardEvent) => {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space', 'KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(e.code)) e.preventDefault();
      if (!pauseRef.current) inputs.current.key(e.code, true);
      if (e.key === ' ' && !pauseRef.current) r.fire();
      if (e.key === 'Escape') blur();
    };
    const keyup = (e: KeyboardEvent) => { inputs.current.key(e.code, false); };
    window.addEventListener('keydown', keydown); window.addEventListener('keyup', keyup); window.addEventListener('blur', blur); document.addEventListener('visibilitychange', visibility);
    // Read-only development telemetry: QA drives the same pointer/keyboard inputs as a child.
    const debug = { renderer, race: r, frameMs: 0, frames: 0, renderMs: 0, playerY: 0, graphics: renderer instanceof Renderer3D ? '3D' : '2D' };
    if (import.meta.env.DEV) (window as any).__codexRace = debug;
    const frame = (now: number) => {
      const elapsed = Math.min(.1, Math.max(0, (now - previous) / 1000)); previous = now;
      if (!pauseRef.current) {
        // Smooth motion: split the real frame time into equal sub-steps (<= 1/120 s) instead of a fixed
        // 1/120 grid without interpolation — that grid gave 1-2-3 steps per frame and a jerky track.
        const steps = Math.ceil(elapsed * 120 - 1e-6);
        for (let i = 0; i < steps; i++) r.step(elapsed / steps, inputs.current.steer, inputs.current.pedal);
      }
      const before = performance.now(); renderer.draw(width, height, elapsed);
      debug.frames++; debug.frameMs += (elapsed * 1000 - debug.frameMs) / Math.min(debug.frames, 120); debug.renderMs += (performance.now() - before - debug.renderMs) / Math.min(debug.frames, 120); debug.playerY = renderer instanceof Renderer3D ? renderer.playerY : height - 235; debug.graphics = renderer instanceof Renderer3D ? '3D' : '2D';
      hudClock += elapsed;
      if (hudClock >= .1) { hudClock = 0; setHud({ place: r.place, time: r.time, stars: r.stars, progress: Math.min(1, r.y / FINISH), cooldown: r.cooldown, message: r.spin > 0 ? 'Oil! Spinning!' : r.messageTime > 0 ? r.message : '', countdown: r.countdown, speed: r.v, pedal: inputs.current.pedal }); }
      if (r.done && !saved.current) {
        saved.current = true; resetInput();
        let record = false, opened = 0;
        commit(s => { record = recordRun(s, who, r.run); if (r.place === 1) opened = winLeague(s, league); });
        setEnd({ place: r.place, time: r.time, stars: r.stars, knocked: r.knocked, hits: r.hits, jumps: r.jumps, spins: r.spins, pushedOff: r.pushedOff, record, opened });
      }
      if (!r.done) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); observer.disconnect(); glCanvas.removeEventListener('webglcontextlost', contextLost); if (renderer instanceof Renderer3D) renderer.dispose(); resetInput(); window.removeEventListener('keydown', keydown); window.removeEventListener('keyup', keyup); window.removeEventListener('blur', blur); document.removeEventListener('visibilitychange', visibility); if (import.meta.env.DEV) delete (window as any).__codexRace; };
  }, []);
  const resume = () => { pauseRef.current = false; setPaused(false); };
  const press = (e: React.PointerEvent<HTMLElement>, action: Action) => { if (paused || end) return; e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId); inputs.current.press(e.pointerId, action); };
  const release = (e: React.PointerEvent<HTMLElement>) => { inputs.current.release(e.pointerId); };
  const hold = (action: Action) => ({ onPointerDown: (e: React.PointerEvent<HTMLButtonElement>) => press(e, action), onPointerUp: release, onPointerCancel: release, onLostPointerCapture: release });
  return createPortal(<section className="cr-screen" aria-label="Hero race">
    <canvas ref={canvas3d} className="cr-3d" aria-hidden="true" />
    <canvas ref={canvas} aria-label="Chess race track" onPointerDown={e => press(e, e.nativeEvent.offsetX < e.currentTarget.clientWidth / 2 ? 'left' : 'right')} onPointerMove={e => inputs.current.moveSteer(e.pointerId, e.nativeEvent.offsetX < e.currentTarget.clientWidth / 2 ? 'left' : 'right')} onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release} />
    <header className="cr-hud"><div className="cr-eyebrow">HERO RACE <span>TRACK OF THE WEEK</span></div><div className="cr-stats"><strong>{hud.place}<small> / 4</small></strong><span>{seconds(hud.time)}</span><span><Ico n="star"/> {hud.stars}</span><button aria-label="Pause" onClick={() => { resetInput(); pauseRef.current = true; setPaused(true); }}>Ⅱ</button></div><div className="cr-progress"><i style={{ width: `${hud.progress * 100}%` }} /></div><p>{LEAGUE[league - 1].name} <span>· level {league}</span></p></header>
    {!end && !paused && <><div className="cr-callout" role="status">{hud.message}</div><div className="cr-controls" data-no-analytics=""><p>{hud.countdown > 0 ? 'Hold “Go” · arrows steer' : hud.speed < -5 ? 'Reverse' : hud.pedal < 0 && hud.speed > 5 ? 'Braking' : '↑ / W — go · ↓ / S — brake and reverse'}</p><div className="cr-drive-layout"><div className="cr-steering"><button aria-label="Steer left" {...hold('left')}>◀</button><button aria-label="Steer right" {...hold('right')}>▶</button></div>{gun > 0 ? <button className="cr-fire" aria-label="Fire" disabled={hud.cooldown > 0 || hud.countdown > 0} onPointerDown={e => { e.preventDefault(); engine.current?.fire(); }} onClick={e => { if (e.detail === 0) engine.current?.fire(); }}><b><Ico n="gun" size={30}/></b><small>{hud.cooldown > 0 ? `${Math.ceil(hud.cooldown)} s` : 'FIRE'}</small></button> : <span className="cr-drive-mark"><Ico n="flag" size={34}/></span>}<div className="cr-pedals"><button className="cr-forward" aria-label="Go" aria-pressed={hud.pedal > 0} {...hold('forward')}><b>↑</b><small>Go</small></button><button className="cr-reverse" aria-label="Brake and reverse" aria-pressed={hud.pedal < 0} {...hold('reverse')}><b>↓</b><small>Back</small></button></div></div><small className="cr-weapon-name">{gunName || 'Dodge the pieces · collect stars'}</small></div></>}
    {paused && !end && <div className="cr-overlay"><div className="cr-card"><span className="cr-eyebrow">TAKE A BREATHER</span><h2>Paused</h2><button className="cr-primary" onClick={resume}>Keep driving</button><button className="cr-secondary" onClick={() => onExit(false)}>To the garage</button></div></div>}
    {end && <div className="cr-overlay"><div className="cr-card cr-result"><span className="cr-eyebrow">FINISH · {who === 'dad' ? 'GROWN-UP' : 'ME'}</span><div className="cr-medal">{end.place === 1 ? <Ico n="cup" size={64} /> : <Ico n="flag" size={56} />}</div><h2>{['1st','2nd','3rd','4th'][end.place - 1] || end.place + 'th'} place!</h2><p className="cr-time">{seconds(end.time)}</p>{end.record && <p className="cr-record"><Ico n="cup" /> New record!</p>}<div className="cr-results"><span><b><Ico n="star" /> {end.stars}</b>Stars</span><span><b>{end.knocked}</b>Knocked</span><span><b>{end.hits}</b>Hits</span></div><p className="cr-detail">Jumps: {end.jumps} · Oil: {end.spins} · Pushed off: {end.pushedOff}</p>{end.opened > 0 && <p className="cr-record"><Ico n="unlock" /> Unlocked: {LEAGUE[end.opened - 1].name}</p>}<p className="cr-tip">Solve chess puzzles to earn parts for your car.</p>{canRace(save) ? <button className="cr-primary" onClick={() => { if (restart.current) return; restart.current = true; let ok = false; commit(s => { ok = startRace(s); }); if (ok) onExit(true); else restart.current = false; }}>Race again · <Ico n="fuel"/> 1</button> : <p className="cr-tip">Solve a chess puzzle to get more fuel <Ico n="fuel"/></p>}<button className="cr-secondary" onClick={() => onExit(false)}>To the garage</button></div></div>}
  </section>, document.body);
}
