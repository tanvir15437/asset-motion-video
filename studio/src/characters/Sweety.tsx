import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { SW, SweetyDefs, SweetyFront, SweetySide } from "./SweetyParts";
import { SweetyFrontArms, SweetySideArm, SweetySideLeg } from "./SweetyRig";
import { FrontMouth, REST_ARM, SideMouth, WALK, talkOpen, walkPose, wavePose } from "./TarikulRig";
import { blinkAmount, walkSpeed, type TarikulProps } from "./Tarikul";

/**
 * Sweety (semi-realistic vector, hijab + three-piece). Same props and behaviour as <Tarikul>:
 * idle breathing / head sway / blinks, `waveAt`, `talk`, `walking`.
 * She is drawn ~8% shorter than Tarikul, so use `sweetyWalkSpeed()` to move her while walking.
 */
export type SweetyProps = TarikulProps & {
  /** "head" crops to a close-up of the face (used on the character sheet). */
  readonly crop?: "full" | "head";
};

const SCALE = 0.92; // relative to Tarikul, scaled around the feet
const BREATH_S = 3.4;
const SWAY_S = 5.8;

export const sweetyWalkSpeed = (height: number, fps: number) => walkSpeed(height, fps) * SCALE;

export const Sweety: React.FC<SweetyProps> = ({
  view = "front",
  height = 820,
  idle = true,
  blinkOffset = 23,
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
  const lift = -1.5 * breath;
  const blink = idle ? blinkAmount(frame, blinkOffset) : 1;
  const open = talkOpen(frame, fps, talk);
  const wave = view === "front" && waveAt !== undefined ? wavePose(frame, waveAt) : { arm: REST_ARM, lift: 0 };
  const sway = (idle ? Math.sin((2 * Math.PI * it) / SWAY_S) * 1.1 : 0) + wave.lift * 4 + open * 0.8;

  const pivot = view === "front" ? { x: 200, y: 200 } : { x: 214, y: 202 };
  const bodyT = `translate(0 ${lift.toFixed(3)})`;
  const headT = `rotate(${sway.toFixed(3)} ${pivot.x} ${pivot.y}) translate(0 ${(lift * 0.35).toFixed(3)})`;
  const blinkT = (eyeY: number) => `translate(0 ${eyeY}) scale(1 ${blink.toFixed(3)}) translate(0 ${-eyeY})`;

  let content: React.ReactNode;
  if (view === "front") {
    const arms = <SweetyFrontArms left={REST_ARM} right={wave.arm} />;
    content = (
      <SweetyFront
        bodyT={bodyT}
        headT={headT}
        blinkT={blinkT}
        mouth={<FrontMouth open={open} lips={SW.lips} />}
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
        <SweetySide
          bodyT={bodyT}
          headT={headT}
          blinkT={blinkT}
          hemShift={hemShift}
          mouth={<SideMouth open={open} lips={SW.lips} />}
          legs={
            <>
              <SweetySideLeg pose={w?.back ?? rest} back />
              <SweetySideLeg pose={w?.front ?? rest} />
            </>
          }
          limbsBack={<SweetySideArm pose={w?.armBack ?? REST_ARM} back />}
          limbsFront={<SweetySideArm pose={w?.armFront ?? REST_ARM} />}
        />
      </g>
    );
  }

  // art box matches Tarikul's (320 × 820) so both stand on the same ground line at the same height prop
  const box =
    crop === "head"
      ? view === "front"
        ? { x: 128, y: 92, w: 144, h: 166 }
        : { x: 146, y: 92, w: 144, h: 166 }
      : { x: view === "front" ? 40 : 48, y: 20, w: 320, h: 820 };
  const width = (height * box.w) / box.h;

  return (
    <svg viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`} width={width} height={height} style={{ overflow: crop === "head" ? "hidden" : "visible", ...style }}>
      <SweetyDefs />
      <g transform={`translate(200 824) scale(${SCALE}) translate(-200 -824)`}>{content}</g>
    </svg>
  );
};
