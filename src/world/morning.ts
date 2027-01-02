// "Hero's morning" (26.11): daily puzzle → sticker gift, stars of the week, chests for 3 and 7 days.
// No penalties: a missed day says "Welcome back!", nothing is lost, only days of this week count.
import type { Challenge, WorldSave, HeroId } from "./types";
import { challenges } from "./catalog";
import { awardAction, heroIds } from "./growth";
import { earn } from "./fair";

export type Sticker = { id: string; name: string; img: string; group: string };
const heroLooks: [HeroId, string, string][] = [["knight", "officer", "Officer Cannon"], ["inventor", "laserhorse", "Laserhorse"], ["mage", "ladiator", "Ladiator"]];
export const stickers: Sticker[] = [
  { id: "r-peshik", name: "Pawnie", img: "/иконки/Peshka.png", group: "Opponents" },
  { id: "r-rock", name: "Sergeant Rook", img: "/иконки/Horse.png", group: "Opponents" },
  { id: "r-kon", name: "Captain Knight", img: "/иконки/Ladia.png", group: "Opponents" },
  { id: "r-ferz", name: "Queen Magister", img: "/иконки/Queen.png", group: "Opponents" },
  { id: "r-nexus", name: "King Nexus", img: "/иконки/King.png", group: "Opponents" },
  ...heroLooks.flatMap(([, f, n]) => [1, 2, 3, 4, 5].map((l) => ({
    id: `h-${f}-${l}`, name: l === 1 ? n : `${n}: look ${l}`,
    img: l === 1 ? `/world-art/${f}.png` : `/world-art/${f}-level-${l}.png`, group: "Hero looks" }))),
];
export type MorningSave = { days: string[]; stickers: string[]; chests: string[]; lastSeen?: string; used?: string[] };

export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
function weekStart(d = new Date()) { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }
export const weekId = (d = new Date()) => dayKey(weekStart(d));
export function weekDays(d = new Date()) { const s = weekStart(d); return [0, 1, 2, 3, 4, 5, 6].map((i) => { const x = new Date(s); x.setDate(s.getDate() + i); return dayKey(x); }); }
const hash = (s: string) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };

export function morning(s: WorldSave): MorningSave { return ((s as any).morning ||= { days: [], stickers: [], chests: [] }); }

// daily puzzle (27.11, owner: "they repeat, unclear when it is over"):
// a NEW one every day from easy puzzles not yet used as daily ones; the board is mirrored
// so it differs from the fortress puzzle. One per day, the same all day.
const mSq = (q: string) => String.fromCharCode(201 - q.charCodeAt(0)) + q[1];
const mText = (t?: string) => t?.replace(/\b([a-h])([1-8])\b/g, (_, f, r) => mSq(f + r));
function mirror(c: Challenge): Challenge {
  const [board, turn, , ep, ...rest] = c.fen.split(" ");
  const fen = [board.split("/").map((r) => r.split("").reverse().join("")).join("/"), turn, "-", ep && ep !== "-" ? mSq(ep) : "-", ...rest].join(" ");
  const solutions = c.solutions.map((m) => mSq(m.slice(0, 2)) + mSq(m.slice(2, 4)) + m.slice(4));
  return { ...c, fen, solutions, prompt: mText(c.prompt)!, explanation: mText(c.explanation)!, title: c.title } as Challenge;
}
export function dailyChallenge(s: WorldSave, d = new Date()): Challenge {
  const m = morning(s), used = new Set(m.used || []);
  const easy = challenges.filter((c) => (c.difficulty || 1) <= 2);
  let pool = easy.filter((c) => !used.has(c.id));
  if (!pool.length) pool = easy.length ? easy : challenges;
  const base = pool[hash(dayKey(d)) % pool.length];
  return { ...mirror(base), id: "daily-" + dayKey(d) + "-" + base.id } as Challenge;
}
export const dailyBaseId = (c: { id: string }) => c.id.replace(/^daily-\d{4}-\d{2}-\d{2}-/, "");

export function status(s: WorldSave, d = new Date()) {
  const m = morning(s), today = dayKey(d), week = weekDays(d);
  const done = week.map((k) => m.days.includes(k));
  const count = done.filter(Boolean).length;
  const gap = m.lastSeen ? Math.round((new Date(today).getTime() - new Date(m.lastSeen).getTime()) / 864e5) : 0;
  const next = stickers.find((x) => !m.stickers.includes(x.id)) || null;
  return { today, week, done, count, doneToday: m.days.includes(today), welcomeBack: gap >= 2, next,
    chest3: m.chests.includes(weekId(d) + ":3"), chest7: m.chests.includes(weekId(d) + ":7"), collected: m.stickers.length };
}

export function seen(s: WorldSave, d = new Date()) { morning(s).lastSeen = dayKey(d); }

// daily puzzle solved: sticker + a point for every hero; a chest on the 3rd and 7th day of the week
export function claim(s: WorldSave, d = new Date(), baseId?: string) {
  const m = morning(s), today = dayKey(d);
  if (m.days.includes(today)) return null;
  m.days.push(today);
  if (baseId) (m.used ||= []).push(baseId);
  const st = stickers.filter((x) => !m.stickers.includes(x.id));
  const sticker = st.length ? st[hash(today + "s") % Math.min(3, st.length)] : null;
  if (sticker) m.stickers.push(sticker.id);
  for (const h of heroIds) awardAction(s, "puzzles", 1, h);
  earn(s, 15, 3);
  const n = weekDays(d).filter((k) => m.days.includes(k)).length;
  let chest: 0 | 3 | 7 = 0;
  for (const t of [3, 7] as const) if (n >= t && !m.chests.includes(weekId(d) + ":" + t)) { m.chests.push(weekId(d) + ":" + t); chest = t; for (const h of heroIds) awardAction(s, "puzzles", t === 7 ? 5 : 2, h); earn(s, t === 7 ? 60 : 25, 2); }
  m.lastSeen = today;
  return { sticker, chest, week: n };
}
