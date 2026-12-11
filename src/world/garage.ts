// Hero garage and race (28.11). Chess → parts 🔧 and fuel ⛽ → tuning and races.
import type { WorldSave } from "./types";
import { fair } from "./fair";

export type Part = "motor" | "wheels" | "armor" | "ram" | "gun";
export type Driver = "me" | "dad";
export type Ghost = { t: number[]; x: number[]; time: number };
export type GarageSave = {
  parts: number; fuel: number; races: number; freeDay?: string; paint: number;
  seen: { p: number; g: number; w: number; f: number };
  v?: number; day?: { d: string; parts: number; fuel: number }; pend?: { parts: number; fuel: number };
  lv: Record<Part, number>;
  league: number; lvl: number; shots?: number; // unlocked opponent level, selected level
  best: Record<string, Partial<Record<Driver, Ghost>>>; // for the track of the week
};

export const MAX = 8;
// 02.12 game designer: 8 steps, 400 parts per part, 2000 for all (~40–50 days at 10 puzzles and 2 games a day).
export const PRICE = [10, 15, 25, 35, 50, 65, 90, 110];
/** Daily cap: parts and fuel above it are not lost, they arrive the next day. */
export const DAY_CAP = { parts: 70, fuel: 16 };
/** Steps 0..8 → car power 0..4 (for the race and the drawing). */
export const tier = (lv: Record<Part, number>) =>
  Object.fromEntries(Object.entries(lv).map(([k, v]) => [k, Math.ceil(v / 2)])) as Record<Part, number>;
export const RATE = { puzzle: [3, 1], game: [5, 2], win: [5, 0] } as const; // [parts, fuel]

export const PARTS: { id: Part; icon: string; name: string; what: string[] }[] = [
  { id: "motor", icon: "🔥", name: "Engine", what: ["normal", "faster", "even faster", "rocket", "jet"] },
  { id: "wheels", icon: "🛞", name: "Wheels", what: ["simple", "sharper turns", "big", "racing", "monster wheels"] },
  { id: "armor", icon: "🛡️", name: "Armour", what: ["a hit slows you a lot", "slows you less", "even less", "hardly slows you", "like a tank"] },
  { id: "gun", icon: "🎯", name: "Weapon", what: [] },
  { id: "ram", icon: "⚒️", name: "Ram", what: ["pawns slow you down", "knocks pawns away", "knocks them away at speed", "smashes towers", "smashes everything"] },
];
export const PAINTS = ["#e8452c", "#2f7de1", "#27b35f", "#f2b705", "#9b4de0", "#1d1d1d", "#ff7ab8"];

export const CAR: Record<string, { name: string; glyph: string; paint: number }> = {
  inventor: { name: "Lightning kart", glyph: "♞", paint: 3 },
  mage: { name: "Ram kart", glyph: "♜", paint: 1 },
  knight: { name: "Cannon car", glyph: "♝", paint: 0 },
};

export function garage(s: WorldSave): GarageSave {
  // Start from current counters: past progress is not converted into parts; everyone gets a gift of 40.
  if (!(s as any).garage) {
    const done = (s.games || []).filter((x) => x.reason !== "in-progress");
    const seen = { p: s.achievements?.puzzlesSolved || 0, g: done.length,
      w: done.filter((x) => x.result === "win").length, f: 0 };
    (s as any).garage = {
      parts: 40, fuel: 0, races: 0, paint: -1, seen, v: 2,
      lv: { motor: 0, wheels: 0, armor: 0, ram: 0, gun: 0 }, best: {}, league: 1, lvl: 1,
    };
    seen.f = fair(s).total;
  }
  const g = (s as any).garage as GarageSave;
  g.lv.gun ??= 0; g.league ??= 1; g.lvl ??= 1;
  if (g.v !== 2) { for (const k of Object.keys(g.lv) as Part[]) g.lv[k] = Math.min(MAX, g.lv[k] * 2); g.v = 2; } // old scale 0..4 → 0..8
  return g;
}

/** Hero weapon on the car: names come from hero upgrades (heroConfig). 0 — not yet. */
export const GUN: Record<string, { icon: string; what: string[]; fx: "laser" | "bolt" | "ball" }> = {
  inventor: { icon: "🔴", fx: "laser", what: ["not yet", "Laser gaze", "Focusing lenses · faster", "Energy core · + net", "Double beam · two rivals"] },
  mage: { icon: "⚡", fx: "bolt", what: ["not yet", "Sceptre", "Lightning crystal · faster", "Conductors · + net", "Chain lightning · two rivals"] },
  knight: { icon: "💣", fx: "ball", what: ["not yet", "Basic cannon", "Optical sight · faster", "Boosted charge · + net", "Super shot · two rivals"] },
};
/** How many chess wins a weapon level needs (together with parts 🔧). */
export const GUN_WINS = [1, 2, 4, 7, 11, 16, 22, 28];
export const winsOf = (s: WorldSave) => (s.games || []).filter((x) => x.reason !== "in-progress" && x.result === "win").length;

/** Race levels: the lead rival is the same opponent you play chess with. */
export const LEAGUE: { name: string; im: string; k: number; oil: number; paint: string }[] = [
  { name: "Pawnie", im: "pawn", k: 0.8, oil: 0, paint: "#3c4048" },
  { name: "Sergeant Rook", im: "rook", k: 0.95, oil: 0, paint: "#2e7d32" },
  { name: "Captain Knight", im: "knight", k: 1.08, oil: 0, paint: "#c0392b" },
  { name: "Queen Magister", im: "king", k: 1.2, oil: 7, paint: "#d81b60" },
  { name: "King Nexus", im: "king", k: 1.32, oil: 5, paint: "#6c3fc4" },
];
/** First place on the unlocked level unlocks the next one. Returns the new level or 0. */
export function winLeague(s: WorldSave, lvl: number) {
  const g = garage(s);
  if (lvl === g.league && g.league < LEAGUE.length) { g.league += 1; g.lvl = g.league; return g.league; }
  return 0;
}

const today = () => new Date().toISOString().slice(0, 10);
export function trackId(d = new Date()) {
  const t = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  return "w" + Math.floor((t / 864e5 + 3) / 7); // week starts on Monday
}

/** Awards parts and fuel for all chess done since last time. */
export function sync(s: WorldSave) {
  const g = garage(s);
  const p = s.achievements?.puzzlesSolved || 0;
  const done = (s.games || []).filter((x) => x.reason !== "in-progress");
  const games = done.length, wins = done.filter((x) => x.result === "win").length;
  const f = fair(s).total;
  const dp = Math.max(0, p - g.seen.p), dg = Math.max(0, games - g.seen.g), dw = Math.max(0, wins - g.seen.w), df = Math.max(0, Math.floor((f - g.seen.f) / 10));
  const parts = dp * RATE.puzzle[0] + dg * RATE.game[0] + dw * RATE.win[0] + df;
  const fuel = dp * RATE.puzzle[1] + dg * RATE.game[1];
  g.seen = { p, g: games, w: wins, f: g.seen.f + df * 10 };
  const pend = (g.pend ||= { parts: 0, fuel: 0 });
  pend.parts += parts; pend.fuel += fuel;
  if (!g.day || g.day.d !== today()) g.day = { d: today(), parts: 0, fuel: 0 };
  const gp = Math.min(pend.parts, Math.max(0, DAY_CAP.parts - g.day.parts));
  const gf = Math.min(pend.fuel, Math.max(0, DAY_CAP.fuel - g.day.fuel));
  pend.parts -= gp; pend.fuel -= gf; g.day.parts += gp; g.day.fuel += gf;
  g.parts += gp; g.fuel += gf;
  return { parts: gp, fuel: gf, puzzles: dp, games: dg, later: pend.parts };
}

export const freeToday = (s: WorldSave) => garage(s).freeDay !== today();
export const canRace = (s: WorldSave) => freeToday(s) || garage(s).fuel > 0;
export function startRace(s: WorldSave) {
  const g = garage(s);
  if (freeToday(s)) g.freeDay = today(); else if (g.fuel > 0) g.fuel -= 1; else return false;
  g.races += 1; return true;
}
export function upgrade(s: WorldSave, id: Part) {
  const g = garage(s), l = g.lv[id];
  if (l >= MAX || g.parts < PRICE[l]) return false;
  if (id === "gun" && winsOf(s) < GUN_WINS[l]) return false;
  g.parts -= PRICE[l]; g.lv[id] = l + 1; return true;
}
export const affordable = (s: WorldSave) => { const g = garage(s); return PARTS.some((p) => g.lv[p.id] < MAX && g.parts >= PRICE[g.lv[p.id]] && (p.id !== "gun" || winsOf(s) >= GUN_WINS[g.lv.gun])); };
export function saveRun(s: WorldSave, who: Driver, run: Ghost) {
  const g = garage(s), k = trackId(), b = (g.best[k] ||= {});
  const old = b[who]; const record = !old || run.time < old.time;
  if (record) b[who] = run;
  for (const key of Object.keys(g.best)) if (key !== k) delete g.best[key]; // keep only the track of the week
  return record;
}

// Track of the week: the same for child and parent, new every Monday.
export type Obj = { d: number; lane: number; kind: "pawn" | "rook" | "boost"; hit?: boolean; vx?: number; vy?: number; rot?: number };
export const LANES = 5, LENGTH = 9000;
export function track(id = trackId()): Obj[] {
  let seed = 0; for (const c of id) seed = (seed * 31 + c.charCodeAt(0)) >>> 0;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
  const out: Obj[] = [];
  for (let d = 600; d < LENGTH - 300; d += 160 + rnd() * 170) {
    const r = rnd(), lane = Math.floor(rnd() * LANES);
    const kind = r < 0.45 ? "pawn" : r < 0.8 ? "rook" : "boost";
    out.push({ d, lane, kind });
    if (r < 0.15) out.push({ d: d + 20, lane: (lane + 2) % LANES, kind: "pawn" });
  }
  return out;
}
