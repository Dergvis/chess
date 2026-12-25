// «Мостик-сказка» (owner 13.12, scenario appnarr knowledge/director/chezzies-app/narr-bridge-20261213.md):
// after the first game with Pawnie the hero and the little dragon walk to the lit fortress (~2 s),
// then ONE line "Tap the fortress to enter!" and a pointing hand. Nothing to read, no timer:
// a tap during the walk puts the hero at the gate; at the gate only the fortress is a target.
// The map does the walking (WorldMap.tsx); this layer is the dim light, the hand and the line.
import { useState } from "react";
import { SpeakButton, say } from "./Joy";
import { soundSystem } from "../shared/lib/soundSystem";

export type TaleRect = { left: number; top: number; width: number; height: number };

export default function BridgeTale({
  stage,
  rect,
  heroImg,
  onSkip,
  onEnter,
}: {
  stage: "walk" | "gate";
  rect: TaleRect | null;
  heroImg: string;
  onSkip: () => void;
  onEnter: () => void;
}) {
  const line = "Tap the fortress to enter!";
  // appgameux 13.12: a tap beside the frame is not silence — the hand and the light hop once, the line plays again (sound on)
  const [nudge, setNudge] = useState(0);
  const readLine = (el: HTMLElement | null) => say((el?.querySelector(".tale-cloud b")?.textContent || "").trim());
  return (
    <div
      className={"tale-layer tale-" + stage + (nudge % 2 ? " tale-nudge-a" : nudge ? " tale-nudge-b" : "")}
      onClick={(e) => {
        if (stage === "walk") return onSkip();
        setNudge((n) => n + 1);
        if (soundSystem.isEnabled()) readLine(e.currentTarget);
      }}
    >
      {rect && <div className="tale-light" style={rect} aria-hidden="true" />}
      {stage === "gate" && rect && (
        <>
          <button
            type="button"
            className="tale-target"
            style={rect}
            aria-label={line}
            onClick={(e) => {
              e.stopPropagation();
              onEnter();
            }}
          />
          {/* the hand points at the fortress from above; too close to the top bar → from below */}
          <span
            className={"tale-hand" + (rect.top < 90 ? " tale-hand-up" : "")}
            aria-hidden="true"
            style={{
              left: rect.left + rect.width / 2,
              top: rect.top < 90 ? rect.top + rect.height : rect.top,
            }}
          >
            {rect.top < 90 ? "👆" : "👇"}
          </span>
          {/* appnarr 13.12: the line belongs to the child's hero (portrait), the little dragon stays silent by the hero */}
          <div
            className="tale-cloud"
            role="status"
            onClick={(e) => {
              e.stopPropagation();
              setNudge((n) => n + 1); // appgameux 13.12: after the line the hand hops — back to the fortress
              readLine(e.currentTarget.parentElement);
            }}
          >
            <img className="tale-face" src={heroImg} alt="" aria-hidden="true" draggable={false} />
            <b>{line}</b>
            <SpeakButton line={line} auto />
          </div>
        </>
      )}
    </div>
  );
}
