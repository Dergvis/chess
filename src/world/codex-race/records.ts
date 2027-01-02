import { selectedCourse } from './course';
import { garage, saveRun, trackId, type Driver, type GarageSave } from '../garage';
import type { WorldSave } from '../types';
import type { Replay } from './engine';

type Records = Record<string, Partial<Record<Driver, Replay>>>;
type CodexGarage = GarageSave & { codexBest?: Records; codexBestCastle?: Records };
export function records(save: WorldSave) { return (garage(save) as CodexGarage)[selectedCourse()?'codexBestCastle':'codexBest']?.[trackId()] || {}; }
export function recordRun(save: WorldSave, who: Driver, run: Replay) {
  const g = garage(save) as CodexGarage;
  // Use the shared record/pruning rules without comparing incompatible v5 courses.
  const copy = { ...save, garage: { ...g, best: g[selectedCourse()?'codexBestCastle':'codexBest'] || {} } } as WorldSave;
  const record = saveRun(copy, who, run);
  g[selectedCourse()?'codexBestCastle':'codexBest'] = garage(copy).best as Records;
  return record;
}
