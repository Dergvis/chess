// «Мостик-сказка» (owner 13.12, scenario appnarr knowledge/director/chezzies-app/narr-bridge-20261213.md):
// after the first game with Pawnie the hero and the little dragon walk to the lit fortress (~2 s),
// then ONE line "Tap the fortress to enter!" and a pointing hand. Nothing to read, no timer:
// a tap during the walk puts the hero at the gate; at the gate only the fortress is a target.
// The map does the walking (WorldMap.tsx); this layer is the dim light, the hand and the line.
import { SpeakButton } from "./Joy";
import { Ico } from "./Ico";

export type TaleRect = { left: number; top: number; width: number; height: number };

export default function BridgeTale({
  stage,
  rect,
  pet,
  onSkip,
  onEnter,
}: {
  stage: "walk" | "gate";
  rect: TaleRect | null;
  pet: string;
  onSkip: () => void;
  onEnter: () => void;
}) {
  const line = "Tap the fortress to enter!";
  return (
    <div
      className={"tale-layer tale-" + stage}
      onClick={() => stage === "walk" && onSkip()}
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
          <div className="tale-cloud" role="status">
            <Ico n={pet} size={52} />
            <b>{line}</b>
            <SpeakButton line={line} auto />
          </div>
        </>
      )}
    </div>
  );
}
