import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Cursor, pressAt } from "../brand/Cursor";
import { blurSlide, ease, mix, prog } from "../lib/anim";
import { Phone } from "../ui/common/Chrome";
import { SSC, SscHome, SscStudy } from "../ui/ssc/Ssc";
import { ProjectChip, Stage } from "./common";

const TAP = 128;

export const MobileScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = 0.84;
  const a = spring({ frame: frame - 2, fps, config: { damping: 200 } });
  const b = spring({ frame: frame - 10, fps, config: { damping: 200 } });
  const pw = 418 * s;
  const gap = 90;
  const left = (1920 - pw * 2 - gap) / 2;
  const top = 118;
  // "Start Reading" button in Study screen ≈ (195, 300) native
  const btn = { x: left + pw + gap + (14 + 195) * s, y: top + (14 + 312) * s };
  const drift = prog(frame, 0, 195, ease.inOut);
  return (
    <Stage mode="paper">
      <ProjectChip name="SSC Prep" desc="Exam preparation app" dot={SSC.blue} style={{ left: 120, top: 40, ...blurSlide(frame, 0) }} />
      <Phone scale={s} style={{ position: "absolute", left, top: top + mix(60, 0, a), opacity: a, rotate: `${mix(-2, -4, drift)}deg` }}>
        <SscHome fill={prog(frame, 14, 50, ease.inOut)} />
      </Phone>
      <Phone scale={s} style={{ position: "absolute", left: left + pw + gap, top: top + mix(60, 0, b) - 30, opacity: b, rotate: `${mix(2, 4, drift)}deg` }}>
        <SscStudy chips={prog(frame, 36, 40)} tap={pressAt(frame, TAP)} />
      </Phone>
      <Cursor
        size={104}
        path={[
          { f: 90, x: btn.x + 30, y: 1200 },
          { f: 118, x: btn.x, y: btn.y },
          { f: 140, x: btn.x, y: btn.y },
          { f: 170, x: 1750, y: 1220 },
        ]}
        clicks={[TAP]}
      />
    </Stage>
  );
};
