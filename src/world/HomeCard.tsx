// Pack 3 (owner 13.12): the grown-up card — today's result and "add CHEZZIES to the home screen".
// Only the local save is read; nothing is sent anywhere, no notifications, no e-mail.
import { useEffect, useState } from "react";
import type { WorldSave } from "./types";

const RULES: Record<string, string> = { "first-steps": "how the pieces move and capture", "first-mate": "checkmate in one move", mate: "checkmate in one move", fork: "the fork: one piece attacks two", pin: "the pin", doubleAttack: "the double attack", defense: "how to defend a piece", capture: "how to capture safely", promotion: "pawn promotion" };
const ruleOf = (a: { family?: string; skill: string }) => RULES[a.family || ""] || RULES[a.skill] || a.skill;

export function todaySummary(save: WorldSave, now = new Date()) {
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const all = (save.learning?.attempts || []).filter((a) => a.correct);
  const today = all.filter((a) => a.at >= start);
  const before = new Set(all.filter((a) => a.at < start).map(ruleOf));
  const fresh = today.map(ruleOf).filter((r, i, x) => !before.has(r) && x.indexOf(r) === i);
  // Puzzles outside the learning path (bridge, daily, map challenges) are counted from the local event log.
  const ids = new Set(today.map((a) => a.challengeId));
  try {
    for (const e of JSON.parse(localStorage.getItem("gosha-world-events-v1") || "[]")) {
      if (!["puzzle_solved", "challenge_completed", "morning_task_solved", "bridge_solved"].includes(e?.eventName) || Date.parse(e.timestamp) < start) continue;
      const m = e.metadata || {}; ids.add(String(m.id || m.challenge || m.challengeId || e.id).replace(/^daily-\d{4}-\d{2}-\d{2}-/, ""));
    }
  } catch { /* storage off */ }
  return { solved: Math.max(today.length, ids.size), rule: fresh[fresh.length - 1] || "" };
}

let deferred: any = null;
if (typeof window !== "undefined") window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e; });
const standalone = () => { try { return matchMedia("(display-mode: standalone)").matches || (navigator as any).standalone === true; } catch { return false; } };
const ios = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

const Share = () => <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5" fill="none" stroke="#1f7ae0" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M6 11H5v10h14V11h-1" fill="none" stroke="#1f7ae0" strokeWidth="2.2" strokeLinecap="round"/></svg>;
const Plus = () => <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="#333" strokeWidth="2"/><path d="M12 8v8M8 12h8" stroke="#333" strokeWidth="2.2" strokeLinecap="round"/></svg>;

export function HomeCard({ save }: { save: WorldSave }) {
  const { solved, rule } = todaySummary(save);
  const [canPrompt, setCanPrompt] = useState(!!deferred), [done, setDone] = useState(standalone());
  useEffect(() => { const on = (e: Event) => { e.preventDefault(); deferred = e; setCanPrompt(true); }; window.addEventListener("beforeinstallprompt", on); return () => window.removeEventListener("beforeinstallprompt", on); }, []);
  return <div className="home-card">
    <p className="home-card-today">Today: <b>{solved}</b>{solved === 1 ? " puzzle solved." : " puzzles solved."}{rule ? <> New: <b>{rule}</b></> : null}</p>
    {!done && canPrompt && <button type="button" className="home-card-add" onClick={async () => { try { deferred.prompt(); const r = await deferred.userChoice; if (r?.outcome === "accepted") setDone(true); deferred = null; setCanPrompt(false); } catch { /* ignore */ } }}>Add CHEZZIES to the home screen</button>}
    {!done && !canPrompt && ios() && <div className="home-card-ios"><b>Add CHEZZIES to the home screen</b><span>Tap <Share /> Share, then <Plus /> “Add to Home Screen”.</span></div>}
  </div>;
}
