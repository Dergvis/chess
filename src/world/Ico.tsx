// Shared game icon set (01.12.2026): public/world-art/icons/<n>.webp. No emoji in the interface.
import type { CSSProperties } from "react";
export function Ico({ n, size, cls, style }: { n: string; size?: number | string; cls?: string; style?: CSSProperties }) {
  const s = size ?? "1.3em";
  return <img className={"ico" + (cls ? " " + cls : "")} src={"/world-art/icons/" + n + ".webp"} alt="" aria-hidden="true" draggable={false}
    style={{ width: s, height: s, objectFit: "contain", display: "inline-block", verticalAlign: "-0.3em", ...style }} />;
}
export const PART_ICO: Record<string, string> = { motor: "motor", wheels: "wheels", armor: "armor", gun: "gun", ram: "ram" };
