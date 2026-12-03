import React from "react";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, BarChart3, Box, CheckCircle2, Eye, LayoutDashboard,
  Lock, Search, Settings, ShieldCheck, ShoppingBag, Store, Truck, Users, IdCard, CircleCheck, Download, CalendarDays, RotateCw,
} from "lucide-react";
import { Img, staticFile } from "remotion";
import { fontStack } from "../../brand/fonts";

export const ST = { orange: "#F2510F", navy: "#121A36", ink: "#10172A", ink2: "#5A6275", line: "#E7E9EE", bg: "#F6F7F9", green: "#16A34A" };

export const SiteLogo: React.FC<{ size?: number }> = ({ size = 30 }) => (
  <Img src={staticFile("logos/sitebari.svg")} style={{ height: size, width: size * (2145 / 489), display: "block" }} />
);

const steps: [string, string, React.ElementType][] = [
  ["Choose a store", "Template or landing page", Store],
  ["Name your website", "Set your website name", IdCard],
  ["You're all set", "Ready to see live store", CircleCheck],
];

const Onboard: React.FC<{ readonly step: number; readonly children: React.ReactNode; readonly next: string; readonly nextPress?: number }> = ({ step, children, next, nextPress = 0 }) => (
  <div style={{ width: 1440, height: 1024, display: "flex", fontFamily: fontStack, color: ST.ink, background: "#fff" }}>
    <div style={{ width: 260, background: ST.bg, padding: "36px 24px", position: "relative" }}>
      <SiteLogo />
      <div style={{ marginTop: 60, display: "flex", flexDirection: "column", gap: 44 }}>
        {steps.map(([t, s, Icon], i) => (
          <div key={t} style={{ display: "flex", gap: 14 }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: "#fff", border: `1px solid ${ST.line}`, display: "flex", alignItems: "center", justifyContent: "center", color: i < step ? ST.orange : ST.ink2 }}>
              <Icon size={19} />
            </div>
            <div>
              <div style={{ fontSize: 16, color: i < step ? ST.orange : i === step ? ST.ink : ST.ink2 }}>{t}</div>
              <div style={{ fontSize: 13, color: ST.ink2, marginTop: 3 }}>{s}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", bottom: 40, fontSize: 16, display: "flex", gap: 10, alignItems: "center" }}>
        <ArrowLeft size={16} /> Back to Website
      </div>
    </div>
    <div style={{ flex: 1, position: "relative", padding: "56px 48px 0" }}>
      <div style={{ display: "inline-block", fontSize: 16, color: ST.orange, background: "#FFF0EA", padding: "8px 18px", borderRadius: 99 }}>Step {step + 1} of 3</div>
      {children}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 96, borderTop: `1px solid ${ST.line}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 48px", background: "#fff" }}>
        <div style={{ border: `1px solid ${ST.line}`, borderRadius: 10, padding: "12px 22px", fontSize: 16, display: "flex", gap: 10, alignItems: "center" }}>
          <ArrowLeft size={16} /> Back
        </div>
        <div style={{ background: nextPress ? "#D8450B" : ST.orange, color: "#fff", borderRadius: 10, padding: "14px 24px", fontSize: 16, display: "flex", gap: 10, alignItems: "center", scale: String(1 - 0.06 * nextPress) }}>
          {next} <ArrowRight size={16} />
        </div>
      </div>
    </div>
  </div>
);

const thumbs = [
  ["Fashion", "Fashion Store", "linear-gradient(135deg,#F7D9C8,#E9B49A)"],
  ["Electronics", "Electronic Store", "linear-gradient(135deg,#1C2436,#3D4F73)"],
  ["Beauty", "Beauty Store", "linear-gradient(135deg,#DCE6FF,#9DB7F5)"],
  ["Lifestyle", "Aura", "linear-gradient(135deg,#2B2350,#5B4FA0)"],
  ["Food", "Fresh Market", "linear-gradient(135deg,#E2F3DA,#9ACF86)"],
  ["Home", "Nest Decor", "linear-gradient(135deg,#F3EBDD,#D7C29C)"],
] as const;

const MiniSite: React.FC<{ readonly dark: boolean }> = ({ dark }) => (
  <div style={{ position: "absolute", left: "16%", right: "16%", top: "18%", bottom: "12%", borderRadius: 8, background: dark ? "#0E1220" : "#fff", boxShadow: "0 12px 24px -10px rgba(0,0,0,0.4)", padding: 10, display: "flex", flexDirection: "column", gap: 6 }}>
    <div style={{ height: 6, width: "40%", borderRadius: 3, background: dark ? "#3A4360" : "#E3E6EC" }} />
    <div style={{ height: 12, width: "70%", borderRadius: 4, background: dark ? "#E7EAF3" : ST.ink, marginTop: 6 }} />
    <div style={{ height: 12, width: "50%", borderRadius: 4, background: dark ? "#E7EAF3" : ST.ink }} />
    <div style={{ display: "flex", gap: 6, marginTop: "auto" }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ flex: 1, height: 34, borderRadius: 5, background: dark ? "#252C44" : "#EEF0F4" }} />
      ))}
    </div>
  </div>
);

/** Step 1: choose a template. selected: index or -1. */
export const SiteStep1: React.FC<{ readonly selected: number; readonly nextPress?: number; readonly pick?: number }> = ({ selected, nextPress = 0, pick = 0 }) => (
  <Onboard step={0} next="Next : Set your Store Name" nextPress={nextPress}>
    <div style={{ fontSize: 44, fontWeight: 600, letterSpacing: "-0.03em", marginTop: 22 }}>Choose a template for your store</div>
    <div style={{ fontSize: 18, color: ST.ink2, marginTop: 10 }}>Select a template that matches your business. You can customize everything later.</div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22, marginTop: 28 }}>
      {thumbs.map(([cat, name, bg], i) => {
        const on = i === selected;
        return (
          <div key={name} style={{ border: `1.5px solid ${on ? ST.orange : ST.line}`, background: on ? "#FFF4EF" : "#fff", borderRadius: 16, padding: 14, scale: String(on ? 1 - 0.03 * pick : 1) }}>
            <div style={{ height: 196, borderRadius: 10, background: bg, position: "relative", overflow: "hidden" }}>
              <MiniSite dark={i === 1 || i === 3} />
              <div style={{ position: "absolute", right: 12, top: 12, width: 22, height: 22, borderRadius: 99, background: "#fff", border: on ? `6px solid ${ST.orange}` : "1.5px solid #D5D9E0", boxSizing: "border-box" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 12 }}>
              <div>
                <div style={{ fontSize: 14, color: ST.orange }}>{cat}</div>
                <div style={{ fontSize: 22, fontWeight: 600, marginTop: 2 }}>{name}</div>
              </div>
              <div style={{ border: `1px solid ${ST.line}`, borderRadius: 8, padding: "7px 12px", fontSize: 14, display: "flex", gap: 6, alignItems: "center", background: "#fff" }}>
                Preview <ArrowUpRight size={14} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </Onboard>
);

/** Step 2: name the store, live preview updates as you type. */
export const SiteStep2: React.FC<{ readonly name: string; readonly nextPress?: number; readonly ok?: number }> = ({ name, nextPress = 0, ok = 0 }) => {
  const sub = name.toLowerCase().replace(/[^a-z0-9]/g, "");
  return (
    <Onboard step={1} next="Next : Add your First Product" nextPress={nextPress}>
      <div style={{ fontSize: 44, fontWeight: 600, letterSpacing: "-0.03em", marginTop: 22 }}>Set your website name</div>
      <div style={{ fontSize: 18, color: ST.ink2, marginTop: 10 }}>Choose a name for your online store. This will be your store's address.</div>
      <div style={{ display: "flex", gap: 22, marginTop: 28 }}>
        <div style={{ width: 400, border: `1px solid ${ST.line}`, borderRadius: 16, padding: 24, height: 640 }}>
          <div style={{ fontSize: 17 }}>Store name</div>
          <div style={{ marginTop: 10, height: 54, border: `1.5px solid ${name ? ST.orange : ST.line}`, borderRadius: 10, display: "flex", alignItems: "center", padding: "0 16px", fontSize: 19 }}>
            {name}
            <span style={{ width: 2, height: 24, background: ST.ink, marginLeft: 2, opacity: name.length < 12 ? 1 : 0 }} />
          </div>
          <div style={{ fontSize: 17, marginTop: 28 }}>Choose your subdomain</div>
          <div style={{ marginTop: 10, height: 54, border: `1px solid ${ST.line}`, borderRadius: 10, display: "flex", overflow: "hidden", fontSize: 18 }}>
            <div style={{ flex: 1, display: "flex", alignItems: "center", padding: "0 16px" }}>{sub}</div>
            <div style={{ background: ST.bg, display: "flex", alignItems: "center", padding: "0 14px", color: ST.ink2 }}>.sitebari.com</div>
          </div>
          <div style={{ marginTop: 12, fontSize: 15, color: ST.ink2, display: "flex", gap: 8, alignItems: "center", opacity: ok }}>
            <CheckCircle2 size={18} color="#fff" fill={ST.green} /> Great! This subdomain is available.
          </div>
          <div style={{ marginTop: 250, background: "#EEF4FE", borderRadius: 12, padding: 18, display: "flex", gap: 12 }}>
            <ShieldCheck size={26} color="#2F6BE0" />
            <div>
              <div style={{ fontSize: 17, color: "#2F6BE0" }}>You can use a custom domain later</div>
              <div style={{ fontSize: 14, color: ST.ink2, marginTop: 4 }}>Connect your domain anytime from settings</div>
            </div>
          </div>
        </div>
        <div style={{ flex: 1, border: `1px solid ${ST.line}`, borderRadius: 16, padding: 20, height: 640, boxSizing: "border-box" }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div style={{ width: 38, height: 38, borderRadius: 99, background: "#FFF0EA", display: "flex", alignItems: "center", justifyContent: "center" }}><Eye size={18} color={ST.orange} /></div>
            <div>
              <div style={{ fontSize: 18 }}>Live preview</div>
              <div style={{ fontSize: 13, color: ST.ink2 }}>This is how your website address looks</div>
            </div>
          </div>
          <div style={{ marginTop: 16, border: `1px solid ${ST.line}`, borderRadius: 12, overflow: "hidden" }}>
            <div style={{ background: "#ECEEF2", padding: "10px 14px", display: "flex", gap: 8, alignItems: "center", fontSize: 14 }}>
              <div style={{ background: "#fff", borderRadius: 8, padding: "6px 12px", minWidth: 160 }}>{name || "New tab"}</div>
            </div>
            <div style={{ padding: "10px 14px", display: "flex", gap: 8, alignItems: "center", fontSize: 14, color: ST.ink2, borderBottom: `1px solid ${ST.line}` }}>
              <RotateCw size={14} /> <Lock size={13} /> https://{sub || "yourstore"}.sitebari.com
            </div>
            <div style={{ height: 230, background: "linear-gradient(120deg,#F5E6DA,#E7C3A8)", padding: "34px 30px", position: "relative" }}>
              <div style={{ fontSize: 13, color: "#8A5A3C", letterSpacing: "0.08em" }}>NEW COLLECTION</div>
              <div style={{ fontSize: 40, fontFamily: "Georgia, serif", color: "#4A2C1C", marginTop: 8, lineHeight: 1.1 }}>
                Timeless Elegance,
                <br />
                <i style={{ color: "#B5704A" }}>Made for You.</i>
              </div>
              <div style={{ position: "absolute", right: 30, top: 30, width: 200, height: 170, borderRadius: 14, background: "linear-gradient(135deg,#D9A584,#F2D6C2)" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-around", padding: "18px 10px", fontSize: 12, color: ST.ink2 }}>
              {["High Quality", "Warranty", "Free Shipping", "24/7 Support"].map((t) => (
                <div key={t} style={{ display: "flex", gap: 6, alignItems: "center" }}><Truck size={14} /> {t}</div>
              ))}
            </div>
            <div style={{ textAlign: "center", fontFamily: "Georgia, serif", fontSize: 20 }}>Categories</div>
            <div style={{ display: "flex", justifyContent: "center", gap: 14, padding: "14px 0 18px" }}>
              {[20, 45, 200, 330, 160, 260, 100].map((h) => (
                <div key={h} style={{ width: 54, height: 54, borderRadius: 99, background: `hsl(${h} 35% 82%)` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Onboard>
  );
};

/** Sitebari dashboard with KPI count-up (count 0..1) and order rows (rows 0..1). */
export const SiteDashboard: React.FC<{ readonly count?: number; readonly rows?: number }> = ({ count = 1, rows = 1 }) => {
  const nav: [string, React.ElementType][] = [
    ["Dashboard", LayoutDashboard], ["Order", ShoppingBag], ["Product", Box], ["Customer", Users], ["Analytics", BarChart3], ["Delivery", Truck], ["Manage Shop", Store], ["Settings", Settings],
  ];
  const kpis = [
    ["Today's Sales", 6254, "$", "+12% from yesterday", ST.green],
    ["Total Orders", 254, "", "35 new orders today", ST.orange],
    ["Customers", 1654, "", "↑ 34 new customers", ST.green],
    ["Total Products", 254, "", "12 added today", ST.green],
    ["Total Revenue", 26254, "$", "+12% from last month", ST.green],
  ] as const;
  const orders = [
    ["Linen Summer Dress", "$49.00", "Pending", "#FFF4E5", "#D97706"],
    ["Classic Denim Jacket", "$89.00", "Done", "#E7F7EC", ST.green],
    ["Silk Scarf — Rose", "$29.00", "Done", "#E7F7EC", ST.green],
    ["Leather Tote Bag", "$119.00", "Rejected", "#FDE8E8", "#E5484D"],
  ] as const;
  return (
    <div style={{ width: 1440, height: 1024, display: "flex", fontFamily: fontStack, color: ST.ink, background: "#fff" }}>
      <div style={{ width: 240, padding: "26px 18px", borderRight: `1px solid ${ST.line}` }}>
        <SiteLogo size={28} />
        <div style={{ marginTop: 24, height: 42, border: `1px solid ${ST.line}`, borderRadius: 10, display: "flex", alignItems: "center", gap: 8, padding: "0 12px", color: ST.ink2, fontSize: 15 }}>
          <Search size={16} /> Search...
        </div>
        <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 4 }}>
          {nav.map(([l, Icon], i) => (
            <div key={l} style={{ height: 42, borderRadius: 10, display: "flex", alignItems: "center", gap: 12, padding: "0 14px", fontSize: 16, background: i === 0 ? ST.navy : "transparent", color: i === 0 ? "#fff" : ST.ink }}>
              <Icon size={18} /> {l}
            </div>
          ))}
        </div>
      </div>
      <div style={{ flex: 1, padding: "30px 30px", background: "#FBFBFC" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg,#7C5CFF,#C084FC)", color: "#fff", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>N</div>
          <div style={{ fontSize: 30, fontWeight: 500 }}>Nova Fashion</div>
          <div style={{ flex: 1 }} />
          <div style={{ border: `1px solid ${ST.line}`, borderRadius: 10, padding: "10px 16px", fontSize: 15, display: "flex", gap: 8, alignItems: "center", background: "#fff" }}><CalendarDays size={16} /> Jan 2026 - Jun 2026</div>
          <div style={{ border: `1px solid ${ST.line}`, borderRadius: 10, padding: "10px 16px", fontSize: 15, display: "flex", gap: 8, alignItems: "center", background: "#fff" }}><Download size={16} /> Export</div>
        </div>
        <div style={{ marginTop: 22, background: "#fff", border: `1px solid ${ST.line}`, borderRadius: 16, padding: 24 }}>
          <div style={{ fontSize: 28, fontWeight: 600 }}>Overview</div>
          <div style={{ fontSize: 15, color: ST.ink2, marginTop: 4 }}>Monitor your sales, orders, customers and overall store performance.</div>
          <div style={{ display: "flex", gap: 14, marginTop: 20 }}>
            {kpis.map(([l, v, pre, sub, c]) => (
              <div key={l} style={{ flex: 1, border: `1px solid ${ST.line}`, borderRadius: 14, padding: 18 }}>
                <div style={{ fontSize: 15, color: ST.ink2 }}>{l}</div>
                <div style={{ fontSize: 32, fontWeight: 700, marginTop: 12, letterSpacing: "-0.02em" }}>
                  {pre}
                  {Math.round(v * count).toLocaleString("en-US")}
                </div>
                <div style={{ fontSize: 13, color: c, marginTop: 8 }}>{sub}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", gap: 18, marginTop: 20 }}>
          <div style={{ flex: 1.3, background: "#fff", border: `1px solid ${ST.line}`, borderRadius: 16, padding: 22 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, fontWeight: 500 }}>
              Recent Orders <span style={{ fontSize: 15, color: ST.orange }}>View All</span>
            </div>
            {orders.map(([n, p, s, bg, fg], i) => {
              const t = Math.max(0, Math.min(1, rows * orders.length - i));
              return (
                <div key={n} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 0", borderBottom: `1px solid ${ST.line}`, opacity: t, translate: `0 ${(1 - t) * 16}px` }}>
                  <div style={{ width: 44, height: 44, borderRadius: 10, background: `hsl(${20 + i * 70} 50% 85%)` }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 17 }}>{n}</div>
                    <div style={{ fontSize: 13, color: ST.ink2 }}>#53{48 + i}</div>
                  </div>
                  <div style={{ width: 110, fontSize: 17, fontWeight: 600 }}>{p}</div>
                  <div style={{ fontSize: 13, padding: "5px 12px", borderRadius: 8, background: bg, color: fg, width: 80, textAlign: "center" }}>{s}</div>
                </div>
              );
            })}
          </div>
          <div style={{ flex: 1, background: "#fff", border: `1px solid ${ST.line}`, borderRadius: 16, padding: 22 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, fontWeight: 500 }}>
              Top Products <span style={{ fontSize: 15, color: ST.orange }}>View All</span>
            </div>
            {["Linen Summer Dress", "Classic Denim Jacket", "Leather Tote Bag", "Silk Scarf"].map((n, i) => (
              <div key={n} style={{ display: "flex", gap: 14, alignItems: "center", padding: "14px 0", borderBottom: `1px solid ${ST.line}` }}>
                <div style={{ width: 52, height: 52, borderRadius: 12, background: `hsl(${10 + i * 80} 45% 86%)` }} />
                <div>
                  <div style={{ fontSize: 13, color: ST.ink2 }}>Fashion</div>
                  <div style={{ fontSize: 17 }}>{n}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
