// Pack 3 (owner 13.12): a short silent celebration after a right move, and the hero's voice.
import { useEffect, useRef, useState } from "react";
import { connectAnalytics } from "./events";
import { SPANISH } from "../locale";
import { soundSystem } from "../shared/lib/soundSystem";

const SOLVED = new Set(["puzzle_solved", "challenge_completed", "morning_task_solved", "bridge_solved", "misty_puzzle_solved"]);

/** Stars and confetti for under a second. No sound here; reduced motion → a single star. */
export function Celebrate() {
  const [n, setN] = useState(0);
  useEffect(() => connectAnalytics((e) => { if (SOLVED.has(e.eventName)) setN((x) => x + 1); }), []);
  useEffect(() => { if (!n) return; const id = setTimeout(() => setN(0), 950); return () => clearTimeout(id); }, [n]);
  if (!n) return null;
  const bits = Array.from({ length: 16 }, (_, i) => i);
  return <div className="joy-burst" aria-hidden="true" key={n}>
    {bits.map((i) => <span key={i} className={i % 3 ? "joy-bit" : "joy-bit joy-star"} style={{ ["--a" as any]: `${i * 22.5}deg`, ["--d" as any]: `${90 + (i % 4) * 28}px`, ["--c" as any]: ["#ffcf33", "#ff6b9a", "#5ad1ff", "#7be07b"][i % 4] }}>{i % 3 ? "" : "★"}</span>)}
  </div>;
}

const LANG = SPANISH ? "es" : "en";
function pickVoice(): SpeechSynthesisVoice | null {
  try {
    const all = (window.speechSynthesis?.getVoices() || []).filter((v) => v.localService); // law 13.12: on-device voices only
    return all.find((v) => v.lang.toLowerCase().startsWith(SPANISH ? "es" : "en-us")) || all.find((v) => v.lang.toLowerCase().startsWith(LANG)) || null;
  } catch { return null; }
}
/** Whether the browser has a voice in the game language (none → no button). */
export function useVoice() {
  const [ok, setOk] = useState(() => !!pickVoice());
  useEffect(() => {
    const s = typeof window !== "undefined" ? window.speechSynthesis : undefined;
    if (!s) return;
    const on = () => setOk(!!pickVoice());
    s.addEventListener?.("voiceschanged", on);
    const id = setTimeout(on, 600);
    return () => { s.removeEventListener?.("voiceschanged", on); clearTimeout(id); };
  }, []);
  return ok;
}
export function say(text: string) {
  try {
    const v = pickVoice(); if (!v || !text) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = 0.9; u.pitch = 1.1;
    window.speechSynthesis.speak(u);
  } catch { /* no voice */ }
}

/** 🔊 next to the hero's cloud. Reads the cloud as shown (already in the page language). `auto` speaks it once by itself. */
export function SpeakButton({ line, auto = false }: { line: string; auto?: boolean }) {
  const ok = useVoice(), ref = useRef<HTMLButtonElement>(null), spoken = useRef("");
  const read = () => (ref.current?.parentElement?.querySelector("b")?.textContent || "").trim();
  useEffect(() => {
    if (!ok || !auto || !line || spoken.current === line || !soundSystem.isEnabled()) return; // auto read-aloud follows the sound switch
    spoken.current = line;
    const id = setTimeout(() => say(read()), 150);
    return () => clearTimeout(id);
  }, [ok, auto, line]);
  useEffect(() => () => { try { window.speechSynthesis?.cancel(); } catch { /* ignore */ } }, []);
  if (!ok) return null;
  return <button ref={ref} type="button" className="speak-btn" aria-label={SPANISH ? "Escuchar" : "Listen"} onClick={() => say(read())}>🔊</button>;
}
