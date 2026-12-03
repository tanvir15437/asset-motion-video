import React, { useLayoutEffect, useRef, useState } from "react";
import { continueRender, delayRender, interpolate, useCurrentFrame } from "remotion";
import { fontStack } from "../brand/fonts";
import { color } from "../brand/tokens";
import { blurSlide, ease } from "../lib/anim";
import { Stage, useLayout } from "./common";

const words = ["SaaS products", "Dashboards", "Mobile apps", "Websites"];
const wordStyle: React.CSSProperties = {
  fontFamily: fontStack,
  fontSize: 104,
  fontWeight: 700,
  letterSpacing: "-0.035em",
  whiteSpace: "nowrap",
};
const PAD = 44; // pill horizontal padding

/** Measure each word's real rendered width once the font is loaded. */
const useWordWidths = () => {
  const refs = useRef<(HTMLSpanElement | null)[]>([]);
  const [widths, setWidths] = useState<number[] | null>(null);
  const [handle] = useState(() => delayRender("Measuring 'I design' words"));
  useLayoutEffect(() => {
    let done = false;
    document.fonts
      .load(`700 104px "Instrument Sans"`)
      .then(() => document.fonts.ready)
      .then(() => {
        if (done) return;
        setWidths(refs.current.map((r) => (r ? r.offsetWidth : 0)));
        continueRender(handle);
      })
      .catch(() => continueRender(handle));
    return () => {
      done = true;
    };
  }, [handle]);
  return { refs, widths };
};

/** "I design ___" — the pill hugs the current word; the whole line stays centred. */
export const DesignScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { V } = useLayout();
  const { refs, widths } = useWordWidths();
  const start = 14;
  const per = 24;
  const H = 130;
  let pos = 0;
  for (let i = 1; i < words.length; i++) {
    pos += interpolate(frame, [start + i * per - 9, start + i * per], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: ease.out,
    });
  }
  const w = widths ?? words.map((x) => x.length * 52);
  const a = Math.floor(pos);
  const b = Math.min(words.length - 1, a + 1);
  const pillW = w[a] + (w[b] - w[a]) * (pos - a) + PAD * 2;

  return (
    <Stage mode="paper">
      {/* hidden measuring copies */}
      <div style={{ position: "absolute", visibility: "hidden", left: -9999, top: 0 }}>
        {words.map((x, i) => (
          <span key={x} ref={(el) => { refs.current[i] = el; }} style={wordStyle}>
            {x}
          </span>
        ))}
      </div>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 44 }}>
        <div style={{ display: "flex", flexDirection: V ? "column" : "row", alignItems: "center", gap: V ? 26 : 34 }}>
          <span style={{ fontSize: 110, fontWeight: 700, color: color.ink, letterSpacing: "-0.035em", whiteSpace: "nowrap", ...blurSlide(frame, 2) }}>I design</span>
          <div
            style={{
              height: H + 20,
              width: pillW,
              borderRadius: 32,
              background: color.white,
              border: `1px solid ${color.line}`,
              boxShadow: "0 28px 56px -16px rgba(14,20,36,0.18), 0 10px 20px -10px rgba(14,20,36,0.12)",
              overflow: "hidden",
              position: "relative",
              flexShrink: 0,
              ...blurSlide(frame, 8),
            }}
          >
            <div style={{ position: "absolute", left: PAD, top: 10, translate: `0 ${-pos * H}px` }}>
              {words.map((x, i) => {
                const d = Math.abs(i - pos);
                return (
                  <div key={x} style={{ ...wordStyle, height: H, display: "flex", alignItems: "center", color: color.blue, opacity: 1 - Math.min(1, d) * 0.85, filter: `blur(${Math.min(1, d) * 6}px)` }}>
                    {x}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div style={{ fontSize: V ? 38 : 44, fontWeight: 600, color: color.ink2, letterSpacing: "-0.01em", textAlign: "center", maxWidth: V ? 880 : undefined, ...blurSlide(frame, 22) }}>
          Every screen you'll see — designed by <span style={{ color: color.blue }}>me</span>.
        </div>
      </div>
    </Stage>
  );
};
