import React from "react";
import { Bell, BookOpen, Home, Library, MonitorPlay, Settings, Target } from "lucide-react";
import { fontStack } from "../../brand/fonts";

export const SSC = { blue: "#1D5FC8", ink: "#141B2B", ink2: "#6A7284", line: "#E6E9EF", soft: "#EAF1FC", red: "#E5484D" };

const TopBar: React.FC = () => (
  <>
    <div style={{ height: 50, display: "flex", alignItems: "flex-end", justifyContent: "space-between", padding: "0 26px 6px", fontSize: 15, fontWeight: 600 }}>
      <span>9:41</span>
      <span style={{ letterSpacing: 2 }}>▮▮▮</span>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 20px" }}>
      <div style={{ fontSize: 18, fontWeight: 700, color: SSC.blue }}>SSC Prep</div>
      <div style={{ flex: 1 }} />
      <div style={{ fontSize: 12, border: `1px solid ${SSC.line}`, borderRadius: 99, padding: "4px 10px" }}>Class 10</div>
      <div style={{ fontSize: 12, border: `1px solid ${SSC.line}`, borderRadius: 99, padding: "4px 10px" }}>EN</div>
      <Bell size={18} />
    </div>
  </>
);

const TabBar: React.FC<{ readonly active: number }> = ({ active }) => (
  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 82, borderTop: `1px solid ${SSC.line}`, background: "#fff", display: "flex", justifyContent: "space-around", paddingTop: 12 }}>
    {([["Home", Home], ["Study", BookOpen], ["Books", Library], ["Live", MonitorPlay], ["Settings", Settings]] as [string, React.ElementType][]).map(([l, Icon], i) => (
      <div key={l} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, fontSize: 11, color: i === active ? SSC.blue : SSC.ink2 }}>
        <Icon size={22} />
        {l}
      </div>
    ))}
  </div>
);

const Bar: React.FC<{ readonly p: number; readonly color?: string }> = ({ p, color = SSC.blue }) => (
  <div style={{ height: 7, borderRadius: 99, background: "#E4E9F2", overflow: "hidden" }}>
    <div style={{ width: `${p * 100}%`, height: "100%", background: color, borderRadius: 99 }} />
  </div>
);

/** fill 0..1 animates progress values. */
export const SscHome: React.FC<{ readonly fill?: number }> = ({ fill = 1 }) => (
  <div style={{ width: 390, height: 844, fontFamily: fontStack, color: SSC.ink, background: "#fff", position: "relative" }}>
    <TopBar />
    <div style={{ padding: "8px 20px", display: "flex", flexDirection: "column", gap: 10 }}>
      {[["Your preparation", 0.68], ["Self test score", 0.84], ["Revision marks", 0.82]].map(([l, v]) => (
        <div key={String(l)} style={{ background: SSC.soft, borderRadius: 12, padding: "12px 14px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
            <span style={{ color: SSC.ink2 }}>{l}</span>
            <b style={{ color: SSC.blue }}>{Math.round(Number(v) * 100 * fill)}%</b>
          </div>
          <div style={{ marginTop: 8 }}><Bar p={Number(v) * fill} /></div>
        </div>
      ))}
      <div style={{ fontSize: 18, fontWeight: 600, marginTop: 10 }}>What to study next</div>
      <div style={{ border: `1px solid ${SSC.line}`, borderRadius: 14, padding: 14 }}>
        <div style={{ fontSize: 12, color: SSC.ink2 }}>Math · Chapter 3</div>
        <div style={{ fontSize: 17, fontWeight: 600, marginTop: 4 }}>Algebraic Expressions</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, margin: "12px 0 6px" }}>
          <b>{Math.round(38 * fill)}%</b> <span style={{ color: SSC.red }}>High priority</span>
        </div>
        <Bar p={0.38 * fill} />
        <div style={{ marginTop: 12, background: SSC.soft, borderRadius: 10, padding: 10, fontSize: 13, display: "flex", gap: 8, alignItems: "center" }}>
          <Target size={18} color={SSC.blue} /> Focus on (a+b)² and sign mistakes.
        </div>
        <div style={{ marginTop: 12, background: SSC.blue, color: "#fff", borderRadius: 10, textAlign: "center", padding: "12px 0", fontSize: 15 }}>See study plan</div>
      </div>
    </div>
    <TabBar active={0} />
  </div>
);

/** chips 0..1 pop in; tap 0..1 press on Start Reading. */
export const SscStudy: React.FC<{ readonly chips?: number; readonly tap?: number }> = ({ chips = 1, tap = 0 }) => {
  const subjects = ["All", "Math", "Physics", "Chemistry", "English"];
  return (
    <div style={{ width: 390, height: 844, fontFamily: fontStack, color: SSC.ink, background: "#fff", position: "relative" }}>
      <TopBar />
      <div style={{ padding: "8px 20px" }}>
        <div style={{ fontSize: 20, fontWeight: 600 }}>What to study next</div>
        <div style={{ fontSize: 13, color: SSC.ink2, marginTop: 4 }}>Focus on the topics that need your attention most.</div>
        <div style={{ border: `1px solid ${SSC.line}`, borderRadius: 14, padding: 14, marginTop: 14 }}>
          <div style={{ fontSize: 11, color: SSC.blue, background: SSC.soft, display: "inline-block", padding: "3px 8px", borderRadius: 6 }}>Recommended</div>
          <div style={{ fontSize: 17, fontWeight: 600, marginTop: 8 }}>Algebraic Expressions</div>
          <div style={{ fontSize: 13, margin: "10px 0 6px" }}><b>38%</b> <span style={{ color: SSC.ink2 }}>topic score</span></div>
          <Bar p={0.38} />
          <div style={{ marginTop: 14, background: SSC.blue, color: "#fff", borderRadius: 10, textAlign: "center", padding: "12px 0", fontSize: 15, scale: String(1 - 0.05 * tap), filter: tap ? "brightness(0.88)" : "none" }}>Start Reading</div>
        </div>
        <div style={{ fontSize: 16, fontWeight: 600, marginTop: 18 }}>Choose your focus</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
          {subjects.map((s, i) => {
            const t = Math.max(0, Math.min(1, chips * subjects.length * 1.3 - i));
            return (
              <div key={s} style={{ fontSize: 13, padding: "7px 14px", borderRadius: 99, background: i === 0 ? SSC.blue : "#fff", color: i === 0 ? "#fff" : SSC.ink, border: `1px solid ${i === 0 ? SSC.blue : SSC.line}`, opacity: t, scale: String(0.7 + 0.3 * t) }}>
                {s}
              </div>
            );
          })}
        </div>
        {[["Motion", "Physics · Chapter 3", 0.45], ["Chemical Bonding", "Chemistry · Chapter 5", 0.52]].map(([t, s, p]) => (
          <div key={String(t)} style={{ borderBottom: `1px solid ${SSC.line}`, padding: "14px 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600 }}>{t}</div>
                <div style={{ fontSize: 12, color: SSC.ink2 }}>{s}</div>
              </div>
              <span style={{ fontSize: 11, color: SSC.red, background: "#FDE8E8", padding: "3px 8px", borderRadius: 6, height: "fit-content" }}>Weak</span>
            </div>
            <div style={{ marginTop: 10 }}><Bar p={Number(p) * chips} /></div>
          </div>
        ))}
      </div>
      <TabBar active={1} />
    </div>
  );
};
