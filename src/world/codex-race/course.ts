// Track choice lives in memory and inside the player save (no separate browser record, EU rules).
import { garage } from '../garage';
import type { WorldSave } from '../types';
let current = 0;
export function loadCourse(save: WorldSave): number { current = (garage(save) as { course?: number }).course === 1 ? 1 : 0; return current; }
export function selectedCourse(): number { return current; }
export function selectCourse(value: number, save?: WorldSave) { current = value ? 1 : 0; if (save) (garage(save) as { course?: number }).course = current; }
