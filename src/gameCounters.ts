// Game counters (director 02.01.2027, branch game-counters): how long and how many taps until the board and the first
// move, wrong taps before the first solved puzzle, errors in a row, and solved / left for each "First steps" puzzle.
// Service numbers only. Everything lives in memory of the open page: no ids, no browser storage, no text, no squares.
// Sending goes through analytics.ts, so GPC/DNT (nothing at all) and the EU mode (server-side mark) stay as they were.
// No DOM here, so it can be unit-tested.
// Names must not be words of docs/i18n/es.json: the Spanish build translates plain literals ('task' became 'tarea').
export type CounterName = 'board' | 'first_move' | 'first_solved' | 'task_end' | 'left_before_board';
export type Numbers = Record<string, number | string>;
/** `leaving` = the page may be closing, send with a beacon. */
export type CounterSink = (name: CounterName, params: Numbers, leaving: boolean) => void;

export const BOARD_EVENTS = ['puzzle_started', 'challenge_started', 'stage_started', 'morning_task_started'];
const SOLVED = ['puzzle_solved', 'challenge_completed', 'morning_task_solved', 'bridge_solved'];
const MAX_SEC = 1800, MAX_N = 200;

/** "First steps" puzzle number: 0 = the very first capture (hero-capture), 1–10 = first-steps-N; otherwise undefined. */
export function taskNumber(id: unknown): number | undefined {
  if (id === 'hero-capture') return 0;
  const m = /^first-steps-(\d{1,2})$/.exec(String(id ?? ''));
  return m && +m[1] >= 1 && +m[1] <= 10 ? +m[1] : undefined;
}

export function createGameCounters(sink: CounterSink, now: () => number = () => performance.now(), screen: () => string = () => '') {
  // Visible time only; the page's own clock starts at navigation, so loading time is included.
  let active = now(), since = now(), visible = true;
  const ms = () => active + (visible ? now() - since : 0);
  const sec = (from = 0) => Math.min(MAX_SEC, Math.max(0, Math.round((ms() - from) / 1000)));
  const cap = (n: number) => Math.min(MAX_N, n);
  let board = false, moved = false, solved = false, leftSent = false, taps = 0;
  let wrong = 0, run = 0, best = 0, goodMove = false;       // until the first solved puzzle
  let task: { n: number; at: number; wrong: number; run: number; best: number; left: boolean } | null = null;
  const fail = () => {
    if (!solved) { wrong++; best = Math.max(best, ++run); }
    if (task) { task.wrong++; task.best = Math.max(task.best, ++task.run); }
  };
  // A legal move counts as right until the game says it was the wrong one (puzzle_failed comes after move_made).
  const settle = () => { if (goodMove) { run = 0; if (task) task.run = 0; goodMove = false; } };
  const report = (result: 'solved' | 'left', leaving: boolean) => {
    if (!task || (result === 'left' && task.left)) return;   // "left" once per puzzle, "solved" always
    task.left = true;
    sink('task_end', { task: task.n, result, wrong: cap(task.wrong), streak: cap(task.best), sec: sec(task.at) }, leaving);
  };
  return {
    tap() { if (!board) taps++; },
    /** World events (src/world/events.ts). */
    world(name: string, meta: Record<string, unknown> = {}) {
      const id = meta.id ?? meta.challenge;
      if (BOARD_EVENTS.includes(name)) {
        if (!board) { board = true; sink('board', { sec: sec(), taps: cap(taps) }, false); }
        if (name === 'stage_started') return;
        const n = taskNumber(id);
        if (task && task.n === n) return;                  // the same puzzle is already open
        report('left', false);
        task = n === undefined ? null : { n, at: ms(), wrong: 0, run: 0, best: 0, left: false };
        goodMove = false;
      } else if (SOLVED.includes(name)) {
        goodMove = false;
        if (!solved) { solved = true; sink('first_solved', { sec: sec(), wrong: cap(wrong), streak: cap(best) }, false); }
        if (task && taskNumber(id) === task.n) { report('solved', false); task = null; }
      } else if (name === 'puzzle_failed' && (meta.reason === 'move' || meta.reason === 'targets')) {
        goodMove = false; fail();
      }
    },
    /** Board trail events (analyticsCore.createBoardTrail): moves and refused taps. */
    trail(name: string, params: Record<string, unknown> = {}) {
      if (name === 'move_made') {
        if (!moved) { moved = true; sink('first_move', { sec: sec() }, false); }
        settle(); goodMove = true;
      } else if (name === 'move_rejected' || (name === 'illegal_tap' && params.reason !== 'wait')) { settle(); fail(); }
    },
    /** The tab is hidden or the page closes. A later "solved" for the same puzzle replaces "left" in the report. */
    hide() {
      if (!visible) return;
      if (!board && !leftSent) { leftSent = true; sink('left_before_board', { sec: sec(), taps: cap(taps), screen: screen() || 'site' }, true); }
      report('left', true);
      active = ms(); visible = false;
    },
    show() { if (!visible) { since = now(); visible = true; } },
  };
}
