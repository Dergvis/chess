// Fair, Kingdom and Companion (26.11). One currency — coins: from the daily puzzle and mini-games,
// spent on kingdom buildings (no level cap). The companion grows from any activity and is never sad.
import type { WorldSave } from "./types";
import { awardAction } from "./growth";
import { challenges } from "./catalog";
import type { Challenge } from "./types";

export type FairSave = { holiday?: number; coins: number; total: number; best: Record<string, number>; plays: number; buildings: Record<string, number>; pet: number };
export function fair(s: WorldSave): FairSave {
  const f = ((s as any).fair ||= { coins: 0, total: 0, best: {}, plays: 0, buildings: {}, pet: 0 });
  return f;
}
export function earn(s: WorldSave, coins: number, pet = 1) { const f = fair(s); f.coins += coins; f.total += coins; f.pet += pet; }

export type Piece = "N" | "Q" | "R" | "B" | "K";
export const games: { id: string; piece: Piece; name: string; hint: string; hero: string; stars: number }[] = [
  { id: "knight", piece: "N", name: "Hopping Knight", hint: "The knight moves in an L shape. Collect all the stars!", hero: "mage", stars: 5 },
  { id: "queen", piece: "Q", name: "Stargazer Queen", hint: "The queen moves any distance in a straight line. Collect the stars in few moves!", hero: "inventor", stars: 6 },
  { id: "rook", piece: "R", name: "Battering Rook", hint: "The rook moves straight: up, down or sideways.", hero: "knight", stars: 5 },
  { id: "bishop", piece: "B", name: "Diagonal Bishop", hint: "The bishop moves diagonally. Stars are only on its colour!", hero: "inventor", stars: 5 },
  { id: "king", piece: "K", name: "Wandering King", hint: "The king moves one square in any direction.", hero: "knight", stars: 5 },
];
// each hero has a strength: their game gives ×2 coins when that hero is selected
export const heroGame: Record<string, string> = { inventor: "Stargazer Queen and Diagonal Bishop", mage: "Hopping Knight", knight: "Battering Rook and Wandering King" };

export function moves(p: Piece, x: number, y: number): [number, number][] {
  const out: [number, number][] = [], ins = (a: number, b: number) => a >= 0 && a < 8 && b >= 0 && b < 8;
  if (p === "N") for (const [a, b] of [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]]) { if (ins(x + a, y + b)) out.push([x + a, y + b]); }
  if (p === "K") for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if ((a || b) && ins(x + a, y + b)) out.push([x + a, y + b]);
  const dirs = p === "R" ? [[1, 0], [-1, 0], [0, 1], [0, -1]] : p === "B" ? [[1, 1], [1, -1], [-1, 1], [-1, -1]] : p === "Q" ? [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]] : [];
  for (const [a, b] of dirs) for (let k = 1; k < 8 && ins(x + a * k, y + b * k); k++) out.push([x + a * k, y + b * k]);
  return out;
}
export function layout(p: Piece, n: number, seed = Date.now()) {
  let r = seed % 2147483647 || 1; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  const start: [number, number] = p === "B" ? [2, 7] : [Math.floor(rnd() * 8), 7];
  const stars: [number, number][] = [];
  while (stars.length < n) {
    const x = Math.floor(rnd() * 8), y = Math.floor(rnd() * 7);
    if (p === "B" && (x + y) % 2 !== (start[0] + start[1]) % 2) continue;
    if (!stars.some(([a, b]) => a === x && b === y) && !(x === start[0] && y === start[1])) stars.push([x, y]);
  }
  return { start, stars };
}

export function finishGame(s: WorldSave, id: string, movesUsed: number, stars: number) {
  const f = fair(s), g = games.find((x) => x.id === id)!;
  const score = Math.max(1, stars * 3 - Math.max(0, movesUsed - stars * 2));
  const sel = s.player.selectedCharacter || "inventor";
  const bonus = g.hero === sel ? 2 : 1;
  const coins = (5 + Math.min(10, score)) * bonus;
  const record = !f.best[id] || movesUsed < f.best[id];
  if (record) f.best[id] = movesUsed;
  f.plays += 1; earn(s, coins, 2);
  awardAction(s, "puzzles", 1, sel); // a mini-game also grows the hero
  return { coins, record, bonus: bonus > 1 };
}

export const buildings = [
  { id: "forge", name: "Forge", icon: "⚒️", what: "forges new weapon looks", people: "smith" },
  { id: "stable", name: "Stable", icon: "🐎", what: "home of Laserhorse", people: "groom" },
  { id: "tower", name: "Mage tower", icon: "🔮", what: "the stargazer watches the stars", people: "stargazer" },
  { id: "mill", name: "Mill", icon: "🌾", what: "bread for the townsfolk", people: "miller" },
  { id: "market", name: "Market", icon: "🎪", what: "cheerful traders and music", people: "trader" },
  { id: "garden", name: "Garden", icon: "🌳", what: "home for your companion", people: "gardener" },
  { id: "light", name: "Lighthouse", icon: "🗼", what: "shines for ships at night", people: "keeper" },
  { id: "tree", name: "Winter tree", icon: "🎄", what: "reward of the Winter Fortress", people: "Snowman" },
  { id: "school", name: "Chess school", icon: "🏫", what: "pupils play with you", people: "pupil" },
];
export const cost = (lvl: number) => 20 + lvl * 15;
export function build(s: WorldSave, id: string) {
  const f = fair(s), lvl = f.buildings[id] || 0, c = cost(lvl);
  if (f.coins < c) return false;
  f.coins -= c; f.buildings[id] = lvl + 1; f.pet += 1;
  return true;
}
export const people = (s: WorldSave) => Object.values(fair(s).buildings).reduce((a, b) => a + b, 0) * 3;
export const kingdomLevel = (s: WorldSave) => 1 + Math.floor(Object.values(fair(s).buildings).reduce((a, b) => a + b, 0) / 3);

export const petStages = [
  { at: 0, icon: "pet-0", name: "Dragon egg", say: "Knock, knock! Solve a puzzle and I will hatch." },
  { at: 3, icon: "pet-1", name: "Little Sparky", say: "Hi! I am so happy you came!" },
  { at: 12, icon: "pet-2", name: "Nimble Sparky", say: "Look, I learned to jump like a knight!" },
  { at: 30, icon: "pet-3", name: "Flying Sparky", say: "Let's fly and build the kingdom!" },
  { at: 60, icon: "pet-4", name: "Great Dragon Spark", say: "Together we are unbeatable!" },
];
export function pet(s: WorldSave) {
  const xp = fair(s).pet; let i = 0; petStages.forEach((p, k) => { if (xp >= p.at) i = k; });
  const nx = petStages[i + 1];
  return { ...petStages[i], xp, next: nx ? nx.at - xp : 0, nextName: nx?.name };
}

// Winter Fortress: 5 puzzles at any pace, no timers; each lights a lantern, at the end a tree appears in the kingdom
export function holidayPuzzle(s: WorldSave): Challenge | null {
  const i = fair(s).holiday || 0; if (i >= 5) return null;
  const pool = challenges.filter((c) => (c.difficulty || 1) >= 2 && (c.difficulty || 1) <= 3);
  const c = pool[(i * 7 + 3) % pool.length];
  return { ...c, id: "holiday-" + i, title: `Lantern ${i + 1} of 5: ${c.title}` } as Challenge;
}
export function holidayWin(s: WorldSave) {
  const f = fair(s); f.holiday = Math.min(5, (f.holiday || 0) + 1); earn(s, 20, 2);
  awardAction(s, "puzzles", 1, s.player.selectedCharacter || "inventor");
  if (f.holiday === 5) f.buildings.tree = Math.max(1, f.buildings.tree || 0);
  return f.holiday;
}
