import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BrandCard } from "../brand/BrandCard";
import { Cursor, pressAt } from "../brand/Cursor";
import { color } from "../brand/tokens";
import { blurSlide, countUp, ease, mix, prog, typed } from "../lib/anim";
import { BrowserWindow } from "../ui/common/Chrome";
import { SiteDashboard, SiteStep1, SiteStep2 } from "../ui/sitebari/Sitebari";
import { ProjectChip, Stage, uiPt, useLayout } from "./common";

// beats (scene-local frames)
const PICK = 44;
const NEXT1 = 78;
const SW1 = 86; // step1 → step2
const TYPE = 100;
const NEXT2 = 162;
const SW2 = 170; // step2 → dashboard
const STATS = 250;

const Screen: React.FC<{ readonly x: number; readonly children: React.ReactNode }> = ({ x, children }) => (
  <div style={{ position: "absolute", inset: 0, translate: `${x}px 0` }}>{children}</div>
);

export const SitebariScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { W, H, V } = useLayout();
  const s = V ? 0.62 : 0.7;
  const L = (W - 1440 * s) / 2;
  // vertical: centre the whole group (chip + window + stat cards)
  const T = V ? (H - 1068 * s) / 2 - 110 : 120;
  const sw1 = prog(frame, SW1, 12, ease.inOut);
  const sw2 = prog(frame, SW2, 12, ease.inOut);
  const name = typed(frame, TYPE, "Nova Fashion");
  const card = uiPt(L, T, s, 480, 330);
  const next = uiPt(L, T, s, 1250, 976);
  const input = uiPt(L, T, s, 560, 300);
  const stat = (i: number) => spring({ frame: frame - STATS - i * 8, fps, config: { damping: 200 } });
  return (
    <Stage mode="paper">
      <div style={{ position: "absolute", left: 0, right: 0, top: V ? T - 110 : 34, display: "flex", justifyContent: "center" }}>
        <ProjectChip logo="logos/sitebari.svg" ratio={2145 / 489} desc="No-code store builder" style={{ position: "relative", ...blurSlide(frame, 0) }} />
      </div>
      <BrowserWindow url={frame < SW2 ? "app.sitebari.com/onboarding" : "app.sitebari.com/dashboard"} scale={s} style={{ position: "absolute", left: L, top: T }}>
        {frame < SW1 + 12 ? (
          <Screen x={-1440 * sw1}>
            <SiteStep1 selected={frame >= PICK ? 0 : -1} pick={pressAt(frame, PICK)} nextPress={pressAt(frame, NEXT1)} />
          </Screen>
        ) : null}
        {frame >= SW1 && frame < SW2 + 12 ? (
          <Screen x={1440 * (1 - sw1) - 1440 * sw2}>
            <SiteStep2 name={name} ok={prog(frame, TYPE + 30, 8)} nextPress={pressAt(frame, NEXT2)} />
          </Screen>
        ) : null}
        {frame >= SW2 ? (
          <Screen x={1440 * (1 - sw2)}>
            <SiteDashboard count={prog(frame, SW2 + 14, 40, ease.inOut)} rows={prog(frame, SW2 + 20, 36)} />
          </Screen>
        ) : null}
      </BrowserWindow>
      {/* Impact stats — public numbers from his CV */}
      {[
        ["Active users", 6000],
        ["Stores created", 1400],
      ].map(([l, v], i) => {
        const t = stat(i);
        return (
          <BrandCard
            key={String(l)}
            lift={1}
            style={
              V
                ? { position: "absolute", left: (W - 2 * 380 - 40) / 2 + i * 420, top: T + 1068 * s + 44, width: 380, padding: "28px 32px", opacity: t, translate: `0 ${mix(80, 0, t)}px` }
                : { position: "absolute", left: L + 1440 * s - 190, top: 330 + i * 230, width: 340, padding: "28px 32px", opacity: t, translate: `${mix(80, 0, t)}px 0` }
            }
          >
            <div style={{ fontSize: 76, fontWeight: 700, color: color.blue, letterSpacing: "-0.03em", lineHeight: 1 }}>
              {countUp(frame, STATS + i * 8, 40, Number(v)).toLocaleString("en-US")}+
            </div>
            <div style={{ fontSize: 28, fontWeight: 600, color: color.ink2, marginTop: 10 }}>{l}</div>
          </BrandCard>
        );
      })}
      <Cursor
        path={[
          { f: 8, x: card.x, y: H + 170 },
          { f: 36, x: card.x, y: card.y },
          { f: 50, x: card.x, y: card.y },
          { f: 72, x: next.x, y: next.y },
          { f: 92, x: next.x, y: next.y },
          { f: 108, x: input.x + 60, y: input.y + 40 },
          { f: 140, x: input.x + 60, y: input.y + 40 },
          { f: 156, x: next.x, y: next.y },
          { f: 176, x: next.x, y: next.y },
          { f: 206, x: W - 300, y: H + 170 },
        ]}
        clicks={[PICK, NEXT1, NEXT2]}
      />
    </Stage>
  );
};
