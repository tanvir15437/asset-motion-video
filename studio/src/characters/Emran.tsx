import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { EmranDefs, EmranFront, EmranSide } from "./EmranParts";
import { EmranFrontArms, EmranSideArm, EmranSideLeg } from "./EmranRig";
import { FrontMouth, REST_ARM, SideMouth, WALK, talkOpen, walkPose, wavePose } from "./TarikulRig";
import { blinkAmount, walkSpeed, type TarikulProps } from "./Tarikul";

/**
 * Emran (Tarikul's father, 35-40): tupi, full beard, panjabi + pajama, sandals.
 * Same props and behaviour as <Tarikul>; drawn 2% shorter. Move him with `emranWalkSpeed()`.
 */
export type EmranProps = TarikulProps & {
  /** "head" crops to a close-up of the face (used on the character sheet). */
  readonly crop?: "full" | "head";
};

const SCALE = 0.98; // relative to Tarikul, scaled around the feet
const BREATH_S = 3.9;
const SWAY_S = 7;

export const emranWalkSpeed = (height: number, fps: number) => walkSpeed(height, fps) * SCALE;

export const Emran: React.FC<EmranProps> = ({
  view = "front",
  height = 820,
  idle = true,
  blinkOffset = 67,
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
  const lift = -1.7 * breath;
  const blink = idle ? blinkAmount(frame, blinkOffset) : 1;
  const open = talkOpen(frame, fps, talk);
  const wave = view === "front" && waveAt !== undefined ? wavePose(frame, waveAt) : { arm: REST_ARM, lift: 0 };
  const sway = (idle ? Math.sin((2 * Math.PI * it) / SWAY_S) * 0.8 : 0) + wave.lift * 3 + open * 0.7;

  const pivot = view === "front" ? { x: 200, y: 200 } : { x: 214, y: 202 };
  const bodyT = `translate(0 ${lift.toFixed(3)})`;
  const headT = `rotate(${sway.toFixed(3)} ${pivot.x} ${pivot.y}) translate(0 ${(lift * 0.35).toFixed(3)})`;
  const blinkT = (eyeY: number) => `translate(0 ${eyeY}) scale(1 ${blink.toFixed(3)}) translate(0 ${-eyeY})`;

  let content: React.ReactNode;
  if (view === "front") {
    const arms = <EmranFrontArms left={REST_ARM} right={wave.arm} />;
    content = (
      <EmranFront
        bodyT={bodyT}
        headT={headT}
        blinkT={blinkT}
        mouth={<FrontMouth open={open} />}
        limbsBack={null}
        limbsFront={arms}
      />
    );
  } else {
    const w = walking ? walkPose(t) : null;
    const rest = { hip: 0, knee: 0, ankle: 0 };
    const hemShift = w ? -4 * Math.sin((2 * Math.PI * t) / WALK.periodS + 0.6) : 0;
    content = (
      <g transform={`translate(0 ${(w?.drop ?? 0).toFixed(3)})`}>
        <EmranSide
          bodyT={bodyT}
          headT={headT}
          blinkT={blinkT}
          hemShift={hemShift}
          mouth={<SideMouth open={open} />}
          legs={
            <>
              <EmranSideLeg pose={w?.back ?? rest} back />
              <EmranSideLeg pose={w?.front ?? rest} />
            </>
          }
          limbsBack={<EmranSideArm pose={w?.armBack ?? REST_ARM} back />}
          limbsFront={<EmranSideArm pose={w?.armFront ?? REST_ARM} />}
        />
      </g>
    );
  }

  // art box matches Tarikul's (320 × 820) so both stand on the same ground line at the same height prop
  const box =
    crop === "head"
      ? view === "front"
        ? { x: 120, y: 56, w: 160, h: 184 }
        : { x: 136, y: 56, w: 160, h: 184 }
      : { x: view === "front" ? 40 : 48, y: 20, w: 320, h: 820 };
  const width = (height * box.w) / box.h;

  return (
    <svg viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`} width={width} height={height} style={{ overflow: crop === "head" ? "hidden" : "visible", ...style }}>
      <EmranDefs />
      <g transform={`translate(200 824) scale(${SCALE}) translate(-200 -824)`}>{content}</g>
    </svg>
  );
};
