import React from "react";
import { useCurrentFrame } from "remotion";
import { blurSlide, ease, prog } from "../lib/anim";
import { BrowserWindow } from "../ui/common/Chrome";
import { AdsfixterPage } from "../ui/adsfixter/Adsfixter";
import { ProjectChip, Stage, useLayout } from "./common";

/** AdsFixter company website: hero builds in, then the page scrolls to the tools section. */
export const AdsfixterScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { W, H, V } = useLayout();
  const s = V ? 0.62 : 0.72;
  const L = (W - 1440 * s) / 2;
  const T = V ? (H - 1068 * s) / 2 - 20 : 120;
  const scroll = 1000 * prog(frame, 128, 34, ease.inOut);
  return (
    <Stage mode="paper">
      <div style={{ position: "absolute", left: 0, right: 0, top: V ? T - 110 : 34, display: "flex", justifyContent: "center" }}>
        <ProjectChip logo="logos/adsfixter.svg" ratio={970 / 143} desc="Company website" style={{ position: "relative", ...blurSlide(frame, 0) }} />
      </div>
      <BrowserWindow url="adsfixter.com" scale={s} style={{ position: "absolute", left: L, top: T }}>
        <AdsfixterPage frame={frame} scroll={scroll} />
      </BrowserWindow>
    </Stage>
  );
};
