import React from "react";
import {
  Bell, Grid3X3, MessageSquare, MicOff, Phone as PhoneIcon, PhoneOff, Plus, User, Users, Video, Volume2,
} from "lucide-react";
import { fontStack } from "../../brand/fonts";

/**
 * Smartphone call screen (390×844 native). Someone (a new client) is calling Tarikul.
 * ring: 0..1 pulse phase while ringing · accepted: 0..1 ringing → in-call · secs: call timer.
 */
export const IncomingCall: React.FC<{
  readonly caller: string;
  readonly ring: number;
  readonly accepted: number;
  readonly secs: number;
  readonly acceptPress: number;
}> = ({ caller, ring, accepted, secs, acceptPress }) => {
  const mm = String(Math.floor(secs / 60)).padStart(2, "0");
  const ss = String(Math.floor(secs % 60)).padStart(2, "0");
  const inCall = accepted;
  const ringing = 1 - accepted;
  // avatar moves up & shrinks when the call connects
  const avTop = 200 - 90 * inCall;
  const avSize = 140 - 52 * inCall;
  const controls: [React.ElementType, string][] = [
    [MicOff, "mute"], [Grid3X3, "keypad"], [Volume2, "speaker"],
    [Plus, "add call"], [Video, "FaceTime"], [Users, "contacts"],
  ];
  return (
    <div
      style={{
        width: 390,
        height: 844,
        position: "relative",
        fontFamily: fontStack,
        color: "#fff",
        background: "radial-gradient(420px 380px at 50% 30%, #3B7BF5 0%, #1A47B8 45%, #0B1E55 100%)",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", top: 18, left: 30, right: 30, display: "flex", justifyContent: "space-between", fontSize: 15, fontWeight: 600 }}>
        <span>9:41</span>
        <span>●●● ▮</span>
      </div>

      {/* ringing pulses */}
      {[0, 1, 2].map((k) => {
        const p = (ring + k / 3) % 1;
        return (
          <div
            key={k}
            style={{
              position: "absolute", left: 125, top: 200, width: 140, height: 140, borderRadius: 999,
              border: "2px solid rgba(255,255,255,0.7)", scale: String(1 + p * 1.1), opacity: (1 - p) * 0.6 * ringing,
            }}
          />
        );
      })}

      {/* caller avatar (generic — the caller is a new client) */}
      <div
        style={{
          position: "absolute", left: 195 - avSize / 2, top: avTop, width: avSize, height: avSize, borderRadius: 999,
          background: "rgba(255,255,255,0.18)", border: "3px solid rgba(255,255,255,0.85)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}
      >
        <User size={avSize * 0.52} strokeWidth={1.6} />
      </div>

      {/* caller name + status / timer */}
      <div style={{ position: "absolute", top: 360 - 150 * inCall, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ fontSize: 32 - 2 * inCall, fontWeight: 700, letterSpacing: "-0.02em" }}>{caller}</div>
        <div style={{ position: "relative", height: 30, marginTop: 6 }}>
          <div style={{ position: "absolute", left: 0, right: 0, fontSize: 17, opacity: 0.8 * ringing }}>incoming call…</div>
          <div style={{ position: "absolute", left: 0, right: 0, fontSize: 24, fontWeight: 600, letterSpacing: "0.04em", opacity: inCall, fontVariantNumeric: "tabular-nums" }}>
            {mm}:{ss}
          </div>
        </div>
      </div>

      {/* ringing-only quick actions */}
      <div style={{ position: "absolute", top: 520, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 70, fontSize: 13, opacity: 0.85 * ringing }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}><Bell size={22} />Remind me</div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}><MessageSquare size={22} />Message</div>
      </div>

      {/* in-call controls grid */}
      <div style={{ position: "absolute", top: 360, left: 40, right: 40, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", rowGap: 26, opacity: inCall, translate: `0 ${(1 - inCall) * 30}px` }}>
        {controls.map(([Icon, label], i) => (
          <div key={label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, fontSize: 13 }}>
            <div style={{ width: 74, height: 74, borderRadius: 999, background: i === 2 ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.16)", color: i === 2 ? "#1A47B8" : "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon size={30} />
            </div>
            {label}
          </div>
        ))}
      </div>

      {/* bottom buttons: Decline + Accept while ringing → single End while in call */}
      <div style={{ position: "absolute", top: 640, left: 0, right: 0, height: 120 }}>
        <div style={{ position: "absolute", left: 85 - 40, width: 80, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, fontSize: 14, opacity: ringing }}>
          <div style={{ width: 78, height: 78, borderRadius: 999, background: "#F04438", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <PhoneOff size={32} />
          </div>
          Decline
        </div>
        <div
          style={{
            position: "absolute", left: 305 - 40 + (195 - 305) * inCall, width: 80, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, fontSize: 14,
          }}
        >
          <div
            style={{
              width: 78, height: 78, borderRadius: 999, background: inCall > 0.5 ? "#F04438" : "#22C55E",
              display: "flex", alignItems: "center", justifyContent: "center", scale: String(1 - 0.1 * acceptPress),
              rotate: `${135 * inCall}deg`, boxShadow: "0 10px 24px -8px rgba(0,0,0,0.4)",
            }}
          >
            <PhoneIcon size={32} fill="#fff" />
          </div>
          {inCall > 0.5 ? "End" : "Accept"}
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 10, left: "50%", translate: "-50% 0", width: 130, height: 5, borderRadius: 99, background: "rgba(255,255,255,0.8)" }} />
    </div>
  );
};
