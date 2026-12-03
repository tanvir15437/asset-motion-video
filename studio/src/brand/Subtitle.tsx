import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { ease } from "../lib/anim";
import { fontStack } from "./fonts";
import { color, shadow } from "./tokens";

/** Music+text mode line. Wrap the key word in *asterisks* → shown in brand blue. */
export type SubLine = { from: number; to: number; text: string };

const Pill: React.FC<{ readonly text: string; readonly dur: number }> = ({ text, dur }) => {
  const frame = useCurrentFrame();
  const inT = interpolate(frame, [0, 6], [0, 1], {
    extrapolateRight: "clamp",
    easing: ease.out,
  });
  const outT = interpolate(frame, [dur - 5, dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.in,
  });
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  const { width, height } = useVideoConfig();
  const V = height > width; // Reels: keep clear of the platform UI at the bottom
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: V ? 330 : 72 }}>
      <div
        style={{
          background: color.white,
          borderRadius: 999,
          boxShadow: shadow.light,
          border: `1px solid ${color.line}`,
          padding: "14px 30px",
          fontFamily: fontStack,
          fontSize: 38,
          fontWeight: 600,
          letterSpacing: "-0.01em",
          color: color.ink,
          whiteSpace: V ? "normal" : "nowrap",
          maxWidth: V ? 900 : undefined,
          textAlign: "center",
          opacity: inT * (1 - outT),
          translate: `0 ${(1 - inT) * 12 + outT * 8}px`,
        }}
      >
        {parts.map((p, i) =>
          p.startsWith("*") ? (
            <span key={i} style={{ color: color.blue }}>
              {p.slice(1, -1)}
            </span>
          ) : (
            <span key={i}>{p}</span>
          ),
        )}
      </div>
    </AbsoluteFill>
  );
};

export const Subtitles: React.FC<{ readonly lines: SubLine[] }> = ({ lines }) => (
  <>
    {lines.map((l, i) => (
      <Sequence key={i} name={`Subtitle: ${l.text}`} from={l.from} durationInFrames={l.to - l.from}>
        <Pill text={l.text} dur={l.to - l.from} />
      </Sequence>
    ))}
  </>
);
