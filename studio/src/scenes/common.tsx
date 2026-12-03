import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ease, prog } from "../lib/anim";
import { color } from "../brand/tokens";
import { fontStack } from "../brand/fonts";

export const Stage: React.FC<{
  readonly mode: "paper" | "night" | "brand";
  readonly children: React.ReactNode;
  readonly glow?: string;
}> = ({ mode, children, glow }) => {
  const bg =
    mode === "night"
      ? `radial-gradient(1100px 700px at ${glow ?? "50% 40%"}, rgba(43,111,240,0.22), transparent 70%), ${color.night}`
      : mode === "brand"
        ? `radial-gradient(1200px 800px at 30% 20%, #4A86F5, ${color.blue} 60%, #1F5AD1)`
        : `radial-gradient(circle at 1px 1px, #DDE3EE 1.2px, transparent 1.3px) 0 0 / 32px 32px, ${color.paper}`;
  return <AbsoluteFill style={{ background: bg, fontFamily: fontStack, overflow: "hidden" }}>{children}</AbsoluteFill>;
};

/** Canvas size + orientation. V = vertical (9:16 Reels). */
export const useLayout = () => {
  const { width: W, height: H } = useVideoConfig();
  return { W, H, V: H > W };
};

/** Map native UI coords inside a BrowserWindow placed at (L,T) with scale s to screen px. */
export const uiPt = (L: number, T: number, s: number, x: number, y: number) => ({
  x: L + x * s,
  y: T + 44 * s + y * s,
});

/** Project label chip (BrandCard style). Shows the project's real logo with a left→right reveal. */
export const ProjectChip: React.FC<{
  readonly desc: string;
  readonly logo?: string; // staticFile path of the real logo
  readonly ratio?: number; // logo width / height
  readonly name?: string; // fallback when there is no logo file
  readonly dot?: string;
  readonly style?: React.CSSProperties;
}> = ({ desc, logo, ratio = 4, name, dot, style }) => {
  const frame = useCurrentFrame();
  const reveal = prog(frame, 6, 16, ease.out);
  const h = 30;
  return (
    <div
      style={{
        position: "absolute",
        display: "flex",
        alignItems: "center",
        gap: 16,
        background: color.white,
        borderRadius: 999,
        padding: logo ? "14px 28px 14px 24px" : "12px 24px 12px 14px",
        border: `1px solid ${color.line}`,
        boxShadow: "0 20px 40px -14px rgba(14,20,36,0.2), 0 8px 16px -8px rgba(14,20,36,0.1)",
        fontSize: 26,
        ...style,
      }}
    >
      {logo ? (
        <div style={{ clipPath: `inset(0 ${(1 - reveal) * 100}% 0 0)` }}>
          <Img src={staticFile(logo)} style={{ height: h, width: h * ratio, display: "block" }} />
        </div>
      ) : (
        <>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: dot }} />
          <b style={{ color: color.ink, fontWeight: 700 }}>{name}</b>
        </>
      )}
      <div style={{ width: 1, height: 26, background: color.line }} />
      <span style={{ color: color.ink2, fontWeight: 500 }}>{desc}</span>
    </div>
  );
};
