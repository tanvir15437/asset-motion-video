// Rigged limbs for Emran: long panjabi sleeves, white pajama legs, bare feet in sandals.
// Joints are Tarikul's, so wavePose() / walkPose() work unchanged.
import React from "react";
import { ANKLE, HIP, KNEE, type ArmPose, type LegPose } from "./TarikulRig";

const rot = (a: number, x: number, y: number) => `rotate(${a.toFixed(3)} ${x} ${y})`;
const LINE = "#CFC6B6";

/* Front arms (viewer-right drawing; the left one is mirrored) */
const FS = { x: 283, y: 262 };
const FE = { x: 288, y: 382 };
const FW = { x: 289, y: 478 };

const FrontArm: React.FC<{ pose: ArmPose }> = ({ pose }) => (
  <g transform={rot(pose.shoulder, FS.x, FS.y)}>
    <g transform={rot(pose.elbow, FE.x, FE.y)}>
      <g transform={rot(pose.wrist, FW.x, FW.y)}>
        <use href="#em-hand" transform={`translate(${FW.x} ${FW.y}) scale(-1 1)`} />
      </g>
      <path d="M268 376 L308 372 L310 476 Q289 484 268 480 Z" fill="url(#em-panjabiG)" />
      <path d="M268 466 Q289 472 310 464 L310 476 Q289 484 268 480 Z" fill="#E6DFD2" stroke={LINE} strokeWidth={1.2} />
      <path d="M278 400 Q281 430 279 460" stroke={LINE} strokeWidth={1.4} fill="none" />
    </g>
    <path d="M262 250 Q290 238 306 262 L310 384 L266 390 Q264 320 262 250 Z" fill="url(#em-panjabiG)" />
    <path d="M272 300 Q275 340 274 384 M298 290 Q303 330 305 378" stroke={LINE} strokeWidth={1.4} fill="none" />
  </g>
);

const mirror = "translate(400 0) scale(-1 1)";

export const EmranFrontArms: React.FC<{ left: ArmPose; right: ArmPose }> = ({ left, right }) => (
  <g>
    <g transform={mirror}>
      <FrontArm pose={left} />
    </g>
    <FrontArm pose={right} />
  </g>
);

/* Side arm */
const SS = { x: 214, y: 258 };
const SE = { x: 217.5, y: 384 };
const SW = { x: 221, y: 478 };

export const EmranSideArm: React.FC<{ pose: ArmPose; back?: boolean }> = ({ pose, back }) => (
  <g transform={rot(pose.shoulder, SS.x, SS.y)} style={back ? { filter: "brightness(0.82)" } : undefined}>
    <g transform={rot(pose.elbow, SE.x, SE.y)}>
      <g transform={rot(pose.wrist, SW.x, SW.y)}>
        <use href="#em-hand-side" transform={`translate(${SW.x} ${SW.y})`} />
      </g>
      <path d="M198 378 L240 374 L242 476 Q220 484 200 480 Z" fill="url(#em-panjabiG)" />
      <path d="M200 466 Q220 472 242 464 L242 476 Q220 484 200 480 Z" fill="#E6DFD2" stroke={LINE} strokeWidth={1.2} />
    </g>
    <path d="M192 250 Q224 236 240 262 L242 384 L196 390 Z" fill="url(#em-panjabiG)" />
    <path d="M206 296 Q210 340 210 386" stroke={LINE} strokeWidth={1.4} fill="none" />
  </g>
);

/* Side leg: pajama, bare foot, sandal */
export const EmranSideLeg: React.FC<{ pose: LegPose; back?: boolean }> = ({ pose, back }) => (
  <g transform={rot(pose.hip, HIP.x, HIP.y)} style={back ? { filter: "brightness(0.8)" } : undefined}>
    <path d="M188 452 H244 L242 636 H192 Z" fill="url(#em-pajamaG)" />
    <g transform={rot(pose.knee, KNEE.x, KNEE.y)}>
      <circle cx={KNEE.x} cy={KNEE.y} r={25} fill="url(#em-pajamaG)" />
      <path d="M192 630 H242 L238 794 H198 Z" fill="url(#em-pajamaG)" />
      <path d="M208 650 Q212 720 208 788" stroke={LINE} strokeWidth={1.4} fill="none" />
      <g transform={rot(pose.ankle, ANKLE.x, ANKLE.y)}>
        <path d="M198 790 Q232 788 262 804 Q270 812 264 818 L198 818 Q194 804 198 790 Z" fill="url(#em-skinLimb)" />
        <path d="M206 798 Q226 796 246 810" stroke="#5B3A26" strokeWidth={7} fill="none" strokeLinecap="round" />
        <rect x={194} y={816} width={76} height={8} rx={3} fill="#4A2E1E" />
      </g>
    </g>
  </g>
);
