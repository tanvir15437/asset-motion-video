import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Linkedin, Mail, MessageCircle } from "lucide-react";
import { BrandCard } from "../brand/BrandCard";
import { Cursor, pressAt } from "../brand/Cursor";
import { Logo } from "../brand/Logo";
import { color, handles, profile } from "../brand/tokens";
import { blurSlide, ease, mix, prog } from "../lib/anim";
import { Stage } from "./common";

const CLICK = 104;

export const FollowScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rise = spring({ frame: frame - 2, fps, config: { damping: 200 } });
  const rows: [React.ElementType, string, string][] = [
    [Linkedin, "LinkedIn", handles.linkedin.label],
    [Mail, "Email", handles.email.label],
    [MessageCircle, "WhatsApp", handles.whatsapp.label],
  ];
  const cardW = 880;
  const cardL = (1920 - cardW) / 2;
  const cardT = 150;
  const btn = { x: 960, y: cardT + 690 };
  const press = pressAt(frame, CLICK);
  const pulse = prog(frame, CLICK, 14, ease.out) * (1 - prog(frame, CLICK + 14, 14));
  return (
    <Stage mode="night" glow="50% 55%">
      <BrandCard lift={1} style={{ position: "absolute", left: cardL, top: cardT + mix(80, 0, rise), width: cardW, opacity: rise, padding: "52px 64px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
          <Logo size={96} />
          <div>
            <div style={{ fontSize: 56, fontWeight: 700, color: color.ink, letterSpacing: "-0.03em" }}>{profile.name}</div>
            <div style={{ fontSize: 30, fontWeight: 500, color: color.ink2, marginTop: 4 }}>{profile.role}</div>
          </div>
        </div>
        <div style={{ height: 1, background: color.line, margin: "36px 0 18px" }} />
        {rows.map(([Icon, label, value], i) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: 22, padding: "16px 0", ...blurSlide(frame, 18 + i * 5) }}>
            <div style={{ width: 60, height: 60, borderRadius: 16, background: color.blue100, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon size={30} color={color.blue} />
            </div>
            <div style={{ fontSize: 22, color: color.ink3, width: 150, fontWeight: 600 }}>{label}</div>
            <div style={{ fontSize: 34, color: color.ink, fontWeight: 600, letterSpacing: "-0.01em" }}>{value}</div>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "center", marginTop: 30, ...blurSlide(frame, 36) }}>
          <div
            style={{
              background: press ? color.blueHover : color.blue,
              color: color.white,
              fontSize: 34,
              fontWeight: 700,
              borderRadius: 999,
              padding: "20px 56px",
              scale: String(1 - 0.06 * press + 0.04 * pulse),
              boxShadow: `0 20px 40px -14px rgba(43,111,240,${0.6 + 0.3 * pulse})`,
            }}
          >
            Contact me
          </div>
        </div>
      </BrandCard>
      <Cursor
        dark={false}
        path={[
          { f: 64, x: btn.x + 40, y: 1220 },
          { f: 96, x: btn.x + 20, y: btn.y + 6 },
          { f: 120, x: btn.x + 20, y: btn.y + 6 },
          { f: 146, x: 1760, y: 1220 },
        ]}
        clicks={[CLICK]}
      />
    </Stage>
  );
};
