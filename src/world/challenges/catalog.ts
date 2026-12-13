import advanced from './advanced.json';
import {contentMetadata} from './adaptive';
import {decorateExercise} from './presentation';
import prepared from "./prepared.json";
import { Chess } from "chess.js";
import { territories, skills } from "../catalog";
import type { Exercise, LearningState } from "./types";
import type { GameRecord } from "../types";
import { isGameReview } from "../gameRecord";
export const exercisePool: Exercise[] = [...(prepared as Exercise[]),...(advanced as Exercise[])].map(decorateExercise).map(contentMetadata);
export const topics = new Map(
  territories
    .filter((t) => t.id !== "arena")
    .map((t) => [t.id, { id: t.id, name: t.short, description: t.lesson }])
);
export function registerTopic(
  topic: { id: string; name: string; description: string },
  content: Exercise[]
) {
  if (topics.has(topic.id)) throw Error("Topic already registered");
  if (content.some((c) => c.skill !== topic.id)) throw Error("Topic mismatch");
  const ids = new Set(exercisePool.map((c) => c.id));
  for (const c of content) {
    if (ids.has(c.id)) throw Error("Duplicate exercise");
    new Chess(c.fen);
    ids.add(c.id);
  }
  topics.set(topic.id, topic);
  skills.push(topic.id);
  exercisePool.push(...content.map(decorateExercise));
  territories.push({
    id: topic.id,
    name: topic.name,
    short: topic.name,
    lesson: topic.description,
    x: 500,
    y: 400,
    color: "#a6b77d",
  });
}
export function personalExercise(game: GameRecord): Exercise | null {
  const r = game.analysis?.review;
  if (!r || !isGameReview(game, r)) return null;
  return {
    id: `personal-${game.id}-${r.ply}`,
    family: `personal-${game.id}-${r.ply}`,
    skill: r.skill,
    type: "PERSONAL_GAME",
    difficulty: 2,
    chapter: 2,
    fen: r.fen,
    player: new Chess(r.fen).turn(),
    solutions: r.solutions,
    prompt: `This happened in your game. Move ${
      Math.floor(r.ply / 2) + 1
    }. Find a strong continuation.`,
    explanation: r.explanation,
    goal: { kind: "move" },
    hidden: true,
    tags: [r.motif || r.skill],
    gameId: game.id,
    ply: r.ply,
  };
}
export function calibrationExercise(l: LearningState): Exercise {
  const index = l.calibrationIndex;
  if (index === 0)
    return {
      id: "hero-capture",
      family: "hero-capture",
      skill: "defense",
      type: "MOVE",
      difficulty: 1,
      chapter: 1,
      fen: "k7/3r4/8/8/8/8/8/3R2K1 w - - 0 1",
      player: "w",
      solutions: ["d1d7"],
      prompt: "Capture an unprotected enemy piece.",
      explanation: "The rook captured an unprotected rook.",
      goal: { kind: "move" },
      tags: ["free-capture"],
    };
  const plan = ["defense", "mate", "fork", "defense", "fork", "doubleAttack"];
  const skill = plan[index - 1] || "fork",
    difficulty =
      index < 4
        ? 1
        : Math.max(2, Math.min(4, Math.round(l.globalSkillScore / 22)));
  const list = exercisePool.filter(
    (c) => c.reviewStatus!=="needing-review" && c.skill === skill && c.goal.kind === "move" && c.type !== "BOSS"
  );
  const sorted = list.sort(
    (a, b) =>
      Math.abs(a.difficulty - difficulty) - Math.abs(b.difficulty - difficulty)
  );
  const used = new Set(
    l.attempts.filter((a) => a.mode === "calibration").map((a) => a.family)
  );
  const c = sorted.find((c) => !used.has(c.family)) || sorted[0];
  return {
    ...c,
    type: index >= 5 ? "MIXED" : "MOVE",
    hidden: index >= 3,
    prompt:
      index === 1
        ? "Find a way out of this tricky position."
        : index === 2
        ? "Find checkmate in one move."
        : "Find a strong move.",
  };
}

// First steps (owner 13.12, plan-20261213-first60s): rook takes rook, then 10 one-capture tasks, one piece each.
// Every position checked with chess.js: legal, exactly one capture, that capture is the solution.
const FIRST_STEPS: [string, string, string][] = [
  ["k7/3r4/8/8/8/8/8/3R2K1 w - - 0 1", "d1d7", "Catch the black rook!"],
  ["k7/8/8/1n6/8/8/8/1R4K1 w - - 0 1", "b1b5", "The rook goes straight. Catch the knight!"],
  ["k7/8/8/6p1/8/8/8/2B3K1 w - - 0 1", "c1g5", "The bishop goes on a slant. Catch the pawn!"],
  ["k7/8/3r4/8/8/8/8/3Q2K1 w - - 0 1", "d1d6", "The queen goes far. Catch the rook!"],
  ["k7/8/5b2/8/4N3/8/8/6K1 w - - 0 1", "e4f6", "The knight jumps like an L. Catch the bishop!"],
  ["k7/8/8/3n4/4P3/8/8/6K1 w - - 0 1", "e4d5", "The pawn takes on a slant. Catch the knight!"],
  ["k7/8/8/8/8/8/6n1/6K1 w - - 0 1", "g1g2", "The king steps one square. Catch the knight!"],
  ["k7/7q/8/8/8/8/8/4K2R w - - 0 1", "h1h7", "Catch the queen with the rook!"],
  ["7k/8/8/8/8/2r5/8/B5K1 w - - 0 1", "a1c3", "Catch the rook with the bishop!"],
  ["k7/8/8/8/2q5/8/1N6/6K1 w - - 0 1", "b2c4", "Catch the queen with the knight!"],
  ["7k/8/8/4b3/8/8/8/Q5K1 w - - 0 1", "a1e5", "Catch the bishop with the queen!"],
];
export const FIRST_STEPS_COUNT = FIRST_STEPS.length;
export function firstStepsExercise(i: number): Exercise {
  const [fen, move, prompt] = FIRST_STEPS[Math.min(i, FIRST_STEPS.length - 1)];
  return {
    id: i === 0 ? "hero-capture" : "first-steps-" + i,
    family: "first-steps",
    skill: "defense",
    type: "MOVE",
    difficulty: 1,
    chapter: 1,
    fen,
    player: "w",
    solutions: [move],
    prompt,
    explanation: "You did it!",
    goal: { kind: "move" },
    tags: ["free-capture"],
  };
}
// First mate after first steps (owner 13.12): white rook a1-a8, kings g6/g8. chess.js: a1a8 is the only mate.
export function firstMateExercise(): Exercise {
  return { id: "first-mate-1", family: "first-mate", skill: "mate", type: "MOVE", difficulty: 1, chapter: 1,
    fen: "6k1/8/6K1/8/8/8/8/R7 w - - 0 1", player: "w", solutions: ["a1a8"],
    prompt: "Checkmate in one move!", explanation: "The king has no safe square. Checkmate!",
    goal: { kind: "move" }, tags: ["mate-in-1"] };
}
