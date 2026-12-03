import React from "react";
import { useCurrentFrame } from "remotion";
import { color } from "../brand/tokens";
import { blurSlide, prog } from "../lib/anim";
import { Stage } from "./common";

export const CtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const line2 = ["I'll", "turn", "your", "vision", "into"];
  const u = prog(frame, 64, 18);
  return (
    <Stage mode="brand">
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28, color: color.white, paddingBottom: 40 }}>
        <div style={{ fontSize: 76, fontWeight: 600, letterSpacing: "-0.02em", color: "#DCE7FD", ...blurSlide(frame, 4) }}>Have an idea?</div>
        <div style={{ fontSize: 120, fontWeight: 700, letterSpacing: "-0.04em", display: "flex", gap: 28, lineHeight: 1.05 }}>
          {line2.map((w, i) => (
            <span key={w} style={{ display: "inline-block", ...blurSlide(frame, 26 + i * 4) }}>{w}</span>
          ))}
          <span style={{ display: "inline-block", position: "relative", ...blurSlide(frame, 46) }}>
            visuals.
            <span style={{ position: "absolute", left: 0, bottom: -6, height: 12, borderRadius: 6, width: `${u * 100}%`, background: color.white }} />
          </span>
        </div>
      </div>
    </Stage>
  );
};
