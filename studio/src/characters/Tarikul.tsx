import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { TarikulDefs, TarikulFront, TarikulSide } from "./TarikulParts";
import {
  FrontArmsBack,
  FrontMouth,
  FrontSleeves,
  REST_ARM,
  SideArm,
  SideLeg,
  SideMouth,
  WALK,
  WALK_STRIDE,
  talkOpen,
  walkPose,
  wavePose,
} from "./TarikulRig";

/**
 * Tarikul character (semi-realistic vector), front or side view.
 * - idle: soft breathing, slow head sway, natural blinks (always on unless idle={false})
 * - waveAt: frame where the "hi" wave starts (front view, viewer-right arm)
 * - talk: frame ranges [start, end) where the mouth moves as if speaking
 * - walking: side-view walk cycle in place (move the character with `walkSpeed()` from the parent)
 * Everything is a pure function of the frame, so renders are deterministic.
 */
export type TarikulProps = {
  readonly view?: "front" | "side";
  /** Rendered height in px. Width follows the 320:820 art box. */
  readonly height?: number;
  readonly idle?: boolean;
  /** Shift the blink timing so two characters on screen don't blink together. */
  readonly blinkOffset?: number;
  readonly waveAt?: number;
  readonly talk?: ReadonlyArray<readonly [number, number]>;
  readonly walking?: boolean;
  readonly style?: React.CSSProperties;
};

const BREATH_S = 3.6;
const SWAY_S = 6.4;
const BLINK_FRAMES = 7;
const BLINK_GAPS = [96, 78, 118, 70, 12, 104, 88]; // irregular; the 12 makes a quick double blink
const BLINK_CYCLE = BLINK_GAPS.reduce((a, b) => a + b, 0);

/** 1 = eye open, ~0.08 = closed. */
export const blinkAmount = (frame: number, offset = 0) => {
  let f = (((frame + offset) % BLINK_CYCLE) + BLINK_CYCLE) % BLINK_CYCLE;
  for (const gap of BLINK_GAPS) {
    if (f < gap) {
      const p = (f - (gap - BLINK_FRAMES)) / BLINK_FRAMES;
      return p < 0 ? 1 : 1 - Math.sin(Math.PI * p) * 0.92;
    }
    f -= gap;
  }
  return 1;
};

/** Horizontal speed in px per frame that matches the walk cycle at a given rendered height. */
export const walkSpeed = (height: number, fps: number) => ((WALK_STRIDE / WALK.periodS) / fps) * (height / 820);

export const Tarikul: React.FC<TarikulProps> = ({
  view = "front",
  height = 820,
  idle = true,
  blinkOffset = 0,
  waveAt,
  talk = [],
  walking = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const it = idle ? t : 0;

  const breath = (1 - Math.cos((2 * Math.PI * it) / BREATH_S)) / 2;
  const lift = -1.6 * breath;
  const blink = idle ? blinkAmount(frame, blinkOffset) : 1;
  const open = talkOpen(frame, fps, talk);

  // head: idle sway, a small tilt toward the waving arm, a tiny nod while talking
  const wave = view === "front" && waveAt !== undefined ? wavePose(frame, waveAt) : { arm: REST_ARM, lift: 0 };
  const sway = (idle ? Math.sin((2 * Math.PI * it) / SWAY_S) * 0.9 : 0) + wave.lift * 3 + open * 0.8;

  const pivot = view === "front" ? { x: 200, y: 200 } : { x: 214, y: 202 };
  const bodyT = `translate(0 ${lift.toFixed(3)})`;
  const headT = `rotate(${sway.toFixed(3)} ${pivot.x} ${pivot.y}) translate(0 ${(lift * 0.35).toFixed(3)})`;
  const blinkT = (eyeY: number) => `translate(0 ${eyeY}) scale(1 ${blink.toFixed(3)}) translate(0 ${-eyeY})`;

  const vbX = view === "front" ? 40 : 48;
  const width = (height * 320) / 820;

  let content: React.ReactNode;
  if (view === "front") {
    const left = REST_ARM;
    const right = wave.arm;
    content = (
      <TarikulFront
        bodyT={bodyT}
        headT={headT}
        blinkT={blinkT}
        mouth={<FrontMouth open={open} />}
        limbsBack={<FrontArmsBack left={left} right={right} />}
        limbsFront={<FrontSleeves left={left} right={right} />}
      />
    );
  } else {
    const w = walking ? walkPose(t) : null;
    const rest = { hip: 0, knee: 0, ankle: 0 };
    content = (
      <g transform={`translate(0 ${(w?.drop ?? 0).toFixed(3)})`}>
        <TarikulSide
          bodyT={bodyT}
          headT={headT}
          blinkT={blinkT}
          mouth={<SideMouth open={open} />}
          legs={
            <>
              <SideLeg pose={w?.back ?? rest} back />
              <SideLeg pose={w?.front ?? rest} />
            </>
          }
          limbsBack={<SideArm pose={w?.armBack ?? REST_ARM} back />}
          limbsFront={<SideArm pose={w?.armFront ?? REST_ARM} />}
        />
      </g>
    );
  }

  return (
    <svg viewBox={`${vbX} 20 320 820`} width={width} height={height} style={{ overflow: "visible", ...style }}>
      <TarikulDefs />
      {content}
    </svg>
  );
};
