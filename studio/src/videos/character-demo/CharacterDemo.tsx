import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { color } from "../../brand/tokens";
import "../../brand/fonts";
import { Stage, useLayout } from "../../scenes/common";
import { Tarikul, walkSpeed } from "../../characters/Tarikul";
import { Sweety, sweetyWalkSpeed } from "../../characters/Sweety";
import { Tasfi, tasfiWalkSpeed } from "../../characters/Tasfi";
import { Emran, emranWalkSpeed } from "../../characters/Emran";

export type Who = "tarikul" | "sweety" | "tasfi" | "emran";
export type CharacterDemoProps = { readonly who?: Who };
const CHAR = {
  tarikul: { name: "Tarikul", C: Tarikul, speed: walkSpeed, zoom: 1 },
  sweety: { name: "Sweety", C: Sweety, speed: sweetyWalkSpeed, zoom: 1 },
  // Tasfi is drawn at 60% height; zoom in so he fills the frame on his own
  tasfi: { name: "Tasfi", C: Tasfi, speed: tasfiWalkSpeed, zoom: 1.45 },
  emran: { name: "Emran", C: Emran, speed: emranWalkSpeed, zoom: 1 },
} as const;

export const DEMO = { greet: 150, walk: 180 } as const;
export const demoDuration = DEMO.greet + DEMO.walk;

const Title: React.FC<{ main: string; accent: string }> = ({ main, accent }) => {
  const { V } = useLayout();
  return (
    <div
      style={{
        position: "absolute",
        top: V ? 120 : 56,
        left: 0,
        right: 0,
        textAlign: "center",
        fontSize: V ? 56 : 44,
        fontWeight: 700,
        letterSpacing: "-0.02em",
        color: color.ink,
      }}
    >
      {main} <span style={{ color: color.blue }}>{accent}</span>
    </div>
  );
};

/** Scene 1: front view, waves "hi" and talks. */
const Greet: React.FC<{ who: Who }> = ({ who }) => {
  const { V } = useLayout();
  const { name, C, zoom } = CHAR[who];
  const h = (V ? 1320 : 880) * zoom;
  return (
    <Stage mode="paper">
      <Title main="Hi, I'm" accent={name} />
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: V ? 200 : 36 }}>
        <C view="front" height={h} waveAt={14} talk={[[22, 132]]} />
      </div>
    </Stage>
  );
};

/** Scene 2: side view walks across the frame, left → right. */
const Walk: React.FC<{ who: Who }> = ({ who }) => {
  const frame = useCurrentFrame();
  const { C, speed, zoom } = CHAR[who];
  const { fps } = useVideoConfig();
  const { W, V } = useLayout();
  const h = (V ? 1180 : 820) * zoom;
  const w = (h * 320) / 820;
  const travelled = speed(h, fps) * frame;
  // 16:9: he crosses the frame. 9:16 is too narrow for that, so the camera follows him
  // (he stays centred and the dot grid scrolls the other way).
  const x = V ? (W - w) / 2 : -w + travelled;
  return (
    <Stage mode="paper">
      {V && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 1px 1px, #DDE3EE 1.2px, transparent 1.3px) ${-travelled}px 0 / 32px 32px, ${color.paper}`,
          }}
        />
      )}
      <Title main="Walk" accent="cycle" />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: V ? 260 : 40, height: h }}>
        <C view="side" height={h} walking style={{ position: "absolute", left: Math.min(x, W + w) }} />
      </div>
    </Stage>
  );
};

export const CharacterDemo: React.FC<CharacterDemoProps> = ({ who = "tarikul" }) => (
  <>
    <Sequence durationInFrames={DEMO.greet} name="Wave + talk">
      <Greet who={who} />
    </Sequence>
    <Sequence from={DEMO.greet} durationInFrames={DEMO.walk} name="Walk">
      <Walk who={who} />
    </Sequence>
  </>
);
