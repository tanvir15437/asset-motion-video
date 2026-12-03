import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { ease, mix, prog } from "../lib/anim";
import { Stage, useLayout } from "./common";

// Tarikul's own exported designs (approved exception to "rebuild, never paste" for this wall).
// Desktop-only rows first…
const desktopRows: string[][] = [
  ["m1", "w1", "m2", "w5", "m6", "w10", "m3", "w2"],
  ["w16", "w6", "m4", "w11", "w17", "w3", "w7", "w18"],
  ["m9", "w12", "w8", "w4", "w13", "w9", "w14", "w15"],
];
// …then mobile screens, drifting the other way.
const phones = ["p1", "p2", "p3", "p4", "p5", "p6", "p7", "p8", "p9"];

const W = 400;
const H = 262;
const GAP = 28;
const SPEED = 2.4; // px per frame — constant, deliberate drift
export const MOSAIC_SWITCH = 150; // desktop wall hands over to the mobile row

const PW = 300;
const PH = 640;
const PGAP = 40;
const COLS = 7;
const PER_COL = 5;

/**
 * "And many more" wall.
 * Phase 1: three desktop rows drift continuously (left / right / left).
 * Phase 2: the wall glides up; a wall of phones tilted the other way (+24°), columns drifting up / down.
 */
export const MosaicScene: React.FC<{ readonly mobileOnly?: boolean }> = ({ mobileOnly = false }) => {
  const local = useCurrentFrame();
  // mobileOnly (Reels cut): skip the desktop wall and start straight on the phone wall
  const frame = mobileOnly ? local + MOSAIC_SWITCH + 40 : local;
  const sw = mobileOnly ? 1 : prog(frame, MOSAIC_SWITCH, 40, ease.inOut); // long, soft handover
  const { W: CW, H: CH, V } = useLayout();
  // vertical (Reels): 6 rows to fill the tall frame — rows reuse the 3 sets, shifted so neighbours differ
  const rowsShown = V ? [0, 1, 2, 0, 1, 2].map((k, r) => [...desktopRows[k].slice(r % 4), ...desktopRows[k].slice(0, r % 4)]) : desktopRows;
  const rowW = desktopRows[0].length * (W + GAP);
  const nRows = rowsShown.length;
  const top0 = (CH - (H * nRows + GAP * (nRows - 1))) / 2 - (V ? 0 : 56);
  return (
    <Stage mode="night" glow="50% 50%">
      {/* ---- desktop wall ---- */}
      {sw < 1 ? (
        <div style={{ position: "absolute", inset: 0, translate: `0 ${-320 * sw}px`, opacity: 1 - sw, filter: `blur(${8 * sw}px)` }}>
          <div style={{ position: "absolute", inset: 0, rotate: "-4deg", scale: "1.08" }}>
            {rowsShown.map((row, r) => {
              const dir = r % 2 === 0 ? -1 : 1;
              const x0 = dir < 0 ? -180 - (r % 3) * 120 : -(rowW - CW) + 60;
              const x = x0 + dir * SPEED * frame;
              return (
                <div key={r} style={{ position: "absolute", top: top0 + r * (H + GAP), left: 0, translate: `${x}px 0`, display: "flex", gap: GAP }}>
                  {row.map((id) => (
                    <div key={id} style={{ width: W, height: H, flexShrink: 0, borderRadius: 14, overflow: "hidden", boxShadow: "0 24px 48px -16px rgba(0,0,0,0.6), 0 8px 16px -8px rgba(0,0,0,0.45)" }}>
                      <Img src={staticFile(`mosaic/${id}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 0%", display: "block" }} />
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* ---- mobile wall: tilted the other way, columns drift up / down ---- */}
      {sw > 0 ? (
        <div style={{ position: "absolute", inset: 0, translate: `0 ${320 * (1 - sw)}px`, opacity: sw, filter: `blur(${8 * (1 - sw)}px)`, scale: String(mix(1.12, 1, sw)) }}>
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: COLS * (PW + PGAP),
              height: PER_COL * (PH + PGAP),
              translate: "-50% -50%",
              rotate: `${mix(12, 24, sw)}deg`,
            }}
          >
            {Array.from({ length: COLS }).map((_, c) => {
              const dir = c % 2 === 0 ? -1 : 1; // up, down, up…
              const stagger = c % 2 === 0 ? 0 : (PH + PGAP) / 2;
              const y = stagger + dir * SPEED * 1.1 * (frame - MOSAIC_SWITCH) - dir * 200;
              return (
                <div key={c} style={{ position: "absolute", left: c * (PW + PGAP), top: 0, translate: `0 ${y}px`, display: "flex", flexDirection: "column", gap: PGAP }}>
                  {Array.from({ length: PER_COL }).map((__, r) => {
                    const id = phones[(c * 4 + r * 2) % phones.length];
                    return (
                      <div
                        key={r}
                        style={{
                          width: PW,
                          height: PH,
                          flexShrink: 0,
                          borderRadius: 44,
                          overflow: "hidden",
                          background: "#fff",
                          boxShadow: "0 34px 60px -20px rgba(0,0,0,0.65), 0 12px 24px -12px rgba(0,0,0,0.5)",
                        }}
                      >
                        <Img src={staticFile(`mosaic/${id}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 0%", display: "block" }} />
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* soft edge fade so tiles glide in/out of the frame edges */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, #080C18 0%, transparent 9%, transparent 91%, #080C18 100%)" }} />
    </Stage>
  );
};
