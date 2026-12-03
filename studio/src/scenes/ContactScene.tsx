import React from "react";
import { AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Linkedin, Mail, MessageCircle, PhoneIncoming } from "lucide-react";
import { Cursor, pressAt } from "../brand/Cursor";
import { fontStack } from "../brand/fonts";
import { color, handles, profile } from "../brand/tokens";
import { blurSlide, ease, mix, prog } from "../lib/anim";
import { Phone } from "../ui/common/Chrome";
import { IncomingCall } from "../ui/common/IncomingCall";
import { useLayout } from "./common";

/**
 * Contact — paper "incoming call" theme.
 * A) "Have an idea?" → "I'll turn your vision into visuals." (centre)
 * B) one phone rings: a new client is calling Tarikul
 * C) the cursor accepts → in-call screen with running timer; his info lands beside the phone.
 */
const A_OUT = 78; // centre statement exits
const B_IN = 86; // phone + headline arrive
const ACCEPT = 192;
const INK = "#34363A";

export const ContactScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ---- phase A: centred statement
  const aOut = prog(frame, A_OUT, 12, ease.in);
  const line2 = ["I'll", "turn", "your", "vision", "into"];

  // ---- phase B: phone rings
  const bar = prog(frame, B_IN, 20, ease.inOut);
  const phoneIn = spring({ frame: frame - B_IN, fps, config: { damping: 200 } });
  let buzz = 0;
  for (const b of [B_IN + 24, B_IN + 54, B_IN + 84]) {
    if (frame >= b && frame < b + 12) buzz = Math.sin((frame - b) * 2.2) * 2.2 * (1 - (frame - b) / 12);
  }
  const ring = frame < ACCEPT ? ((frame - B_IN) / 36 + 10) % 1 : 0;

  // ---- phase C: call connected
  const accepted = prog(frame, ACCEPT + 2, 14, ease.inOut);
  const press = pressAt(frame, ACCEPT);
  const secs = Math.max(0, (frame - ACCEPT) / fps);

  // phone placement + Accept button position (rotated −5°)
  const { W, H, V } = useLayout();
  const s = V ? 0.78 : 1;
  const pL = V ? (W - 418 * s) / 2 : 1250;
  const pT = V ? 500 : 150;
  const tilt = V ? -3 : -5;
  const padX = V ? 70 : 120;
  const cx = pL + 209 * s;
  const cy = pT + 436 * s;
  const rx = (14 + 305) * s - 209 * s;
  const ry = (14 + 640 + 39) * s - 436 * s;
  const th = (tilt * Math.PI) / 180;
  const acceptPt = { x: cx + rx * Math.cos(th) - ry * Math.sin(th), y: cy + rx * Math.sin(th) + ry * Math.cos(th) };

  const rows: [React.ElementType, string, string][] = [
    [Linkedin, "LinkedIn", handles.linkedin.label],
    [Mail, "Email", handles.email.label],
    [MessageCircle, "WhatsApp", handles.whatsapp.label],
  ];

  return (
    <AbsoluteFill style={{ background: "#FFFFFF", fontFamily: fontStack, color: INK, overflow: "hidden" }}>
      {/* ===== A: the statement, centred ===== */}
      {frame < A_OUT + 14 ? (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 26, opacity: 1 - aOut, translate: `0 ${-40 * aOut}px`, filter: `blur(${10 * aOut}px)` }}>
          <div style={{ fontSize: V ? 64 : 76, fontWeight: 600, color: "#6B6E75", letterSpacing: "-0.02em", ...blurSlide(frame, 4) }}>Have an idea?</div>
          <div style={{ fontSize: V ? 92 : 118, fontWeight: 700, letterSpacing: "-0.04em", display: "flex", flexWrap: "wrap", justifyContent: "center", maxWidth: V ? 960 : undefined, columnGap: V ? 22 : 28, lineHeight: 1.08 }}>
            {line2.map((w, i) => (
              <span key={w} style={{ display: "inline-block", ...blurSlide(frame, 18 + i * 4) }}>{w}</span>
            ))}
            <span style={{ display: "inline-block", position: "relative", color: color.blue, ...blurSlide(frame, 38) }}>
              visuals.
              <span style={{ position: "absolute", left: 0, bottom: -4, height: 10, borderRadius: 5, width: `${prog(frame, 50, 16) * 100}%`, background: color.blue }} />
            </span>
          </div>
        </AbsoluteFill>
      ) : null}

      {/* ===== B/C ===== */}
      {frame >= B_IN - 2 ? (
        <>
          {/* Caller ID bar — tells the story */}
          <div
            style={{
              position: "absolute", left: padX, top: 70, width: (W - padX * 2) * bar, height: 66, border: `2px solid ${INK}`,
              borderRadius: 12, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "0 28px", boxSizing: "border-box", fontSize: 26, whiteSpace: "nowrap",
            }}
          >
            <span style={{ opacity: prog(frame, B_IN + 12, 10) }}>Caller ID</span>
            <span style={{ position: "relative", opacity: prog(frame, B_IN + 16, 10) }}>
              <span style={{ opacity: Math.max(0, 1 - accepted * 2) }}>Incoming · New client</span>
              <span style={{ position: "absolute", right: 0, opacity: Math.max(0, accepted * 2 - 1), color: color.blue, fontWeight: 600 }}>Connected</span>
            </span>
          </div>

          {/* headline kept small, top-left */}
          <div style={{ position: "absolute", left: padX, top: V ? 180 : 200, maxWidth: V ? W - padX * 2 : undefined }}>
            <div style={{ fontSize: 40, fontWeight: 600, color: "#6B6E75", ...blurSlide(frame, B_IN + 4) }}>Have an idea?</div>
            <div style={{ fontSize: V ? 58 : 68, fontWeight: 700, letterSpacing: "-0.03em", marginTop: 6, lineHeight: 1.1, ...blurSlide(frame, B_IN + 10) }}>
              I'll turn your vision into <span style={{ color: color.blue }}>visuals.</span>
            </div>
          </div>

          {/* while ringing: someone is calling */}
          <div
            style={{
              position: "absolute", left: V ? 0 : 124, right: V ? 0 : undefined, top: V ? pT + 872 * s + 50 : 490, display: "flex", justifyContent: V ? "center" : undefined, alignItems: "center", gap: 18, fontSize: 40, fontWeight: 600,
              ...blurSlide(frame, B_IN + 24), opacity: prog(frame, B_IN + 24, 14) * (1 - prog(frame, ACCEPT, 10)),
            }}
          >
            <div style={{ width: 66, height: 66, borderRadius: 999, background: "#22C55E", display: "flex", alignItems: "center", justifyContent: "center", scale: String(1 + 0.08 * Math.abs(Math.sin(frame / 6))) }}>
              <PhoneIncoming size={32} color="#fff" />
            </div>
            A new client is calling…
          </div>

          {/* after accept: Tarikul's info */}
          <div style={{ position: "absolute", left: V ? 90 : 120, top: V ? pT + 872 * s + 40 : 478 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 24, ...blurSlide(frame, ACCEPT + 10), opacity: prog(frame, ACCEPT + 10, 14) }}>
              <div style={{ width: 118, height: 118, borderRadius: 999, overflow: "hidden", background: "#D8E4FB", boxShadow: "0 14px 28px -12px rgba(14,20,36,0.3)", border: "4px solid #fff", position: "relative", flexShrink: 0 }}>
                {/* cut-out is 1000×1056; face centre ≈ (50%, 31%) → place it at the circle centre */}
                <Img src={staticFile("photo-tarikul-cutout.png")} style={{ position: "absolute", width: 200, height: 211, left: (110 - 200) / 2, top: 55 - 211 * 0.31 }} />
              </div>
              <div>
                <div style={{ fontSize: 50, fontWeight: 700, letterSpacing: "-0.02em" }}>{profile.name}</div>
                <div style={{ fontSize: 28, fontWeight: 500, color: "#6B6E75", marginTop: 2 }}>{profile.role}</div>
              </div>
            </div>
            <div style={{ marginTop: 34, display: "flex", flexDirection: "column", gap: 20 }}>
              {rows.map(([Icon, label, value], i) => {
                const t = prog(frame, ACCEPT + 22 + i * 6, 16);
                return (
                  <div key={label} style={{ display: "flex", alignItems: "center", gap: 22, opacity: t, translate: `${mix(-30, 0, t)}px 0` }}>
                    <div style={{ width: 62, height: 62, borderRadius: 16, background: color.white, boxShadow: "0 14px 28px -12px rgba(14,20,36,0.25), 0 4px 10px -6px rgba(14,20,36,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon size={30} color={color.blue} />
                    </div>
                    <div style={{ fontSize: 22, color: "#7A7D84", width: 130, fontWeight: 600 }}>{label}</div>
                    <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-0.01em" }}>{value}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* the one device */}
          <Phone scale={s} style={{ position: "absolute", left: pL, top: pT + mix(560, 0, phoneIn), rotate: `${tilt + buzz}deg` }}>
            <IncomingCall caller="New Client" ring={ring} accepted={accepted} secs={secs} acceptPress={press} />
          </Phone>

          <Cursor
            path={[
              { f: ACCEPT - 46, x: acceptPt.x + 60, y: H + 140 },
              { f: ACCEPT - 8, x: acceptPt.x, y: acceptPt.y },
              { f: ACCEPT + 16, x: acceptPt.x, y: acceptPt.y },
              { f: ACCEPT + 46, x: W - 80, y: H + 150 },
            ]}
            clicks={[ACCEPT]}
          />
        </>
      ) : null}
    </AbsoluteFill>
  );
};
