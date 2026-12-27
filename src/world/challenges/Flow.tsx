import {seedExperience} from './adaptive';
import { learningStageNames, gateDurability } from "../siege";
import { useEffect, useRef, useState } from "react";
import type { WorldSave } from "../types";
import type { Attempt, Exercise } from "./types";
import { ensureLearning, stageNames, stagePlaces } from "./model";
import { selectExercise as adaptiveExercise } from "./selector";
import { calibrationExercise, exercisePool, firstStepsExercise, firstMateExercise, FIRST_STEPS_COUNT } from "./catalog";
import { morning, stickers } from "../morning";
import { earn } from "../fair";
import { Ico } from "../Ico";
import { recordAttempt } from "./progress";
import ChallengeSession from "./Session";
import TeachingExample from "./Example";
import { emit } from "../events";
import { mistyUnlocked } from "../journey";


export function PathPanel({
  save,
  skill,
  onStart,
  onMixed,
  onPersonal,
}: {
  save: WorldSave;
  skill: string;
  onStart: (practice?: boolean) => void;
  onMixed: () => void;
  onPersonal?: (id: string) => void;
}) {
  const p = ensureLearning(save).paths[skill],
    complete = p.completed.length === 4;
  return (
    <div className="mastery-path-panel">
      <span className="kingdom-kicker">
        {complete ? "FORTRESS FREED" : "YOUR ADVENTURE"}
      </span>
      <h1>
        {complete
          ? "You defeated the Guardian!"
          : p.chapter + ". " + learningStageNames(skill)[p.chapter - 1]}
      </h1>
      <p>
        {p.completed.length} / 4 stages · {"★".repeat(p.completed.length)}
        {"☆".repeat(4 - p.completed.length)}
      </p>
      <nav className="chapter-tabs">
        {learningStageNames(skill).map((name, i) => (
          <span
            key={name}
            className={
              p.completed.includes(i + 1)
                ? "path-done"
                : p.chapter === i + 1
                ? "path-current"
                : ""
            }
          >
            <b className="mobile-stage-name">{["♜ Learn","♟ Find","⚑ Create","♛ Guardian"][i]}</b>
            <strong>
              {i + 1}. {name}
            </strong>
            <small>
              {p.completed.includes(i + 1)
                ? "Completed ✓"
                : i + 1 > p.chapter
                ? "🔒 " + stagePlaces[i]
                : stagePlaces[i]}
            </small>
          </span>
        ))}
      </nav>
      <p>
        {complete
          ? "You changed this world. Your next adventure is waiting on the map."
          : [
              "First, watch a simple example and try with hints.",
              "Spot the tactic on the board yourself.",
              "Use your discovery in a real position.",
              "Use everything you have learned.",
            ][p.chapter - 1]}
      </p>
      <div className="kingdom-actions">
        <button className="world-button" onClick={() => onStart(false)}>
          {complete
            ? "Mastery challenge — a harder task"
            : p.completed.length || p.successes.length
            ? "Continue the journey"
            : "Start the journey"}{" "}
          →
        </button>

      </div>
    </div>
  );
}
export default function LearningFlow({
  save,
  skill = "fork",
  mode = "path",
  onSave,
  onBack,
  onChapter,
  isGuest = false,
  practice = false,
  onFirstGame,
}: {
  save: WorldSave;
  skill?: string;
  mode: "path" | "mixed" | "calibration";
  onSave: (s: WorldSave) => void;
  onBack: () => void;
  onChapter: () => void;
  isGuest?: boolean;
  practice?: boolean;
  onFirstGame?: () => void;
}) {
  const l = ensureLearning(save);
  function selectExercise(
    state: typeof l,
    topic: string,
    kind: "path" | "mixed" | "checkpoint" = "path"
  ) {
    const training =
      practice && kind === "path"
        ? {
            ...state,
            paths: {
              ...state.paths,
              [topic]: {
                ...state.paths[topic],
                chapter: 1,
                completed: [],
                successes: [],
              },
            },
          }
        : state;
    return adaptiveExercise(training, topic, kind);
  }
  const fsStart = ensureLearning(save).firstSteps ?? (ensureLearning(save).experience === "new" && !ensureLearning(save).attempts.some((a) => a.mode === "path") ? 0 : FIRST_STEPS_COUNT);
  const [fsIndex, setFsIndex] = useState(mode === "path" ? fsStart : FIRST_STEPS_COUNT);
  const inFirstSteps = fsIndex < FIRST_STEPS_COUNT;
  const [fsIntro, setFsIntro] = useState(inFirstSteps && fsIndex === 0);
  const [fsReward, setFsReward] = useState(false);
  const [fsSurvey, setFsSurvey] = useState(false);
  const [fsSticker, setFsSticker] = useState<{ img: string; name: string } | null>(null);
  const [gateIntro,setGateIntro]=useState(mode==='path' && !inFirstSteps);
  useEffect(()=>{if(!gateIntro)return;const timer=setTimeout(()=>setGateIntro(false),1500);return()=>clearTimeout(timer);},[gateIntro]);
  const [guardianEntered, setGuardianEntered] = useState(false);
  const stageEvent = useRef(false);
  useEffect(() => {
    if (!stageEvent.current && mode === "path") {
      stageEvent.current = true;
      emit("stage_started", { skill, stage: l.paths[skill]?.chapter });
    }
  }, []);
  const [run, setRun] = useState(0),
    [context, setContext] = useState<Attempt["mode"]>(mode);
  const [example, setExample] = useState(
    mode === "path" && !inFirstSteps &&
      l.paths[skill]?.chapter === 1 &&
      !l.attempts.some((a) => a.mode === "path" && a.skill === skill)
  );
  const [active, setActive] = useState<Exercise | null>(() =>
    inFirstSteps
      ? firstStepsExercise(fsIndex)
      : mode === "calibration"
      ? calibrationExercise(l)
      : mode === "mixed" && !mistyUnlocked(save)
      ? null
      : selectExercise(l, skill, mode)
  );
  const [result, setResult] = useState<Attempt | null>(null),
    [checkpointCount, setCheckpointCount] = useState(0),
    [checkpointDone, setCheckpointDone] = useState(false);
  const [bossFirst, setBossFirst] = useState<Attempt | null>(null),
    [chapterBefore, setChapterBefore] = useState(
      l.paths[skill]?.completed.length || 0
    );
  const selectedExercise =
    active ||
    (mode === "mixed" && !mistyUnlocked(save)
      ? null
      : mode === "calibration"
      ? calibrationExercise(l)
      : selectExercise(l, skill, mode));
  if (!selectedExercise)
    return (
      <main className="activity-shell calibration-intro">
        <h1>Discoveries await in the mist</h1>
        <p>
          Complete some fortress challenges first. Here you will meet familiar tactics without being told the topic.
        </p>
        <button className="world-button" onClick={onBack}>
          To the fortresses →
        </button>
      </main>
    );
  const c = selectedExercise;
  function update(mutator: (s: WorldSave) => void) {
    const s = structuredClone(save);
    mutator(s);
    onSave(s);
    return s;
  }
  if (mode === "calibration" && !l.experience)
    return (
      <main className="activity-shell calibration-intro">
        <h1>Have you played chess before?</h1>
        <p>
          Choose what fits you. We will suggest a starting point for your adventure.
        </p>
        {(
          [
            ["new", "🌱 Just starting"],
            ["some", "♟ I know a little"],
            ["confident", "🔥 I play confidently"],
          ] as const
        ).map(([id, title]) => (
          <button
            className="world-button"
            key={id}
            onClick={() => {
              update((s) => {
                const state = ensureLearning(s);
                seedExperience(state,id);
                state.calibrated = true;
                state.globalSkillScore =
                  id === "new" ? 20 : id === "some" ? 40 : 80;
                Object.values(state.skills).forEach(
                  (m) =>
                    (m.difficulty = id === "new" ? 1 : id === "some" ? 2 : 4)
                );
              });
              emit("experience_selected", { experience: id });
              onBack();
            }}
          >
            {title}
          </button>
        ))}
      </main>
    );
  if (fsIntro)
    return (
      <main className="activity-shell first-steps-intro">
        <div className="fs-rook" aria-hidden="true">♜</div>
        <h1>Catch the rook!</h1>
        <button className="world-button fs-go" onClick={() => setFsIntro(false)}>▶ Let's go!</button>
        {/* director 203 20.12 (Б): the promised game is open from the start, against the easiest bot */}
        {onFirstGame && <button className="world-button secondary fs-game" onClick={onFirstGame}>♟ Play a game against the computer</button>}
      </main>
    );
  if (fsReward)
    return (
      <main className="activity-shell first-steps-reward">
        <div className="fs-gifts"><div className="pet-icon"><Ico n="pet-1" size={120} /></div>{fsSticker && <img className="fs-sticker" src={fsSticker.img} alt={fsSticker.name} width={96} height={96} />}</div>
        {fsSticker && <p className="fs-sticker-name">New sticker: {fsSticker.name}</p>}
        <h1>Your dragon hatched!</h1>
        <p>Tomorrow there is a new puzzle by the campfire.</p>
        <button className="world-button fs-go" onClick={() => { setFsReward(false); setFsSurvey(true); }}>▶ Let's go!</button>
      </main>
    );
  // Survey after the first wins, not before (owner 13.12).
  if (fsSurvey)
    return (
      <main className="activity-shell calibration-intro first-steps-survey">
        <h1>Have you played chess before?</h1>
        {([["new", "🌱 Just starting"], ["some", "♟ I know a little"], ["confident", "🔥 I play confidently"]] as const).map(([id, title]) => (
          <button className="world-button" key={id} onClick={() => {
            update((s) => { const st = ensureLearning(s); seedExperience(st, id); st.calibrated = true; if (s.journey) s.journey.tourAfterWin = true;
              st.globalSkillScore = id === "new" ? 20 : id === "some" ? 40 : 80;
              Object.values(st.skills).forEach((m) => (m.difficulty = id === "new" ? 1 : id === "some" ? 2 : 4)); });
            emit("experience_selected", { experience: id, after: "first_reward" });
            setFsSurvey(false);
          }}>{title}</button>
        ))}
      </main>
    );
  if(gateIntro)return <main className="activity-shell gate-brief"><h1>Fortress gates: {gateDurability(save,skill)}%</h1><p>Solve the challenges to prepare your strike.</p><progress max={100} value={gateDurability(save,skill)}/></main>;
  if (example && context === "path")
    return (
      <TeachingExample skill={skill} onContinue={() => setExample(false)} />
    );
  function receive(a: Attempt) {
    if (c.type === "BOSS" && !a.correct) {
      setResult(a);
      onSave(recordAttempt(save, c, { ...a, type: "MOVE" }));
      return;
    }
    // A guardian contains two distinct existing positions; the first hit cannot finish the fortress.
    if (c.type === "BOSS" && !bossFirst) {
      setResult(a);
      setBossFirst(a);
      onSave(recordAttempt(save, c, { ...a, type: "MOVE" }));
      return;
    }
    if (bossFirst && c.type === "BOSS")
      a = {
        ...a,
        correct: a.correct && bossFirst.correct,
        attempts: a.attempts + bossFirst.attempts - 1,
        hintLevel: Math.max(a.hintLevel, bossFirst.hintLevel),
        elapsedMs: a.elapsedMs + bossFirst.elapsedMs,
        depth: a.depth + bossFirst.depth,
        moves: [...bossFirst.moves, ...a.moves],
      };
    setResult(a);
    const next = recordAttempt(save, c, a);
    onSave(next);
  }
  // director 203 27.12: funnel 8 solved → 1 game. A new player who solved a first step or the first mate gets
  // "Play with Pawnie" as the main button and "One more puzzle" under it. No timers, nothing taken away.
  const offerBot = !!onFirstGame && mode === "path" && !save.journey?.botDone && (c.family === "first-steps" || c.family === "first-mate");
  function more() {
    emit("more_puzzle_chosen", { family: c.family });
    if (c.family === "first-mate") {
      setActive(fsIndex < FIRST_STEPS_COUNT ? firstStepsExercise(fsIndex) : selectExercise(ensureLearning(save), skill, "path"));
      setResult(null);
      setRun((k) => k + 1);
      return;
    }
    next();
  }
  function next() {
    // 13.12 (owner, live robot): after the first mate-in-1 "Continue →" goes to the map, where Pawnie's game waits —
    // not into the next fortress puzzle ("Is this checkmate yet?"). One path for a 3-5 year old.
    if (c.id === "first-mate-1" && result?.correct && !save.journey?.botDone) {
      onBack();
      return;
    }
    if (c.family === "first-steps") {
      const n = fsIndex + (result?.correct ? 1 : 0);
      const s = update((s) => {
        const st = ensureLearning(s);
        st.firstSteps = n;
        // Reward after the 3rd solved step: the dragon hatches (3 points), no timers, nothing taken away.
        if (n === 3 && fsIndex === 2) {
          earn(s, 0, 3);
          const m = morning(s), st = stickers.find((x) => !m.stickers.includes(x.id));
          if (st) { m.stickers.push(st.id); setFsSticker(st); }
        }
      });
      if (n === 3 && fsIndex === 2) { setFsReward(true); emit("first_reward", { step: n }); }
      setFsIndex(n);
      // After first steps: a plain mate-in-1 move (no "is it already mate?" question), owner plan 13.12.
      const mate1 = skill === "mate" ? firstMateExercise() : undefined;
      // director 203 27.12 (applevel 20.12): the rook mate comes right after the 3rd step (after the dragon), then Pawnie's game;
      // the other 8 steps wait until after the first game.
      const mateNow = n === 3 && fsIndex === 2 && !s.journey?.botDone;
      setActive(mateNow ? firstMateExercise() : n < FIRST_STEPS_COUNT ? firstStepsExercise(n) : mate1 || selectExercise(ensureLearning(s), skill, "path"));
      if (n >= FIRST_STEPS_COUNT) emit("first_steps_done", {});
      setResult(null);
      setRun((k) => k + 1);
      return;
    }
    if (c.type === "BOSS" && result && !result.correct) {
      setResult(null);
      setRun((n) => n + 1);
      return;
    }
    if (mode === "calibration") {
      if (l.calibrationIndex >= 6) {
        update((s) => {
          const state = ensureLearning(s);
          const rows = state.attempts.filter((a) => a.mode === "calibration");
          const score =
            rows.reduce(
              (n, a) =>
                n +
                (a.correct
                  ? (10 + a.difficulty * 17) *
                    a.quality *
                    (1 - a.hintLevel * 0.2)
                  : 0),
              0
            ) / Math.max(1, rows.length);
          state.globalSkillScore = Math.round(
            score * 0.8 + state.globalSkillScore * 0.2
          );
          state.calibrated = true;
          Object.values(state.skills).forEach(
            (m) =>
              (m.difficulty = Math.max(
                1,
                Math.min(5, Math.round(state.globalSkillScore / 20))
              ))
          );
        });
        onBack();
        return;
      }
      const s = update((s) => {
        ensureLearning(s).calibrationIndex++;
      });
      setActive(calibrationExercise(ensureLearning(s)));
    } else if (context === "checkpoint") {
      if (checkpointCount >= 1) {
        setCheckpointDone(true);
        return;
      }
      setCheckpointCount(1);
      setActive(selectExercise(l, skill, "checkpoint"));
    } else if (c.type === "BOSS" && bossFirst && result?.id === bossFirst.id) {
      const adaptiveSecond=selectExercise(l,skill);
      const second = adaptiveSecond.family!==c.family?adaptiveSecond:
        exercisePool.find(
          (e) =>
            e.reviewStatus!=="needing-review" && e.skill === skill &&
            e.type === "BOSS" &&
            e.chapter === c.chapter &&
            e.family !== c.family
        ) ||
        exercisePool.find(
          (e) => e.skill === skill && e.type === "BOSS" && e.family !== c.family
        );
      if (second) {
        setActive({
          ...second,
          chapter: c.chapter,
          pathSkill: skill,
          hidden: false,
          prompt:
            second.goal.kind === "material"
              ? "Gain an advantage and keep it until the challenge ends."
              : "Find a strong continuation.",
        });
        setResult(null);
        setRun((n) => n + 1);
        return;
      }
    } else if ((l.paths[skill]?.completed.length || 0) > chapterBefore) {
      onChapter();
      return;
    } else {
      setBossFirst(null);
      setActive(selectExercise(l, skill, mode));
    }
    setResult(null);
    setRun((n) => n + 1);
  }
  if (c.type === "BOSS" && !guardianEntered)
    return (
      <main className="activity-shell guardian-intro">
        <h1>FORTRESS GUARDIAN</h1>
        <p>Use everything you have learned.</p>
        <p aria-label="Guardian shields">🛡️ 🛡️</p>
        <button
          className="world-button"
          onClick={() => {
            setGuardianEntered(true);
            emit("guardian_started", { skill });
          }}
        >
          Start the battle →
        </button>
        <button className="lesson-back" onClick={onBack}>
          ← World map
        </button>
      </main>
    );
  return (
    <ChallengeSession
      key={c.id + "-" + run}
      exercise={c}
      mode={context}
      caption={
        mode === "calibration"
          ? `HERO CHALLENGE · ${l.calibrationIndex + 1} OF 7`
          : context === "checkpoint"
          ? `GUARDIAN CHALLENGE · ${checkpointCount + 1} OF 2`
          : c.type === "BOSS"
          ? `GUARDIAN BATTLE · ${
              bossFirst && bossFirst.challengeId !== c.id ? 2 : 1
            } OF 2`
          : mode === "path"
          ? `${c.chapter}. ${learningStageNames(skill)[c.chapter - 1]}`
          : undefined
      }
      onResult={(a) => { receive(a); if (a.correct && offerBot) emit("bot_offer_shown", { family: c.family }); }}
      altLabel={offerBot ? "🧩 One more puzzle" : undefined}
      inviteLine={offerBot ? "You did it! Now play a game with Pawnie!" : undefined}
      onAlt={offerBot ? more : undefined}
      continueLabel={offerBot ? "♟ Play with Pawnie" :
        (l.paths[skill]?.completed.length || 0) > chapterBefore
          ? "Test your hero’s strength →"
          : "Continue →"
      }
      onContinue={offerBot ? () => onFirstGame!() : next}
      onExit={onBack}
      isGuest={isGuest}
    />
  );
}
