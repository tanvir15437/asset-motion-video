import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { ease } from "../lib/anim";

export type CursorKey = { f: number; x: number; y: number };

type Props = {
  /** Keyframes in frames (scene-local) and screen px (tip position). */
  readonly path: CursorKey[];
  /** Frames where a click happens. */
  readonly clicks?: number[];
  readonly size?: number;
  readonly dark?: boolean; // dark body on light bg
};

/** Oversized macOS-style cursor. Tip is the hotspot; enters from off-screen. */
export const Cursor: React.FC<Props> = ({ path, clicks = [], size = 120, dark = true }) => {
  const frame = useCurrentFrame();
  let x = path[0].x;
  let y = path[0].y;
  for (let i = 0; i < path.length - 1; i++) {
    const a = path[i];
    const b = path[i + 1];
    if (frame >= a.f) {
      const t = interpolate(frame, [a.f, b.f], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: i === 0 ? ease.out : ease.inOut,
      });
      x = a.x + (b.x - a.x) * t;
      y = a.y + (b.y - a.y) * t;
    }
  }
  let s = 1;
  for (const c of clicks) {
    if (frame >= c && frame < c + 3) s = interpolate(frame, [c, c + 3], [1, 0.84]);
    else if (frame >= c + 3 && frame < c + 10)
      s = interpolate(frame, [c + 3, c + 10], [0.84, 1], { easing: ease.out });
  }
  // tip of the arrow is at (21%, 14%) of the box
  return (
    <div
      style={{
        position: "absolute",
        left: x - size * 0.21,
        top: y - size * 0.14,
        width: size,
        height: size,
        scale: String(s),
        transformOrigin: "21% 14%",
        filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.28))",
        zIndex: 50,
      }}
    >
      <svg viewBox="0 0 24 24" width={size} height={size}>
        <path
          d="M5 3.2 L5 19.6 L9.3 15.6 L12.1 21.6 L14.9 20.3 L12.2 14.5 L18.2 14.3 Z"
          fill={dark ? "#141824" : "#fff"}
          stroke={dark ? "#fff" : "#141824"}
          strokeWidth={1.3}
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

/** Is a click "pressing" a target at this frame? 0..1 press amount. */
export const pressAt = (frame: number, click: number) =>
  frame >= click && frame < click + 10
    ? interpolate(frame, [click, click + 3, click + 10], [0, 1, 0])
    : 0;
