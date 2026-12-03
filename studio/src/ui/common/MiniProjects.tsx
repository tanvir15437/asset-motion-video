import React from "react";
import { fontStack } from "../../brand/fonts";

/** Simplified rebuilt mini-versions of his other work (mosaic tiles). */
export type Mini = {
  name: string;
  tag: string;
  bg: string;
  accent: string;
  headline: string;
  dark?: boolean;
  kind: "web" | "dash" | "app";
};

export const minis: Mini[] = [
  { name: "Clyven", tag: "Agency website", bg: "#EEF3FF", accent: "#2563EB", headline: "We turn complex ideas into digital products", kind: "web" },
  { name: "BookDoc", tag: "Doctor appointments", bg: "#EAF4FB", accent: "#1F7AE0", headline: "Book a doctor anytime, anywhere", kind: "web" },
  { name: "Pulse LMS", tag: "Learning dashboard", bg: "#FFF8EE", accent: "#C47F1A", headline: "Overview", kind: "dash" },
  { name: "PizzaBOT", tag: "Self-service terminal", bg: "#123B2C", accent: "#4ADE80", headline: "Smart self-service terminals", dark: true, kind: "web" },
  { name: "Hungerly", tag: "Food delivery app", bg: "#FCE7F0", accent: "#E11D74", headline: "15% off lunch menu", kind: "app" },
  { name: "Teamora", tag: "Agency OS", bg: "#E7F6F1", accent: "#0F9D74", headline: "The operating system for modern agencies", kind: "web" },
  { name: "ServZen", tag: "Home services app", bg: "#E8F6F8", accent: "#1A8FA0", headline: "AC check-up & inspection", kind: "app" },
  { name: "SoftRide", tag: "Ride-sharing app", bg: "#E9F7F5", accent: "#14A38B", headline: "Choose your ride", kind: "app" },
  { name: "Nuvio", tag: "Channel integrations", bg: "#F3F4F8", accent: "#F2541B", headline: "Channel integration", kind: "dash" },
];

const bar = (w: string, c: string, h = 8): React.CSSProperties => ({ width: w, height: h, borderRadius: h, background: c });

export const MiniCard: React.FC<{ readonly m: Mini; readonly w: number; readonly h: number }> = ({ m, w, h }) => {
  const fg = m.dark ? "#fff" : "#141B2B";
  const sub = m.dark ? "rgba(255,255,255,0.35)" : "rgba(20,27,43,0.14)";
  return (
    <div style={{ width: w, height: h, background: m.bg, borderRadius: 20, overflow: "hidden", position: "relative", fontFamily: fontStack, boxShadow: "0 24px 48px -16px rgba(14,20,36,0.22), 0 8px 16px -8px rgba(14,20,36,0.12)" }}>
      {m.kind === "web" ? (
        <div style={{ position: "absolute", inset: "10% 8% 0", background: m.dark ? "#0B2A1F" : "#fff", borderRadius: "12px 12px 0 0", padding: 16 }}>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <div style={{ width: 14, height: 14, borderRadius: 4, background: m.accent }} />
            <div style={{ fontSize: 12, fontWeight: 700, color: fg }}>{m.name}</div>
            <div style={{ flex: 1 }} />
            <div style={bar("22%", sub, 6)} />
          </div>
          <div style={{ fontSize: 19, fontWeight: 700, color: fg, textAlign: "center", marginTop: 18, lineHeight: 1.15, padding: "0 6%" }}>{m.headline}</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 12 }}>
            <div style={{ ...bar("60px", m.accent, 20) }} />
            <div style={{ ...bar("60px", sub, 20) }} />
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{ flex: 1, height: 70, borderRadius: 8, background: m.dark ? "#16402F" : `${m.accent}22` }} />
            ))}
          </div>
        </div>
      ) : m.kind === "dash" ? (
        <div style={{ position: "absolute", inset: "10% 0 0 8%", background: "#fff", borderRadius: "12px 0 0 0", display: "flex" }}>
          <div style={{ width: "22%", borderRight: "1px solid #EEF0F3", padding: 12, display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: m.accent }}>{m.name}</div>
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} style={bar(i === 0 ? "90%" : "70%", i === 0 ? m.accent : "#E7E9EE", 7)} />
            ))}
          </div>
          <div style={{ flex: 1, padding: 14 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#141B2B" }}>{m.headline}</div>
            <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{ flex: 1, height: 44, borderRadius: 8, border: "1px solid #EEF0F3", padding: 6 }}>
                  <div style={bar("50%", "#E7E9EE", 5)} />
                  <div style={{ ...bar("70%", "#141B2B", 9), marginTop: 7 }} />
                </div>
              ))}
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 70, marginTop: 12 }}>
              {[40, 64, 30, 88, 52, 70].map((v, i) => (
                <div key={i} style={{ flex: 1, height: `${v}%`, borderRadius: 4, background: i === 3 ? m.accent : `${m.accent}33` }} />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div style={{ position: "absolute", left: "50%", top: "12%", translate: "-50% 0", width: "46%", height: "100%", background: "#fff", borderRadius: 22, border: "6px solid #11141C", padding: 10, boxSizing: "border-box" }}>
          <div style={{ height: 70, borderRadius: 10, background: m.accent, padding: 8, color: "#fff", fontSize: 11, fontWeight: 700 }}>{m.headline}</div>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ display: "flex", gap: 6, marginTop: 8, alignItems: "center" }}>
              <div style={{ width: 26, height: 26, borderRadius: 7, background: `${m.accent}33` }} />
              <div style={{ flex: 1 }}>
                <div style={bar("80%", "#141B2B", 6)} />
                <div style={{ ...bar("50%", "#E1E4EA", 5), marginTop: 4 }} />
              </div>
            </div>
          ))}
        </div>
      )}
      <div style={{ position: "absolute", left: 14, bottom: 14, background: "#fff", borderRadius: 99, padding: "6px 14px", fontSize: 15, fontWeight: 600, color: "#141B2B", boxShadow: "0 6px 14px -6px rgba(0,0,0,0.25)" }}>
        {m.name} <span style={{ fontWeight: 500, color: "#6A7284" }}>· {m.tag}</span>
      </div>
    </div>
  );
};
