// Pack 3 (owner 13.12): the bridge from site pages into the game.
// /play/?p=<puzzle id>&hero=<inventor|mage|knight> — read once at start, then removed from the address.
import { challenges } from "./catalog";
import prepared from "./challenges/prepared.json";
import { firstMateExercise, firstStepsExercise, FIRST_STEPS_COUNT } from "./challenges/catalog";
import type { Challenge, HeroId } from "./types";

export const BRIDGE: { p: string; hero: HeroId | "" } = (() => {
  try {
    const q = new URLSearchParams(location.search);
    const p = (q.get("p") || "").replace(/[^a-z0-9-]/gi, "").slice(0, 40);
    const h = q.get("hero") || "";
    return { p, hero: (["inventor", "mage", "knight"].includes(h) ? h : "") as HeroId | "" };
  } catch { return { p: "", hero: "" }; }
})();

/** The puzzle a site page linked to, or null (unknown id → the game starts First steps). */
export function bridgePuzzle(id: string): Challenge | null {
  if (!id) return null;
  const c = challenges.find((x) => x.id === id);
  if (c) return c;
  // appgameux 20.12: the articles link the first mate and the first steps by their own ids
  if (id === "first-mate-1") return firstMateExercise() as unknown as Challenge;
  for (let i = 0; i < FIRST_STEPS_COUNT; i++) { const f = firstStepsExercise(i); if (f.id === id) return f as unknown as Challenge; }
  const e = (prepared as any[]).find((x) => x.id === id && x.fen && x.solutions?.length && !x.choices?.length);
  if (!e) return null;
  return { id: e.id, skill: e.skill, title: e.prompt, prompt: e.prompt, fen: e.fen, solutions: e.solutions, explanation: e.explanation || "", chapter: e.chapter || 1, difficulty: e.difficulty } as Challenge;
}

/** Forget the parameters so a reload or a later visit is an ordinary start. */
export function clearBridge() {
  try { if (location.search) history.replaceState(history.state, "", location.pathname + location.hash); } catch { /* ignore */ }
}
