import { Easing, interpolate } from "remotion";

export const ease = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  in: Easing.bezier(0.7, 0, 0.84, 0),
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  pop: Easing.bezier(0.34, 1.45, 0.64, 1),
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 0→1 progress between start and start+dur (frames), eased. */
export const prog = (
  frame: number,
  start: number,
  dur: number,
  easing = ease.out,
) => interpolate(frame, [start, start + dur], [0, 1], { ...clamp, easing });

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Blur-slide text entry style (y 0.38em→0, blur 18→0, opacity 0→1). */
export const blurSlide = (frame: number, start: number, dur = 18) => {
  const t = prog(frame, start, dur);
  // once settled, drop the filter/translate entirely — a lingering blur(0px) layer can
  // fail to paint in parallel Chrome renders (observed flicker in the 2K export)
  const done = t >= 0.999;
  return {
    opacity: t,
    translate: done ? "0 0" : `0 ${mix(0.38, 0, t)}em`,
    filter: done ? "none" : `blur(${mix(18, 0, t)}px)`,
  } as const;
};

/** Count from 0 to `to` between start and start+dur. */
export const countUp = (frame: number, start: number, dur: number, to: number) =>
  Math.round(prog(frame, start, dur, ease.inOut) * to);

/** Number of characters typed at ~14 chars/s starting at `start`. */
export const typed = (frame: number, start: number, text: string, cps = 14) => {
  const n = Math.floor(((frame - start) / 30) * cps);
  return text.slice(0, Math.max(0, Math.min(text.length, n)));
};

/** Exit: accelerate content leftwards in the last `dur` frames (the current). */
export const exitLeft = (frame: number, total: number, dur = 14) => {
  const t = prog(frame, total - dur, dur, ease.in);
  return { translate: `${mix(0, -140, t)}px 0`, opacity: mix(1, 0, t) };
};
