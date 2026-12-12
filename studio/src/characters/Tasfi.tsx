import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { TS, TasfiDefs, TasfiFront, TasfiSide } from "./TasfiParts";
import { TasfiFrontArms, TasfiSideArm, TasfiSideLeg } from "./TasfiRig";
import { FrontMouth, REST_ARM, SideMouth, WALK, talkOpen, walkPose, wavePose } from "./TarikulRig";
import { blinkAmount, walkSpeed, type TarikulProps } from "./Tarikul";

/**
 * Tasfi (Tarikul + Sweety's son, ~6 years). Same props and behaviour as <Tarikul>.
 * Drawn at 60% of Tarikul's height on the same ground line (pass the same `height` to all three
 * characters to keep them in scale). His walk is quicker and bouncier: move him with `tasfiWalkSpeed()`.
 */
export type TasfiProps = TarikulProps & { readonly crop?: "full" | "head" };

const SCALE = 0.6;
const CADENCE = 1.3; // steps faster than an adult
const BREATH_S = 2.8;
const SWAY_S = 4.6;

export const tasfiWalkSpeed = (height: number, fps: number) => walkSpeed(height, fps) * SCALE * CADENCE;

export const Tasfi: React.FC<TasfiProps> = ({
  view = "front",
  height = 820,
  idle = true,
  blinkOffset = 51,
  waveAt,
  talk = [],
  walking = false,
  crop = "full",
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const it = idle ? t : 0;

  const breath = (1 - Math.cos((2 * Math.PI * it) / BREATH_S)) / 2;
  const lift = -1.8 * breath;
  const blink = idle ? blinkAmount(frame, blinkOffset) : 1;
  const open = talkOpen(frame, fps, talk);
  const wave = view === "front" && waveAt !== undefined ? wavePose(frame, waveAt) : { arm: REST_ARM, lift: 0 };
  const sway = (idle ? Math.sin((2 * Math.PI * it) / SWAY_S) * 1.6 : 0) + wave.lift * 6 + open * 1.2;

  const pivot = view === "front" ? { x: 200, y: 200 } : { x: 214, y: 202 };
  const bodyT = `translate(0 ${lift.toFixed(3)})`;
  const headT = `rotate(${sway.toFixed(3)} ${pivot.x} ${pivot.y}) translate(0 ${(lift * 0.35).toFixed(3)})`;
  const blinkT = (eyeY: number) => `translate(0 ${eyeY}) scale(1 ${blink.toFixed(3)}) translate(0 ${-eyeY})`;

  let content: React.ReactNode;
  if (view === "front") {
    content = (
      <TasfiFront
        bodyT={bodyT}
        headT={headT}
        blinkT={blinkT}
        mouth={<FrontMouth open={open} lips={TS.lips} />}
        limbsBack={null}
        limbsFront={<TasfiFrontArms left={REST_ARM} right={wave.arm} />}
      />
    );
  } else {
    const wt = t * CADENCE;
    const w = walking ? walkPose(wt) : null;
    // extra little hop on every step
    const hop = w ? -7 * Math.abs(Math.sin((2 * Math.PI * wt) / WALK.periodS)) : 0;
    const rest = { hip: 0, knee: 0, ankle: 0 };
    content = (
      <g transform={`translate(0 ${((w?.drop ?? 0) + hop).toFixed(3)})`}>
        <TasfiSide
          bodyT={bodyT}
          headT={headT}
          blinkT={blinkT}
          mouth={<SideMouth open={open} lips={TS.lips} />}
          legs={
            <>
              <TasfiSideLeg pose={w?.back ?? rest} back />
              <TasfiSideLeg pose={w?.front ?? rest} />
            </>
          }
          limbsBack={<TasfiSideArm pose={w?.armBack ?? REST_ARM} back />}
          limbsFront={<TasfiSideArm pose={w?.armFront ?? REST_ARM} />}
        />
      </g>
    );
  }

  const box =
    crop === "head"
      ? view === "front"
        ? { x: 137, y: 332, w: 126, h: 145 }
        : { x: 151, y: 332, w: 126, h: 145 }
      : { x: view === "front" ? 40 : 48, y: 20, w: 320, h: 820 };
  const width = (height * box.w) / box.h;

  return (
    <svg viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`} width={width} height={height} style={{ overflow: crop === "head" ? "hidden" : "visible", ...style }}>
      <TasfiDefs />
      <g transform={`translate(200 824) scale(${SCALE}) translate(-200 -824)`}>{content}</g>
    </svg>
  );
};
