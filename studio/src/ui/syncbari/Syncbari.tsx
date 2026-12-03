import React from "react";
import {
  Bell, Briefcase, Calendar, CreditCard, FileText, FolderOpen, Inbox, LayoutDashboard,
  Link2, MessagesSquare, Plus, Search, Settings, SlidersHorizontal, Send, User, Users,
  Wallet, ArrowRight, Receipt, PanelLeft,
} from "lucide-react";
import { Img, staticFile } from "remotion";
import { fontStack } from "../../brand/fonts";
import { Avatar, Region } from "../common/Chrome";

export const SB = {
  orange: "#F2541B",
  ink: "#141B2B",
  ink2: "#5B6475",
  line: "#E7E9EE",
  bg: "#F7F8FA",
  green: "#16A34A",
  red: "#E5484D",
};

const nav: [string, React.ElementType][][] = [
  [["Dashboard", LayoutDashboard], ["Inbox", Inbox], ["Leads", Link2], ["Clients", Users], ["Projects", FolderOpen], ["Tasks", FileText], ["Calendar", Calendar]],
  [["Portfolio", Briefcase], ["Invoices", Receipt], ["Payment", Wallet], ["Billing", CreditCard]],
  [["Team", Users], ["Settings", Settings], ["Profile", User]],
];
const groups = ["MAIN", "WORKS", "ADMINISTRATION"];

export const SyncLogo: React.FC<{ size?: number }> = ({ size = 30 }) => (
  <Img src={staticFile("logos/syncbari.svg")} style={{ height: size, width: size * (139 / 26), display: "block" }} />
);

export const SyncShell: React.FC<{
  readonly active: string;
  readonly children: React.ReactNode;
  readonly sideT?: number;
  readonly headT?: number;
  readonly sk?: boolean;
}> = ({ active, children, sideT = 1, headT = 1, sk = true }) => (
  <div style={{ width: 1440, height: 1024, display: "flex", fontFamily: fontStack, background: sk ? "#fff" : "transparent", color: SB.ink }}>
    <Region t={sideT} bars={9} skeleton={sk} style={{ width: 240, height: 1024, flexShrink: 0 }}>
      <div style={{ width: 240, height: 1024, borderRight: `1px solid ${SB.line}`, padding: "22px 18px" }}>
        <SyncLogo />
        <div style={{ marginTop: 28, height: 40, border: `1px solid ${SB.line}`, borderRadius: 10, display: "flex", alignItems: "center", gap: 8, padding: "0 12px", color: SB.ink2, fontSize: 15 }}>
          <Search size={16} /> Search here..
        </div>
        {nav.map((g, gi) => (
          <div key={gi} style={{ marginTop: 22 }}>
            <div style={{ fontSize: 12, color: SB.ink2, letterSpacing: "0.04em", marginBottom: 8 }}>{groups[gi]}</div>
            {g.map(([label, Icon]) => (
              <div
                key={label}
                style={{
                  display: "flex", alignItems: "center", gap: 12, height: 38, padding: "0 12px", borderRadius: 10,
                  fontSize: 15, color: label === active ? SB.ink : "#3D4555",
                  background: label === active ? "#F1F2F5" : "transparent", fontWeight: label === active ? 600 : 400,
                }}
              >
                <Icon size={17} strokeWidth={1.7} /> {label}
              </div>
            ))}
          </div>
        ))}
      </div>
    </Region>
    <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <Region t={headT} bars={1} skeleton={sk} style={{ height: 72, flexShrink: 0 }}>
        <div style={{ height: 72, borderBottom: `1px solid ${SB.line}`, display: "flex", alignItems: "center", padding: "0 28px", gap: 14 }}>
          <PanelLeft size={22} color={SB.ink2} />
          <div style={{ fontSize: 22, fontWeight: 500 }}>Good morning, Tarikul! ☀️</div>
          <div style={{ flex: 1 }} />
          <div style={{ width: 40, height: 40, border: `1px solid ${SB.line}`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Bell size={18} />
          </div>
          <Avatar name="Tarikul Islam" size={40} hue={220} />
        </div>
      </Region>
      <div style={{ flex: 1, position: "relative", background: sk ? "#fff" : "transparent" }}>{children}</div>
    </div>
  </div>
);

const card: React.CSSProperties = {
  border: `1px solid ${SB.line}`, borderRadius: 16, background: "#fff", padding: 22, height: "100%", boxSizing: "border-box",
};

const stats = [
  { label: "Total Leads", v: 180, d: "↓ 18%", up: false, hue: 265 },
  { label: "Total Clients", v: 180, d: "↑ 18%", up: true, hue: 40 },
  { label: "Active Projects", v: 20, d: "5 nearest deadline", up: false, hue: 12 },
  { label: "Total Revenue", v: 180000, d: "↑ 9%", up: true, hue: 205, money: true },
  { label: "Pending Invoices", v: 180, d: "↑ 25%", up: true, hue: 45 },
];

const revPts = [30, 34, 52, 46, 60, 58, 84, 62, 50, 80, 82, 92, 68, 44];

/** Syncbari overview. wf[i]: wireframe→final per region (0..1). */
export const SyncOverview: React.FC<{
  readonly wf?: number[]; // [side, head, stats, revenue, status, leads, tasks]
  readonly count?: number; // 0..1
  readonly draw?: number; // 0..1 chart/gauge draw
  readonly sk?: boolean; // draw built-in grey skeletons (false when a wireframe sits underneath)
}> = ({ wf = [1, 1, 1, 1, 1, 1, 1], count = 1, draw = 1, sk = true }) => {
  const W = 640;
  const H = 210;
  const step = W / (revPts.length - 1);
  const pts = revPts.map((v, i) => [i * step, H - (v / 100) * H] as const);
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const cx = (x0 + x1) / 2;
    d += ` C ${cx} ${y0}, ${cx} ${y1}, ${x1} ${y1}`;
  }
  const bars = [100, 72, 64, 22, 64];
  return (
    <SyncShell active="Dashboard" sideT={wf[0]} headT={wf[1]} sk={sk}>
      <div style={{ position: "absolute", inset: 24, display: "flex", flexDirection: "column", gap: 20 }}>
        <Region t={wf[2]} bars={2} skeleton={sk} style={{ height: 150 }}>
          <div style={{ ...card, display: "flex", padding: "20px 8px" }}>
            {stats.map((s, i) => (
              <div key={s.label} style={{ flex: 1, padding: "0 20px", borderLeft: i ? `1px solid ${SB.line}` : "none" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 16, color: SB.ink2 }}>
                  <div style={{ width: 34, height: 34, borderRadius: 99, background: `hsl(${s.hue} 80% 60%)` }} />
                  {s.label}
                </div>
                <div style={{ fontSize: 32, fontWeight: 600, marginTop: 14, letterSpacing: "-0.02em" }}>
                  {s.money ? "৳" : ""}
                  {Math.round(s.v * count).toLocaleString("en-US")}
                </div>
                <div style={{ fontSize: 14, marginTop: 6, color: s.up ? SB.green : SB.red }}>
                  {s.d} <span style={{ color: SB.ink2 }}>{i === 2 ? "" : "vs last month"}</span>
                </div>
              </div>
            ))}
          </div>
        </Region>
        <div style={{ display: "flex", gap: 20, height: 320 }}>
          <Region t={wf[3]} bars={4} skeleton={sk} style={{ flex: 1.45 }}>
            <div style={card}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, fontWeight: 500 }}>
                Revenue Overview
                <span style={{ fontSize: 14, border: `1px solid ${SB.line}`, borderRadius: 8, padding: "6px 12px", color: SB.ink2 }}>Monthly ▾</span>
              </div>
              <svg width={W} height={H + 20} style={{ marginTop: 24, overflow: "visible" }}>
                <defs>
                  <linearGradient id="sbfill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor={SB.orange} stopOpacity={0.22} />
                    <stop offset="1" stopColor={SB.orange} stopOpacity={0} />
                  </linearGradient>
                  <clipPath id="sbclip">
                    <rect x={0} y={-20} width={W * draw} height={H + 40} />
                  </clipPath>
                </defs>
                {Array.from({ length: 12 }).map((_, i) => (
                  <line key={i} x1={(i * W) / 11} x2={(i * W) / 11} y1={0} y2={H} stroke="#F0F1F4" />
                ))}
                <g clipPath="url(#sbclip)">
                  <path d={`${d} L ${W} ${H} L 0 ${H} Z`} fill="url(#sbfill)" />
                  <path d={d} fill="none" stroke={SB.orange} strokeWidth={3} />
                </g>
              </svg>
            </div>
          </Region>
          <Region t={wf[4]} bars={4} skeleton={sk} style={{ flex: 1 }}>
            <div style={card}>
              <div style={{ fontSize: 22, fontWeight: 500 }}>Project Status</div>
              <div style={{ textAlign: "center", fontSize: 30, fontWeight: 600, marginTop: 4 }}>{Math.round(56 * count)}</div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 14, height: 170, marginTop: 10 }}>
                {bars.map((b, i) => (
                  <div key={i} style={{ flex: 1, height: `${b * draw}%`, borderRadius: 10, background: i === 0 ? SB.orange : "linear-gradient(#FBD9CB, #FFF6F2)" }} />
                ))}
              </div>
              <div style={{ display: "flex", gap: 14, fontSize: 12, color: SB.ink2, marginTop: 8 }}>
                {["In Progress", "Planning", "On Hold", "In Review", "Done"].map((l) => (
                  <div key={l} style={{ flex: 1, textAlign: "center" }}>{l}</div>
                ))}
              </div>
            </div>
          </Region>
        </div>
        <div style={{ display: "flex", gap: 20, height: 330 }}>
          <Region t={wf[5]} bars={4} skeleton={sk} style={{ flex: 1 }}>
            <div style={card}>
              <div style={{ fontSize: 22, fontWeight: 500 }}>Lead Sources</div>
              <svg width={300} height={170} viewBox="0 0 300 170" style={{ display: "block", margin: "22px auto 0" }}>
                {[
                  ["#F2541B", 0, 0.42],
                  ["#0F6B57", 0.44, 0.7],
                  ["#F59B2B", 0.72, 0.86],
                  ["#3B5BF5", 0.88, 1],
                ].map(([c, a, b], i) => {
                  const A = Math.PI * (1 - Number(a) * draw);
                  const B = Math.PI * (1 - Number(b) * draw);
                  const r = 120;
                  const x1 = 150 + r * Math.cos(A);
                  const y1 = 150 - r * Math.sin(A);
                  const x2 = 150 + r * Math.cos(B);
                  const y2 = 150 - r * Math.sin(B);
                  return (
                    <path key={i} d={`M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`} stroke={String(c)} strokeWidth={34} fill="none" strokeLinecap="round" />
                  );
                })}
                <text x={150} y={140} textAnchor="middle" fontSize={40} fontWeight={600} fill={SB.ink} fontFamily={fontStack}>
                  {Math.round(1248 * count)}
                </text>
              </svg>
            </div>
          </Region>
          <Region t={wf[6]} bars={5} skeleton={sk} style={{ flex: 1.6 }}>
            <div style={card}>
              <div style={{ fontSize: 22, fontWeight: 500, marginBottom: 12 }}>My Tasks</div>
              {[
                ["Design home page for Nova LLC", "High", "#FDE8E8", SB.red],
                ["Design Brightline website", "Medium", "#FEF3D7", "#C98A04"],
                ["Orbit Labs complete website", "Normal", "#E3F6E9", SB.green],
                ["Onboarding flow redesign", "High", "#FDE8E8", SB.red],
              ].map(([t, p, bg, fg]) => (
                <div key={t} style={{ display: "flex", alignItems: "center", padding: "13px 0", borderBottom: `1px solid ${SB.line}`, fontSize: 17 }}>
                  <div style={{ flex: 1 }}>{t}</div>
                  <div style={{ fontSize: 14, color: SB.ink2, marginRight: 18 }}>Due in 2 h</div>
                  <div style={{ fontSize: 14, padding: "4px 12px", borderRadius: 8, background: bg, color: fg, width: 64, textAlign: "center" }}>{p}</div>
                  <ArrowRight size={16} style={{ marginLeft: 16, color: SB.ink2 }} />
                </div>
              ))}
            </div>
          </Region>
        </div>
      </div>
    </SyncShell>
  );
};

const people = ["Rafi Ahmed", "Maya Chowdhury", "Omar Faisal", "Lina Sarkar", "Imran Kabir", "Tania Akter"];

/** Inbox: msgT 0..1 animates a new incoming message; replyChars types a reply. */
export const SyncInbox: React.FC<{ readonly msgT?: number; readonly reply?: string }> = ({ msgT = 1, reply = "" }) => {
  const bubble = (mine: boolean, text: string, extra?: React.CSSProperties) => (
    <div
      style={{
        alignSelf: mine ? "flex-end" : "flex-start", maxWidth: 440, padding: "16px 20px", borderRadius: 16, fontSize: 17, lineHeight: 1.45,
        background: mine ? "#E4EDFD" : "#fff", border: `1px solid ${mine ? "#C9DAFB" : SB.line}`, ...extra,
      }}
    >
      {text}
    </div>
  );
  return (
    <SyncShell active="Inbox">
      <div style={{ position: "absolute", inset: 22, background: SB.bg, borderRadius: 18, display: "flex", gap: 16, padding: 16 }}>
        <div style={{ width: 300, background: "#fff", borderRadius: 14, padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, fontWeight: 500 }}>
            Inbox <SlidersHorizontal size={20} />
          </div>
          <div style={{ display: "flex", gap: 8, margin: "18px 0", fontSize: 13 }}>
            {["All (120)", "Unread (8)", "Favourite"].map((c, i) => (
              <div key={c} style={{ padding: "6px 10px", borderRadius: 8, border: `1px solid ${i ? SB.line : "#C9DAFB"}`, background: i ? "#fff" : "#E4EDFD" }}>{c}</div>
            ))}
          </div>
          {people.map((p, i) => (
            <div key={p} style={{ display: "flex", gap: 12, padding: "12px 10px", borderRadius: 12, background: i === 0 ? "#EEF4FE" : "transparent" }}>
              <Avatar name={p} size={44} hue={(i * 57) % 360} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 16, fontWeight: 500 }}>{p}</div>
                <div style={{ fontSize: 13, color: SB.ink2, marginTop: 3 }}>Hi, I need a website for my…</div>
              </div>
              {i < 3 ? <div style={{ width: 20, height: 20, borderRadius: 99, background: SB.orange, color: "#fff", fontSize: 11, display: "flex", alignItems: "center", justifyContent: "center" }}>2</div> : null}
            </div>
          ))}
        </div>
        <div style={{ flex: 1, background: "#fff", borderRadius: 14, display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: 18, borderBottom: `1px solid ${SB.line}` }}>
            <Avatar name="Rafi Ahmed" size={44} />
            <div>
              <div style={{ fontSize: 17, fontWeight: 500 }}>Rafi Ahmed</div>
              <div style={{ fontSize: 13, color: SB.ink2 }}>via WhatsApp · online</div>
            </div>
          </div>
          <div style={{ flex: 1, padding: 22, display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ alignSelf: "center", fontSize: 13, color: SB.ink2, border: `1px solid ${SB.line}`, borderRadius: 99, padding: "5px 14px" }}>Today</div>
            {bubble(false, "Hello! I need a design for my brand — logo and packaging. Can you share details?")}
            {bubble(true, "Hi Rafi! We offer logo, label and packaging design. Which one do you need first?")}
            {bubble(false, "Logo first, then packaging. What's the timeline?", {
              opacity: msgT, translate: `0 ${(1 - msgT) * 30}px`, scale: String(0.94 + 0.06 * msgT),
            })}
          </div>
          <div style={{ margin: 16, height: 54, border: `1px solid ${SB.line}`, borderRadius: 12, display: "flex", alignItems: "center", padding: "0 16px", fontSize: 16, color: reply ? SB.ink : SB.ink2, gap: 10 }}>
            <Plus size={18} />
            <div style={{ flex: 1 }}>{reply || "Write your message"}</div>
            <Send size={20} color={SB.orange} />
          </div>
        </div>
        <div style={{ width: 280, background: "#fff", borderRadius: 14, padding: 22 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, padding: 18, background: SB.bg, borderRadius: 14 }}>
            <Avatar name="Rafi Ahmed" size={72} />
            <div style={{ fontSize: 20, fontWeight: 500 }}>Rafi Ahmed</div>
            <div style={{ fontSize: 13, color: SB.ink2 }}>Lead · Brand design</div>
          </div>
          <div style={{ fontSize: 18, fontWeight: 500, margin: "22px 0 12px" }}>Quick actions</div>
          {["Create lead", "Assign to me", "Add notes", "Send portfolio"].map((a) => (
            <div key={a} style={{ border: `1px solid ${SB.line}`, borderRadius: 10, padding: "11px 14px", fontSize: 15, marginBottom: 10, display: "flex", alignItems: "center", gap: 10 }}>
              <MessagesSquare size={16} /> {a}
            </div>
          ))}
        </div>
      </div>
    </SyncShell>
  );
};

/** Kanban: drag 0..1 moves the first To-Do card into In Progress. */
export const SyncTasks: React.FC<{ readonly drag?: number; readonly lift?: number }> = ({ drag = 0, lift = 0 }) => {
  const cols = ["To Do", "In Progress", "In Review", "Completed"];
  const colW = 262;
  const gap = 18;
  const taskCard = (title: string, who: boolean, style?: React.CSSProperties) => (
    <div style={{ background: "#fff", border: `1px solid ${SB.line}`, borderRadius: 12, padding: 16, ...style }}>
      <div style={{ fontSize: 16, fontWeight: 500 }}>{title}</div>
      <div style={{ fontSize: 12, color: SB.ink2, marginTop: 12 }}>Due date</div>
      <div style={{ fontSize: 14, marginTop: 2 }}>30 Aug, 2026</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12, paddingTop: 10, borderTop: `1px solid ${SB.line}` }}>
        <span style={{ fontSize: 12, padding: "3px 10px", borderRadius: 99, background: "#FDE8E8", color: SB.red }}>High</span>
        {who ? <Avatar name="Tarikul Islam" size={28} hue={220} /> : <User size={20} color={SB.ink2} />}
      </div>
    </div>
  );
  const items: [string, string, boolean][][] = [
    [["Setup React project", "", false]],
    [["Product listing page", "", true]],
    [["Integrate API", "", false]],
    [["Payment gateway", "", false]],
  ];
  return (
    <SyncShell active="Projects">
      <div style={{ position: "absolute", inset: 28 }}>
        <div style={{ fontSize: 14, color: SB.ink2 }}>All projects › Project Details</div>
        <div style={{ fontSize: 28, fontWeight: 500, marginTop: 12 }}>E-Commerce Platform Development</div>
        <div style={{ display: "flex", gap: 6, marginTop: 18, background: "#F1F2F5", borderRadius: 99, padding: 5, width: "fit-content", fontSize: 15 }}>
          {["Overview", "Deliverable", "Tasks", "Invoices", "Payments", "Files"].map((t) => (
            <div key={t} style={{ padding: "8px 18px", borderRadius: 99, background: t === "Tasks" ? "#fff" : "transparent", color: t === "Tasks" ? SB.ink : SB.ink2 }}>{t}</div>
          ))}
        </div>
        <div style={{ marginTop: 22, border: `1px solid ${SB.line}`, borderRadius: 16, padding: 22, position: "relative", height: 560 }}>
          <div style={{ fontSize: 22, fontWeight: 500, marginBottom: 18 }}>Tasks</div>
          <div style={{ display: "flex", gap }}>
            {cols.map((c, ci) => (
              <div key={c} style={{ width: colW, background: SB.bg, borderRadius: 14, padding: 10, minHeight: 360 }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 15, padding: "4px 6px 10px" }}>
                  {c}
                  <span style={{ background: "#fff", borderRadius: 99, padding: "1px 8px", fontSize: 13 }}>
                    {ci === 0 ? (drag > 0.5 ? 1 : 2) : ci === 1 ? (drag > 0.5 ? 2 : 1) : 1}
                  </span>
                </div>
                {ci === 1 && drag >= 1 ? taskCard("UI/UX design for homepage", true, { marginBottom: 10 }) : null}
                {ci === 0 ? <div style={{ height: 152 * (1 - Math.min(1, drag * 1.4)), marginBottom: drag > 0.7 ? 0 : 10 }} /> : null}
                {items[ci].map(([t, , who]) => (
                  <div key={t}>{taskCard(t, who)}</div>
                ))}
                {ci === 1 && drag > 0 && drag < 1 ? <div style={{ height: 152 * drag, marginTop: 10, border: "2px dashed #C9D0DC", borderRadius: 12 }} /> : null}
                <div style={{ fontSize: 14, color: SB.ink2, padding: "12px 6px 0" }}>+ Create</div>
              </div>
            ))}
          </div>
          {drag < 1 ? (
            <div
              style={{
                position: "absolute", left: 32 + (colW + gap) * drag, top: 114 - 26 * Math.sin(drag * Math.PI), width: colW - 20,
                rotate: `${3 * Math.sin(drag * Math.PI)}deg`,
                filter: lift > 0 ? `drop-shadow(0 ${18 * lift}px ${24 * lift}px rgba(20,27,43,${0.22 * lift}))` : "none",
                scale: String(1 + 0.04 * lift),
              }}
            >
              {taskCard("UI/UX design for homepage", true)}
            </div>
          ) : null}
        </div>
      </div>
    </SyncShell>
  );
};
