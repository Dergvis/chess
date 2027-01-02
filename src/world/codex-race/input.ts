export type Action = 'left' | 'right' | 'forward' | 'reverse';
const KEYS: Record<string, Action> = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'forward', KeyW: 'forward', ArrowDown: 'reverse', KeyS: 'reverse' };
/** Each finger/key owns its input: lifting the steering finger must not release gas. */
export class RaceInput {
  private keys = new Set<string>();
  private pointers = new Map<number, Action>();
  key(code: string, down: boolean) { if (down) this.keys.add(code); else this.keys.delete(code); }
  press(id: number, action: Action) { this.pointers.set(id, action); }
  release(id: number) { this.pointers.delete(id); }
  moveSteer(id: number, action: 'left' | 'right') { const old = this.pointers.get(id); if (old === 'left' || old === 'right') this.pointers.set(id, action); }
  held(action: Action) { for (const code of this.keys) if (KEYS[code] === action) return true; for (const value of this.pointers.values()) if (value === action) return true; return false; }
  get steer() { return Number(this.held('right')) - Number(this.held('left')); }
  get pedal() { return this.held('reverse') ? -1 : this.held('forward') ? 1 : 0; }
  clear() { this.keys.clear(); this.pointers.clear(); }
}
