import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { fontStack } from "../brand/fonts";
import { profile } from "../brand/tokens";
import { blurSlide, ease, mix, prog } from "../lib/anim";
import { useLayout } from "./common";

/**
 * Intro — layout after Tarikul's "Welcome On Board" reference:
 * deep-blue stage, rounded-top card with echo outlines, his cut-out photo rising
 * out of the card, big metallic name over the chest, role line below.
 */
export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const cardW = 640;
  const cardH = 600;
  const { W, V } = useLayout();
  const cardL = (W - cardW) / 2;
  const cardT = V ? 560 : 330;
  const card = prog(frame, 2, 20);
  // text lands first (name 6→, role 22→); once it's set, the photo reveals from the bottom
  const REVEAL = 44;
  const photo = prog(frame, REVEAL, 32, ease.out);
  const push = 1 + 0.03 * prog(frame, 0, 168, ease.inOut);
  const words = profile.name.toUpperCase().split(" ");
  return (
    <AbsoluteFill
      style={{
        fontFamily: fontStack,
        overflow: "hidden",
        background:
          "radial-gradient(900px 520px at 22% 8%, rgba(70,120,230,0.35), transparent 70%), radial-gradient(800px 600px at 85% 30%, rgba(40,90,200,0.25), transparent 70%), linear-gradient(180deg, #14317A 0%, #0D2363 55%, #0A1A4E 100%)",
      }}
    >
      <AbsoluteFill style={{ scale: String(push), transformOrigin: "50% 60%" }}>
        {/* wave: ripple outlines keep spreading out from the card and fading (like water) */}
        {(() => {
          const appear = prog(frame, 4, 20);
          const N = 4;
          const PERIOD = 54; // frames for one ripple to travel out
          return Array.from({ length: N }).map((_, k) => {
            const p = ((frame / PERIOD + k / N) % 1 + 1) % 1; // 0 → 1 outward
            const pad = 14 + p * 150;
            const alpha = Math.sin(p * Math.PI) * 0.5 * appear; // fade in near the card, out at the edge
            return (
              <div
                key={k}
                style={{
                  position: "absolute",
                  left: cardL - pad,
                  top: cardT - pad,
                  width: cardW + pad * 2,
                  height: cardH + pad,
                  borderTopLeftRadius: 90 + pad,
                  borderTopRightRadius: 90 + pad,
                  border: `2px solid rgba(120,168,255,${alpha})`,
                  borderBottom: "none",
                  WebkitMaskImage: "linear-gradient(180deg, #000 0%, #000 45%, transparent 85%)",
                }}
              />
            );
          });
        })()}

        {/* rounded-top card */}
        <div
          style={{
            position: "absolute",
            left: cardL,
            top: cardT + mix(60, 0, card),
            width: cardW,
            height: cardH,
            borderTopLeftRadius: 90,
            borderTopRightRadius: 90,
            background: "linear-gradient(180deg, #7FA2E4 0%, #4C74C9 38%, #1D3F96 75%, rgba(13,35,99,0) 100%)",
            boxShadow: "0 40px 80px -30px rgba(0,0,0,0.45)",
            opacity: card,
          }}
        />

        {/* photo rising out of the card */}
        <div
          style={{
            position: "absolute",
            left: (W - 760) / 2,
            top: cardT - 134 + mix(520, 0, photo), // the whole photo rises up from below
            width: 760,
            height: 802,
            opacity: Math.min(1, photo * 2.5),
            WebkitMaskImage:
              "linear-gradient(180deg, #000 0%, #000 62%, transparent 96%), linear-gradient(90deg, transparent 0%, #000 14%, #000 86%, transparent 100%)",
            WebkitMaskComposite: "source-in",
            maskComposite: "intersect",
          }}
        >
          <Img src={staticFile("photo-tarikul-cutout.png")} style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
          {/* blue tint over the shirt, like the reference */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 50%, rgba(16,40,110,0.55) 80%)" }} />
        </div>

        {/* name — big, metallic */}
        <div style={{ position: "absolute", left: 0, right: 0, top: cardT + 412, display: "flex", justifyContent: "center", gap: V ? 24 : 34 }}>
          {words.map((w, i) => (
            <span
              key={w}
              style={{
                display: "inline-block",
                fontSize: V ? 92 : 112,
                fontWeight: 700,
                letterSpacing: "0.02em",
                lineHeight: 1,
                background: "linear-gradient(180deg, #FFFFFF 0%, #E3E9F5 45%, #A9B8D6 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                ...blurSlide(frame, 6 + i * 6),
                filter: `${blurSlide(frame, 6 + i * 6).filter} drop-shadow(0 8px 18px rgba(0,0,0,0.35))`,
              }}
            >
              {w}
            </span>
          ))}
        </div>

        {/* role line */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: cardT + 548,
            textAlign: "center",
            fontSize: V ? 32 : 36,
            fontWeight: 500,
            color: "#fff",
            ...blurSlide(frame, 20),
          }}
        >
          {profile.role} <span style={{ opacity: 0.6, margin: "0 12px" }}>|</span> {profile.years}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
