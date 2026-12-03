import React from "react";
import { ArrowRight, ArrowUp, Bell, CalendarDays, ChevronDown, Search, User } from "lucide-react";
import { fontStack } from "../../brand/fonts";

// Grey wireframe of the Syncbari overview (Tarikul's reference). Same layout grid as SyncOverview.
const W = { dark: "#A3A3A3", mid: "#C7C7C7", light: "#DEDEDE", line: "#D6D6D6", text: "#2E2E2E", soft: "#F4F4F4" };

const Bar: React.FC<{ w: number; h?: number; c?: string; style?: React.CSSProperties }> = ({ w, h = 10, c = W.mid, style }) => (
  <div style={{ width: w, height: h, borderRadius: h, background: c, ...style }} />
);
const Box: React.FC<{ s?: number; c?: string; r?: number }> = ({ s = 22, c = W.mid, r = 6 }) => (
  <div style={{ width: s, height: s, borderRadius: r, background: c, flexShrink: 0 }} />
);
const card: React.CSSProperties = { border: `1.5px solid ${W.line}`, borderRadius: 16, background: "#fff", padding: 22, height: "100%", boxSizing: "border-box" };
const Drop: React.FC = () => (
  <div style={{ border: `1.5px solid ${W.line}`, borderRadius: 8, padding: "8px 12px", display: "flex", alignItems: "center", gap: 10, color: "#7A7A7A" }}>
    <CalendarDays size={18} /> <Bar w={62} h={8} /> <ChevronDown size={16} />
  </div>
);

const nav = [["Dashboard", "Inbox", "Leads", "Clients", "Projects", "Tasks", "Calendar"], ["Portfolio", "Invoices", "Payment", "Billing"], ["Team", "Settings", "Profile"]];
const groups = ["MAIN", "WORKS", "ADMINISTRATION"];
const pts = [30, 34, 52, 46, 60, 58, 84, 62, 50, 80, 82, 92, 68, 44];

export const SyncWire: React.FC = () => {
  const CW = 640;
  const CH = 210;
  const step = CW / (pts.length - 1);
  const xy = pts.map((v, i) => [i * step, CH - (v / 100) * CH] as const);
  let d = `M ${xy[0][0]} ${xy[0][1]}`;
  for (let i = 1; i < xy.length; i++) {
    const cx = (xy[i - 1][0] + xy[i][0]) / 2;
    d += ` C ${cx} ${xy[i - 1][1]}, ${cx} ${xy[i][1]}, ${xy[i][0]} ${xy[i][1]}`;
  }
  return (
    <div style={{ width: 1440, height: 1024, display: "flex", fontFamily: fontStack, color: W.text, background: "#fff" }}>
      <div style={{ width: 240, borderRight: `1.5px solid ${W.line}`, padding: "22px 18px", background: "#FBFBFB" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 26, fontWeight: 500 }}>
          <Box s={30} c={W.mid} r={8} /> syncbari
        </div>
        <div style={{ marginTop: 28, height: 40, border: `1.5px solid ${W.line}`, borderRadius: 10, display: "flex", alignItems: "center", gap: 10, padding: "0 12px", background: "#fff" }}>
          <Search size={16} color="#555" /> <Bar w={110} h={8} />
        </div>
        {nav.map((g, gi) => (
          <div key={gi} style={{ marginTop: 22 }}>
            <div style={{ fontSize: 12, letterSpacing: "0.04em", marginBottom: 8 }}>{groups[gi]}</div>
            {g.map((l, i) => (
              <div key={l} style={{ display: "flex", alignItems: "center", gap: 12, height: 38, padding: "0 12px", borderRadius: 10, fontSize: 15, background: gi === 0 && i === 0 ? "#ECECEC" : "transparent" }}>
                <Box s={18} c={gi === 0 && i === 0 ? W.dark : W.mid} r={4} /> {l}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ height: 72, borderBottom: `1.5px solid ${W.line}`, display: "flex", alignItems: "center", padding: "0 28px", gap: 14 }}>
          <Box s={22} c="#fff" r={5} />
          <div style={{ fontSize: 22, fontWeight: 500 }}>Good morning, Tarikul!</div>
          <div style={{ width: 22, height: 22, borderRadius: 99, background: W.light }} />
          <div style={{ flex: 1 }} />
          <div style={{ width: 40, height: 40, border: `1.5px solid ${W.line}`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}><Bell size={18} /></div>
          <div style={{ width: 40, height: 40, borderRadius: 8, background: W.light, display: "flex", alignItems: "center", justifyContent: "center" }}><User size={22} color="#9A9A9A" /></div>
        </div>
        <div style={{ flex: 1, position: "relative" }}>
          <div style={{ position: "absolute", inset: 24, display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ height: 150 }}>
              <div style={{ ...card, display: "flex", padding: "24px 8px" }}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={i} style={{ flex: 1, padding: "0 20px", borderLeft: i ? `1.5px solid ${W.line}` : "none", display: "flex", flexDirection: "column", gap: 16 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}><Box s={34} c={W.light} r={8} /><Bar w={80} h={9} /></div>
                    <Bar w={86} h={16} c={W.dark} />
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}><ArrowUp size={14} color="#8A8A8A" /><Bar w={86} h={8} c={W.light} /></div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", gap: 20, height: 320 }}>
              <div style={{ flex: 1.45 }}>
                <div style={card}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><Bar w={190} h={14} /><Drop /></div>
                  <svg width={CW} height={CH + 20} style={{ marginTop: 24, overflow: "visible" }}>
                    <path d={`${d} L ${CW} ${CH} L 0 ${CH} Z`} fill="#EFEFEF" />
                    <path d={d} fill="none" stroke="#8C8C8C" strokeWidth={3} />
                  </svg>
                </div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={card}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><Bar w={150} h={14} /><Drop /></div>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, marginTop: 10 }}><Bar w={80} h={16} c={W.dark} /><Bar w={120} h={8} c={W.light} /></div>
                  <div style={{ display: "flex", alignItems: "flex-end", gap: 14, height: 150, marginTop: 10 }}>
                    {[100, 72, 64, 30, 64].map((b, i) => (
                      <div key={i} style={{ flex: 1, height: `${b}%`, borderRadius: 10, background: i === 0 ? W.dark : W.light }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 20, height: 330 }}>
              <div style={{ flex: 1 }}>
                <div style={card}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><Bar w={160} h={14} /><Drop /></div>
                  <svg width={300} height={150} viewBox="0 0 300 170" style={{ display: "block", margin: "14px auto 0" }}>
                    {[[W.dark, 0, 0.42], [W.mid, 0.44, 0.7], [W.light, 0.72, 0.86], [W.mid, 0.88, 1]].map(([c, a, b], i) => {
                      const A = Math.PI * (1 - Number(a));
                      const B = Math.PI * (1 - Number(b));
                      const r = 120;
                      return <path key={i} d={`M ${150 + r * Math.cos(A)} ${150 - r * Math.sin(A)} A ${r} ${r} 0 0 1 ${150 + r * Math.cos(B)} ${150 - r * Math.sin(B)}`} stroke={String(c)} strokeWidth={34} fill="none" strokeLinecap="round" />;
                    })}
                    <rect x={110} y={118} width={80} height={16} rx={8} fill={W.dark} />
                  </svg>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 6 }}>
                    {[0, 1, 2, 3].map((i) => (
                      <div key={i} style={{ border: `1.5px solid ${W.line}`, borderRadius: 8, padding: "8px 12px", display: "flex", gap: 10, alignItems: "center" }}><Box s={12} c={W.dark} r={3} /><Bar w={110} h={8} /></div>
                    ))}
                  </div>
                </div>
              </div>
              <div style={{ flex: 1.6 }}>
                <div style={card}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}><Bar w={250} h={14} c={W.dark} /><div style={{ border: `1.5px solid ${W.line}`, borderRadius: 8, padding: "8px 14px" }}><Bar w={60} h={8} /></div></div>
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, padding: "13px 0", borderTop: `1.5px solid ${W.line}` }}>
                      <div style={{ width: 18, height: 18, border: "1.5px solid #9A9A9A", borderRadius: 4 }} />
                      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 7 }}><Bar w={200} h={9} /><Bar w={130} h={7} c={W.light} /></div>
                      <Bar w={64} h={8} />
                      <Bar w={70} h={24} c={W.light} />
                      <ArrowRight size={18} color="#555" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
