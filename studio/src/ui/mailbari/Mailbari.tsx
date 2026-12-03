import React from "react";
import {
  AlertCircle, Bold, ChevronDown, FileText, HelpCircle, Inbox, Italic, Link, Maximize2, Menu, Minus,
  Paperclip, Pencil, Search, Send, Settings, Smile, Star, Trash2, Underline, X, Grid3X3,
} from "lucide-react";
import { Img, staticFile } from "remotion";
import { fontStack } from "../../brand/fonts";
import { Avatar } from "../common/Chrome";

export const MB = { orange: "#FF5513", navy: "#0F1B2D", navy2: "#1D2A40", ink: "#141B2B", ink2: "#5B6475", line: "#ECEDF1" };

const mails = [
  ["Figma", "2 new comments in MailBari", "12:12 PM", true],
  ["Brightline Studio", "Proposal for the website revamp", "10:45 AM", false],
  ["Orbit Labs", "Invoice #INV-2041 is ready", "Yesterday", true],
  ["Jitter", "Update to our Terms & Privacy Policy", "July 12", false],
  ["Nova Fashion", "Your order has been shipped", "July 10", true],
  ["Pixel Bay", "Welcome to Pixel Bay — get started", "July 10", false],
  ["Stripe", "Payment received for transaction", "July 9", false],
  ["Figma", "Rafi mentioned you in MailBari", "July 8", false],
  ["Canva", "Your design is ready to share", "July 8", false],
  ["Notion", "Weekly digest: 4 updates", "July 7", false],
  ["Linear", "3 issues assigned to you", "July 7", false],
] as const;

export const MailLogo: React.FC<{ white?: boolean; h?: number }> = ({ white = true, h = 30 }) => (
  <Img src={staticFile(white ? "logos/mailbari-white.svg" : "logos/mailbari.svg")} style={{ height: h, width: h * (4681 / 825), display: "block" }} />
);

/**
 * rows: 0..1 inbox rows drop in. composeT: 0..1 compose modal opens.
 * to/subject/body: typed text. composePress/sendPress: 0..1 press states.
 */
export const MailInbox: React.FC<{
  readonly rows?: number;
  readonly composeT?: number;
  readonly composePress?: number;
  readonly to?: string;
  readonly subject?: string;
  readonly body?: string;
  readonly sendPress?: number;
  readonly sent?: number;
}> = ({ rows = 1, composeT = 0, composePress = 0, to = "", subject = "", body = "", sendPress = 0, sent = 0 }) => {
  const side: [string, React.ElementType, string][] = [
    ["Inbox", Inbox, "19"], ["Starred", Star, ""], ["Sent", Send, ""], ["Drafts", FileText, "2"], ["Spam", AlertCircle, "2"], ["Trash", Trash2, ""],
  ];
  return (
    <div style={{ width: 1440, height: 1024, display: "flex", fontFamily: fontStack, color: MB.ink, background: "#fff", position: "relative" }}>
      <div style={{ width: 250, background: MB.navy, padding: "24px 18px", color: "#fff" }}>
        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <Menu size={22} /> <MailLogo />
        </div>
        <div style={{ marginTop: 30, background: MB.orange, borderRadius: 10, height: 50, display: "flex", alignItems: "center", gap: 10, padding: "0 18px", fontSize: 17, scale: String(1 - 0.06 * composePress), filter: composePress ? "brightness(0.9)" : "none" }}>
          <Pencil size={18} /> Compose Email
        </div>
        <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 4 }}>
          {side.map(([l, Icon, n], i) => (
            <div key={l} style={{ height: 46, borderRadius: 10, display: "flex", alignItems: "center", gap: 14, padding: "0 14px", fontSize: 17, background: i === 0 ? MB.navy2 : "transparent" }}>
              <Icon size={19} /> <span style={{ flex: 1 }}>{l}</span> <span style={{ fontSize: 14, opacity: 0.8 }}>{n}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ height: 76, display: "flex", alignItems: "center", padding: "0 28px", gap: 16, borderBottom: `1px solid ${MB.line}` }}>
          <div style={{ width: 380, height: 46, border: `1px solid ${MB.line}`, borderRadius: 10, display: "flex", alignItems: "center", gap: 10, padding: "0 16px", color: MB.ink2, fontSize: 16 }}>
            <Search size={18} /> Search mail
          </div>
          <div style={{ flex: 1 }} />
          <HelpCircle size={22} color={MB.ink2} /> <Settings size={22} color={MB.ink2} /> <Grid3X3 size={22} color={MB.ink2} />
          <Avatar name="Nadia Rahman" size={40} hue={20} />
        </div>
        <div style={{ height: 56, display: "flex", alignItems: "center", padding: "0 30px", gap: 18, color: MB.ink2, fontSize: 15 }}>
          <div style={{ width: 18, height: 18, border: "1.5px solid #BFC4CE", borderRadius: 4 }} />
          <span style={{ flex: 1 }} />1 - 30 of 211
        </div>
        {mails.map(([from, sub, time, bold], i) => {
          const t = Math.max(0, Math.min(1, rows * mails.length * 1.2 - i));
          return (
            <div
              key={i}
              style={{
                height: 58, display: "flex", alignItems: "center", gap: 18, padding: "0 30px", borderTop: `1px solid ${MB.line}`, fontSize: 17,
                background: bold ? "#FFF8F4" : "#fff", opacity: t, translate: `0 ${(1 - t) * -24}px`,
                fontWeight: bold ? 600 : 400,
              }}
            >
              <div style={{ width: 18, height: 18, border: "1.5px solid #BFC4CE", borderRadius: 4 }} />
              <Star size={18} color={i % 3 === 1 ? MB.orange : "#C3C8D1"} fill={i % 3 === 1 ? MB.orange : "none"} />
              <div style={{ width: 240 }}>{from}</div>
              <div style={{ flex: 1, fontWeight: 400 }}>{sub}</div>
              <div style={{ fontSize: 14, color: MB.ink2, fontWeight: 400 }}>{time}</div>
            </div>
          );
        })}
      </div>
      {composeT > 0 ? (
        <div
          style={{
            position: "absolute", right: 30, bottom: 30, width: 640, height: 600, background: "#fff", borderRadius: 16,
            boxShadow: "0 40px 80px -20px rgba(15,27,45,0.35), 0 12px 24px -10px rgba(15,27,45,0.2)", border: `1px solid ${MB.line}`,
            opacity: composeT * (1 - sent), translate: `0 ${(1 - composeT) * 60 + sent * 40}px`, scale: String(0.96 + 0.04 * composeT),
            display: "flex", flexDirection: "column", overflow: "hidden",
          }}
        >
          <div style={{ height: 64, background: "#F7F7F9", display: "flex", alignItems: "center", padding: "0 24px", fontSize: 21, fontWeight: 500, gap: 18 }}>
            <span style={{ flex: 1 }}>New Email</span> <Minus size={20} /> <Maximize2 size={18} /> <X size={20} />
          </div>
          {[
            ["From", "Nadia Rahman <nadia@novastudio.com>"],
            ["To", to],
            ["Subject", subject],
          ].map(([k, v], i) => (
            <div key={k} style={{ height: 58, margin: "0 24px", borderBottom: `1px solid ${MB.line}`, display: "flex", alignItems: "center", gap: 20, fontSize: 17 }}>
              <span style={{ width: 70, color: MB.ink2 }}>{k}{i === 1 ? <ChevronDown size={14} /> : null}</span>
              <span style={{ color: v ? MB.ink : "#A8AEBA" }}>{v || (i === 1 ? "Add recipients…" : "Write a subject…")}</span>
            </div>
          ))}
          <div style={{ flex: 1, padding: "22px 24px", fontSize: 18, lineHeight: 1.55, color: body ? MB.ink : "#A8AEBA", whiteSpace: "pre-wrap" }}>{body || "Write your message…"}</div>
          <div style={{ margin: "0 24px", padding: "10px 14px", background: "#F7F7F9", borderRadius: 10, display: "flex", gap: 22, color: MB.ink2 }}>
            <Bold size={20} /> <Italic size={20} /> <Underline size={20} /> <Link size={20} /> <Smile size={20} /> <Paperclip size={20} />
          </div>
          <div style={{ padding: "16px 24px 22px", display: "flex", alignItems: "center" }}>
            <div style={{ background: MB.orange, color: "#fff", borderRadius: 10, padding: "12px 26px", fontSize: 17, display: "flex", gap: 10, alignItems: "center", scale: String(1 - 0.06 * sendPress), filter: sendPress ? "brightness(0.9)" : "none" }}>
              Send <Send size={17} />
            </div>
            <span style={{ flex: 1 }} />
            <Trash2 size={20} color={MB.ink2} />
          </div>
        </div>
      ) : null}
    </div>
  );
};
