// Rigged limbs for Tasfi: short-sleeve arms, side legs with shorts, socks and sneakers.
// Leg joints are Tarikul's (so walkPose() and its ground drop work unchanged).
import React from "react";
import { ANKLE, HIP, KNEE, type ArmPose, type LegPose } from "./TarikulRig";
import { SideSneaker, TS } from "./TasfiParts";

const rot = (a: number, x: number, y: number) => `rotate(${a.toFixed(3)} ${x} ${y})`;

/* Front arms (viewer-right drawing; the left one is mirrored). Narrow child shoulders. */
const FS = { x: 258, y: 262 };
const FE = { x: 264, y: 370 };
const FW = { x: 267, y: 460 };

const FrontArm: React.FC<{ pose: ArmPose }> = ({ pose }) => (
  <g transform={rot(pose.shoulder, FS.x, FS.y)}>
    <g transform={rot(pose.elbow, FE.x, FE.y)}>
      <g transform={rot(pose.wrist, FW.x, FW.y)}>
        <use href="#ts-hand" transform={`translate(${FW.x} ${FW.y}) scale(-0.8 0.8)`} />
      </g>
      <rect x={FE.x - 16} y={FE.y - 8} width={32} height={FW.y - FE.y + 16} rx={15} fill="url(#ts-skinLimb)" />
    </g>
    <rect x={FS.x - 17} y={FS.y - 6} width={34} height={FE.y - FS.y + 14} rx={16} fill="url(#ts-skinLimb)" />
    {/* short sleeve */}
    <path d="M238 244 Q264 232 282 252 L286 316 Q262 324 238 318 Z" fill="url(#ts-teeG)" />
    <path d="M238 310 Q262 318 286 308" stroke={TS.teeShade} strokeWidth={3} fill="none" />
  </g>
);

const mirror = "translate(400 0) scale(-1 1)";

export const TasfiFrontArms: React.FC<{ left: ArmPose; right: ArmPose }> = ({ left, right }) => (
  <g>
    <g transform={mirror}>
      <FrontArm pose={left} />
    </g>
    <FrontArm pose={right} />
  </g>
);

/* Side arm */
const SS = { x: 214, y: 262 };
const SE = { x: 216, y: 370 };
const SW = { x: 218, y: 460 };

export const TasfiSideArm: React.FC<{ pose: ArmPose; back?: boolean }> = ({ pose, back }) => (
  <g transform={rot(pose.shoulder, SS.x, SS.y)} style={back ? { filter: "brightness(0.8)" } : undefined}>
    <g transform={rot(pose.elbow, SE.x, SE.y)}>
      <g transform={rot(pose.wrist, SW.x, SW.y)}>
        <use href="#ts-hand-side" transform={`translate(${SW.x} ${SW.y}) scale(.8)`} />
      </g>
      <rect x={SE.x - 16} y={SE.y - 8} width={32} height={SW.y - SE.y + 16} rx={15} fill="url(#ts-skinLimb)" />
    </g>
    <rect x={SS.x - 17} y={SS.y - 6} width={34} height={SE.y - SS.y + 14} rx={16} fill="url(#ts-skinLimb)" />
    <path d="M190 246 Q216 232 240 252 L240 314 Q214 322 190 314 Z" fill="url(#ts-teeG)" />
    <path d="M190 308 Q214 316 240 306" stroke={TS.teeShade} strokeWidth={3} fill="none" />
  </g>
);

/* Side leg: shorts over the thigh, bare knee + shin, sock, sneaker */
export const TasfiSideLeg: React.FC<{ pose: LegPose; back?: boolean }> = ({ pose, back }) => {
  return (
    <g transform={rot(pose.hip, HIP.x, HIP.y)} style={back ? { filter: "brightness(0.78)" } : undefined}>
      <rect x={196} y={560} width={42} height={86} rx={19} fill="url(#ts-skinLimb)" />
      <g transform={rot(pose.knee, KNEE.x, KNEE.y)}>
        <rect x={197} y={620} width={40} height={164} rx={18} fill="url(#ts-skinLimb)" />
        <g transform={rot(pose.ankle, ANKLE.x, ANKLE.y)}>
          <rect x={196} y={762} width={42} height={32} rx={6} fill="#F4F6FA" />
          <path d="M196 768 H238" stroke="#2B6FF0" strokeWidth={3} />
          <SideSneaker />
        </g>
      </g>
      {/* shorts leg */}
      <path d="M186 448 H248 L250 606 Q218 614 186 606 Z" fill="url(#ts-shortsG)" />
      <path d="M188 598 Q218 606 250 598" stroke={TS.shortsShade} strokeWidth={2} fill="none" />
    </g>
  );
};
