// Rigged limbs for Sweety: loose kameez sleeves with printed cuffs, salwar legs, flats.
// Uses the same joint positions as TarikulRig for the legs, so walkPose() works unchanged.
import React from "react";
import { ANKLE, HIP, KNEE, type ArmPose, type LegPose } from "./TarikulRig";
import { SW } from "./SweetyParts";

const rot = (a: number, x: number, y: number) => `rotate(${a.toFixed(3)} ${x} ${y})`;

/* ------------------------------------------------------------------ */
/* Front arms (viewer-right drawing; the left arm is mirrored)          */
/* ------------------------------------------------------------------ */

const FS = { x: 268, y: 258 };
const FE = { x: 280, y: 378 };
const FW = { x: 286, y: 472 };

const Watch: React.FC = () => (
  <g>
    <rect x={FW.x - 11} y={FW.y + 4} width={22} height={8} rx={2.5} fill="#151515" />
    <rect x={FW.x - 5} y={FW.y + 2.5} width={10} height={11} rx={2.5} fill="#1E1E1E" stroke="#8D8D8D" strokeWidth={0.8} />
  </g>
);

const FrontArm: React.FC<{ pose: ArmPose; watch?: boolean }> = ({ pose, watch }) => (
  <g transform={rot(pose.shoulder, FS.x, FS.y)}>
    <g transform={rot(pose.elbow, FE.x, FE.y)}>
      <g transform={rot(pose.wrist, FW.x, FW.y)}>
        <use href="#sw-hand" transform={`translate(${FW.x} ${FW.y}) scale(-0.94 0.94)`} />
        {watch && <Watch />}
      </g>
      {/* forearm: loose bell sleeve + printed cuff */}
      <path d="M260 374 L302 370 L316 462 Q288 472 260 468 Z" fill="url(#sw-sleeveG)" />
      <path d="M270 400 Q274 430 270 460 M296 396 Q302 430 306 458" stroke={SW.kameezLine} strokeWidth={1.4} fill="none" opacity={0.8} />
      <path d="M260 460 Q288 466 316 456 L318 474 Q288 484 258 478 Z" fill="url(#sw-print)" />
    </g>
    {/* upper sleeve */}
    <path d="M250 248 Q274 238 288 260 L302 380 L260 386 Q254 320 250 248 Z" fill="url(#sw-sleeveG)" />
    <path d="M262 300 Q266 340 266 380 M286 290 Q292 330 296 376" stroke={SW.kameezLine} strokeWidth={1.4} fill="none" opacity={0.8} />
  </g>
);

const mirror = "translate(400 0) scale(-1 1)";

/** Both arms, drawn over the kameez. The viewer-right arm wears the watch (it is the waving arm). */
export const SweetyFrontArms: React.FC<{ left: ArmPose; right: ArmPose }> = ({ left, right }) => (
  <g>
    <g transform={mirror}>
      <FrontArm pose={left} />
    </g>
    <FrontArm pose={right} watch />
  </g>
);

/* ------------------------------------------------------------------ */
/* Side arms                                                            */
/* ------------------------------------------------------------------ */

const SS = { x: 216, y: 258 };
const SE = { x: 222, y: 382 };
const SWR = { x: 226, y: 474 };

export const SweetySideArm: React.FC<{ pose: ArmPose; back?: boolean }> = ({ pose, back }) => (
  <g transform={rot(pose.shoulder, SS.x, SS.y)} opacity={back ? 0.9 : 1}>
    <g transform={rot(pose.elbow, SE.x, SE.y)}>
      <g transform={rot(pose.wrist, SWR.x, SWR.y)}>
        <use href="#sw-hand-side" transform={`translate(${SWR.x} ${SWR.y}) scale(.94)`} />
        {!back && (
          <rect x={SWR.x - 10} y={SWR.y + 4} width={20} height={8} rx={2.5} fill="#151515" />
        )}
      </g>
      <path d="M200 378 L246 374 L256 464 Q228 474 202 470 Z" fill={back ? "#0C0C10" : "url(#sw-sleeveG)"} />
      <path d="M202 462 Q228 468 256 458 L258 476 Q228 486 200 480 Z" fill="url(#sw-print)" />
      {back && <path d="M202 462 Q228 468 256 458 L258 476 Q228 486 200 480 Z" fill="#000" opacity={0.3} />}
    </g>
    <path d="M196 250 Q226 238 240 262 L246 384 L198 388 Z" fill={back ? "#0C0C10" : "url(#sw-sleeveG)"} />
    {!back && <path d="M210 290 Q214 340 214 384" stroke={SW.kameezLine} strokeWidth={1.4} fill="none" opacity={0.8} />}
  </g>
);

/* ------------------------------------------------------------------ */
/* Side legs: printed salwar, black ankle cuff, flats                   */
/* ------------------------------------------------------------------ */

export const SweetySideLeg: React.FC<{ pose: LegPose; back?: boolean }> = ({ pose, back }) => {
  const Dark: React.FC<{ d: string }> = ({ d }) => (back ? <path d={d} fill="#000" opacity={0.28} /> : null);
  const thigh = "M190 452 H244 L241 636 H193 Z";
  const shin = "M193 630 H241 L236 786 Q218 792 198 786 Z";
  return (
    <g transform={rot(pose.hip, HIP.x, HIP.y)}>
      <path d={thigh} fill="url(#sw-print)" />
      <Dark d={thigh} />
      <g transform={rot(pose.knee, KNEE.x, KNEE.y)}>
        <circle cx={KNEE.x} cy={KNEE.y} r={24} fill="url(#sw-print)" />
        <path d={shin} fill="url(#sw-print)" />
        <Dark d={shin} />
        <path d="M206 650 Q210 720 206 780" stroke="#000" strokeWidth={5} opacity={0.08} fill="none" />
        <g transform={rot(pose.ankle, ANKLE.x, ANKLE.y)}>
          <rect x={197} y={778} width={42} height={14} rx={5} fill={SW.kameez} />
          {/* same flat on both feet */}
          <path d="M198 798 Q232 792 262 806 Q270 816 262 822 L198 822 Q193 810 198 798 Z" fill={SW.shoe} />
          <path d="M204 802 Q230 798 254 808" stroke="#fff" strokeWidth={1.4} opacity={0.18} fill="none" />
          <Dark d="M198 798 Q232 792 262 806 Q270 816 262 822 L198 822 Q193 810 198 798 Z" />
        </g>
      </g>
    </g>
  );
};
