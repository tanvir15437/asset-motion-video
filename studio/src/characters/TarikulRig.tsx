// Rigged limbs + mouth for the Tarikul character, and the pose maths for wave / talk / walk.
// Angles are in degrees, SVG convention (positive = clockwise). A limb hanging straight down is 0.
import React from "react";
import { Easing, interpolate } from "remotion";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);
const rad = (d: number) => (d * Math.PI) / 180;
const rot = (a: number, x: number, y: number) => `rotate(${a.toFixed(3)} ${x} ${y})`;

/* ------------------------------------------------------------------ */
/* Front arms                                                          */
/* ------------------------------------------------------------------ */

export type ArmPose = { shoulder: number; elbow: number; wrist: number };
export const REST_ARM: ArmPose = { shoulder: 0, elbow: 0, wrist: 0 };

// viewer-right arm joints (the left arm is the same drawing, mirrored around x = 200)
const FS = { x: 283, y: 262 }; // shoulder
const FE = { x: 288, y: 382 }; // elbow
const FW = { x: 289, y: 478 }; // wrist

const FrontArmSkin: React.FC<{ pose: ArmPose }> = ({ pose }) => (
  <g transform={rot(pose.shoulder, FS.x, FS.y)}>
    <path d="M266 258 Q266 320 275 384 L301 384 Q304 320 298 256 Z" fill="url(#tk-skinLimb)" />
    <g transform={rot(pose.elbow, FE.x, FE.y)}>
      <circle cx={FE.x} cy={FE.y} r={13} fill="url(#tk-skinLimb)" />
      <path d="M275.5 380 Q277 432 279 482 L299 482 Q302 432 301 380 Z" fill="url(#tk-skinLimb)" />
      <path d="M296 382 Q287 386 278 382" stroke="#A36A42" strokeWidth={1.2} fill="none" opacity={0.5} />
      <g transform={rot(pose.wrist, FW.x, FW.y)}>
        <use href="#tk-hand" transform={`translate(${FW.x} ${FW.y}) scale(-1 1)`} />
      </g>
    </g>
  </g>
);

const FrontSleeve: React.FC<{ pose: ArmPose }> = ({ pose }) => (
  <g transform={rot(pose.shoulder, FS.x, FS.y)}>
    <path d="M262 250 L280 246 Q302 256 304 282 L308 334 L266 340 L262 304 Z" fill="url(#tk-shirtG)" />
    <path d="M266 336 Q264 316 262 304" stroke="#0B0C10" strokeWidth={2} fill="none" />
    <path d="M267 335 L307 330" stroke="#0B0C10" strokeWidth={1.6} fill="none" opacity={0.7} />
  </g>
);

const mirror = "translate(400 0) scale(-1 1)";

/** Arm skin for both arms (behind the shirt). `left` is the viewer-left arm. */
export const FrontArmsBack: React.FC<{ left: ArmPose; right: ArmPose }> = ({ left, right }) => (
  <g>
    <g transform={mirror}>
      <FrontArmSkin pose={left} />
    </g>
    <FrontArmSkin pose={right} />
  </g>
);

/** Sleeves for both arms (over the shirt). */
export const FrontSleeves: React.FC<{ left: ArmPose; right: ArmPose }> = ({ left, right }) => (
  <g>
    <g transform={mirror}>
      <FrontSleeve pose={left} />
    </g>
    <FrontSleeve pose={right} />
  </g>
);

/* ------------------------------------------------------------------ */
/* Side arms                                                           */
/* ------------------------------------------------------------------ */

const SS = { x: 214, y: 258 };
const SE = { x: 217.5, y: 384 };
const SW = { x: 221, y: 478 };

export const SideArm: React.FC<{ pose: ArmPose; back?: boolean }> = ({ pose, back }) => {
  const skin = back ? "#9C6440" : "url(#tk-skinLimb)";
  const shirt = back ? "#0E1014" : "url(#tk-shirtG)";
  return (
    <g transform={rot(pose.shoulder, SS.x, SS.y)}>
      <path d="M200 262 Q196 330 205 384 L230 384 Q234 330 228 262 Z" fill={skin} />
      <g transform={rot(pose.elbow, SE.x, SE.y)}>
        <circle cx={SE.x} cy={SE.y} r={12.5} fill={skin} />
        <path d="M205 380 Q208 434 211 482 L231 482 Q232 434 230 380 Z" fill={skin} />
        <g transform={rot(pose.wrist, SW.x, SW.y)} opacity={back ? 0.82 : 1}>
          <use href="#tk-hand-side" transform={`translate(${SW.x} ${SW.y})`} />
        </g>
      </g>
      <path d="M190 252 Q222 238 238 262 L240 334 L194 338 Z" fill={shirt} />
      <path d="M194 330 L240 326" stroke="#0B0C10" strokeWidth={3} />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Side legs                                                           */
/* ------------------------------------------------------------------ */

export type LegPose = { hip: number; knee: number; ankle: number };
export const HIP = { x: 216, y: 462 };
export const KNEE = { x: 217, y: 632 };
export const ANKLE = { x: 218, y: 798 };
const THIGH = KNEE.y - HIP.y; // 170
const SHIN = ANKLE.y - KNEE.y; // 166

export const SideLeg: React.FC<{ pose: LegPose; back?: boolean }> = ({ pose, back }) => {
  const denim = back ? "#162A55" : "url(#tk-jeansG)";
  return (
    <g transform={rot(pose.hip, HIP.x, HIP.y)}>
      <path d="M186 452 H246 L243 636 H191 Z" fill={denim} />
      <g transform={rot(pose.knee, KNEE.x, KNEE.y)}>
        <circle cx={KNEE.x} cy={KNEE.y} r={26} fill={denim} />
        <path d="M191 630 H243 L240 800 H196 Z" fill={denim} />
        {!back && <path d="M218 470 L218 796" stroke="#142852" strokeWidth={2} opacity={0.6} />}
        <g transform={rot(pose.ankle, ANKLE.x, ANKLE.y)}>
          {/* same sneaker on both feet */}
          <path d="M192 794 H238 Q270 794 276 812 V818 Q276 824 270 824 H192 Z" fill="#fff" stroke="#DDE2EA" strokeWidth={2} />
          <rect x={192} y={816} width={84} height={8} rx={4} fill="#2B6FF0" />
          <path d="M232 800 l10 -3 M236 806 l10 -3" stroke="#C9D0DB" strokeWidth={1.6} strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Mouths (open: 0 = closed smile, 1 = wide open)                       */
/* ------------------------------------------------------------------ */

export type LipColors = { upper: string; lower: string; line: string };
const NATURAL_LIPS: LipColors = { upper: "#95533F", lower: "#B06A54", line: "#5A2E24" };

export const FrontMouth: React.FC<{ open: number; lips?: LipColors }> = ({ open: o, lips = NATURAL_LIPS }) => (
  <g>
    {o > 0.03 && <ellipse cx={200} cy={182.4 + o * 2.8} rx={10.8 - o * 1.4} ry={0.8 + o * 3.6} fill="#3B1512" />}
    {o > 0.25 && <rect x={194} y={181.6} width={12} height={Math.min(2.4, o * 3)} rx={1} fill="#EEE7DF" />}
    <path
      d="M188 181.5 Q194 177.5 200 179.4 Q206 177.5 212 181.5 Q200 183.4 188 181.5 Z"
      fill={lips.upper}
      transform={`translate(0 ${(-o * 0.8).toFixed(3)})`}
    />
    <g transform={`translate(0 ${(o * 5.6).toFixed(3)})`}>
      <path d="M189 181.8 Q200 183.8 211 181.8 Q206 189 200 189.2 Q194 189 189 181.8 Z" fill={lips.lower} />
      <ellipse cx={200} cy={185.6} rx={4.5} ry={1.3} fill="#fff" opacity={0.22} />
    </g>
    <path
      d="M188 181.6 Q200 183.9 212 181.6"
      stroke={lips.line}
      strokeWidth={1.5}
      fill="none"
      strokeLinecap="round"
      opacity={Math.max(0, 1 - o * 4)}
    />
  </g>
);

export const SideMouth: React.FC<{ open: number; lips?: LipColors }> = ({ open: o, lips = NATURAL_LIPS }) => (
  <g>
    {o > 0.03 && <path d={`M257 172 L262.5 173 L262 ${173.5 + o * 3.6} L256.5 ${172.5 + o * 3} Z`} fill="#3B1512" />}
    <path d="M262 162 Q266 166 265 170 Q262 173 260 174 L256 172 Q258 167 258 163 Z" fill={lips.upper} />
    <path
      d="M260 174 Q264 177 262 181 Q259 184 257 185 L255 178 Z"
      fill={lips.lower}
      transform={`translate(${(-o * 0.6).toFixed(3)} ${(o * 3.6).toFixed(3)})`}
    />
  </g>
);

/* ------------------------------------------------------------------ */
/* Pose maths                                                          */
/* ------------------------------------------------------------------ */

export const WAVE = { raise: 15, waves: 3, period: 18, lower: 14 } as const;
export const waveDuration = WAVE.raise + WAVE.waves * WAVE.period + WAVE.lower;

/** Wave with the viewer-right arm, starting at frame `start`. Returns the arm pose + how far it is raised (0..1). */
export const wavePose = (frame: number, start: number): { arm: ArmPose; lift: number } => {
  const f = frame - start;
  const holdEnd = WAVE.raise + WAVE.waves * WAVE.period;
  if (f < 0 || f > holdEnd + WAVE.lower) return { arm: REST_ARM, lift: 0 };
  const up = interpolate(f, [0, WAVE.raise], [0, 1], { ...clamp, easing: easeOut });
  const down = interpolate(f, [holdEnd, holdEnd + WAVE.lower], [0, 1], { ...clamp, easing: easeInOut });
  const lift = up * (1 - down);
  // waving starts once the arm is up; envelope keeps the swing soft at both ends
  const wf = Math.max(0, f - WAVE.raise + 4);
  const env = interpolate(f, [WAVE.raise - 4, WAVE.raise + 6, holdEnd - 6, holdEnd], [0, 1, 1, 0], clamp);
  const osc = Math.sin((2 * Math.PI * wf) / WAVE.period) * env;
  return {
    lift,
    arm: {
      shoulder: -72 * lift,
      elbow: -98 * lift + osc * 13,
      wrist: osc * 9,
    },
  };
};

/** Mouth openness while talking during any of the [start, end) frame ranges. */
export const talkOpen = (frame: number, fps: number, ranges: ReadonlyArray<readonly [number, number]>) => {
  for (const [a, b] of ranges) {
    if (frame < a || frame >= b) continue;
    const t = (frame - a) / fps;
    const edge = interpolate(frame, [a, a + 4, b - 4, b], [0, 1, 1, 0], clamp);
    const syllable = (Math.sin(2 * Math.PI * 4.4 * t) + 1) / 2; // ~4.4 syllables / s
    const word = 0.72 + 0.28 * Math.sin(2 * Math.PI * 0.9 * t + 1.3);
    const pause = Math.sin(2 * Math.PI * 0.55 * t + 0.4) < -0.78 ? 0.12 : 1; // short breaths between phrases
    return Math.min(1, Math.pow(syllable, 1.1) * word * pause * edge * 1.15);
  }
  return 0;
};

export const WALK = { periodS: 1.1, hip: 19, knee: 31, arm: 17 } as const;
/** Ground distance (art units) covered per full walk cycle (two steps). */
export const WALK_STRIDE = 2 * 2 * (THIGH + SHIN) * Math.sin(rad(WALK.hip)) * 0.92;

/** Side-view walk pose at time t (seconds). */
export const walkPose = (t: number) => {
  const phi = (2 * Math.PI * t) / WALK.periodS;
  const leg = (p: number): LegPose => {
    const hip = -WALK.hip * Math.sin(p); // negative = swings forward (+x)
    const knee = 4 + WALK.knee * Math.pow(Math.max(0, Math.cos(p)), 1.5); // bends while swinging through
    const ankle = -(hip + knee) * 0.85; // keep the shoe close to level
    return { hip, knee, ankle };
  };
  const front = leg(phi);
  const back = leg(phi + Math.PI);
  // keep the lowest ankle on the ground: drop the whole body by the difference
  const ankleY = (l: LegPose) => HIP.y + THIGH * Math.cos(rad(l.hip)) + SHIN * Math.cos(rad(l.hip + l.knee));
  const drop = HIP.y + THIGH + SHIN - Math.max(ankleY(front), ankleY(back));
  const armSwing = WALK.arm * Math.sin(phi); // front arm swings opposite to the front leg
  return {
    front,
    back,
    drop,
    armFront: { shoulder: armSwing, elbow: -10 - 8 * Math.max(0, -Math.sin(phi)), wrist: 0 } as ArmPose,
    armBack: { shoulder: -armSwing, elbow: -10 - 8 * Math.max(0, Math.sin(phi)), wrist: 0 } as ArmPose,
  };
};
