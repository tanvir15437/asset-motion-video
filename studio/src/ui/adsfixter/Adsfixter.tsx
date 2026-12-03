import React from "react";
import { Img, staticFile } from "remotion";
import { Video } from "@remotion/media";
import { ArrowRight, ChevronDown, FileText } from "lucide-react";
import { fontStack } from "../../brand/fonts";
import { blurSlide, ease, mix, prog } from "../../lib/anim";

export const AF = { orange: "#F74608", ink: "#10231F", ink2: "#5E6663", line: "#E6E8E7" };


/**
 * Rebuilt adsfixter.com page (hero + tools section). `frame` drives the build-in,
 * `scroll` (px, native) moves the page. Photos/tool logos are image content inside the page.
 */
export const AdsfixterPage: React.FC<{ readonly frame: number; readonly scroll: number }> = ({ frame, scroll }) => {
  const headline = [["Software.", "Strategy.", "Growth."], ["Everything", "Your", "Business", "Needs."]];
  let wi = 0;
  const toolDelays = [0, 7, 13, 18, 22, 26, 29, 32, 35, 37, 39, 41, 43];
  const toolsStart = 168;
  return (
    <div style={{ width: 1440, height: 1024, overflow: "hidden", background: "#fff", fontFamily: fontStack, color: AF.ink }}>
      <div style={{ translate: `0 ${-scroll}px` }}>
        {/* ---------- HERO ---------- */}
        <div style={{ height: 1000, position: "relative" }}>
          <div style={{ height: 96, display: "flex", alignItems: "center", padding: "0 64px", gap: 34, fontSize: 18, ...blurSlide(frame, 2, 14) }}>
            <Img src={staticFile("logos/adsfixter.svg")} style={{ height: 32, width: 32 * (970 / 143) }} />
            <div style={{ flex: 1 }} />
            {["Products", "Services", "Resources"].map((m) => (
              <span key={m} style={{ display: "flex", alignItems: "center", gap: 6 }}>{m} <ChevronDown size={16} /></span>
            ))}
            <span>Career</span>
            <span>Contact</span>
            <div style={{ background: "#0B0B0B", color: "#fff", borderRadius: 8, padding: "12px 20px", display: "flex", gap: 10, alignItems: "center" }}>
              Schedule a Call <ArrowRight size={16} />
            </div>
          </div>
          <div style={{ marginTop: 96, textAlign: "center" }}>
            {headline.map((line, li) => (
              <div key={li} style={{ fontSize: 60, fontWeight: 600, letterSpacing: "-0.01em", lineHeight: 1.12, display: "flex", justifyContent: "center", gap: 16 }}>
                {line.map((w) => {
                  const d = 10 + wi++ * 4;
                  return <span key={w} style={{ display: "inline-block", ...blurSlide(frame, d) }}>{w}</span>;
                })}
              </div>
            ))}
            <div style={{ fontSize: 19, color: AF.ink2, lineHeight: 1.55, width: 860, margin: "26px auto 0", ...blurSlide(frame, 44) }}>
              From powerful SaaS products to custom software, UI/UX design, web development, cloud solutions, and growth services—we help businesses build, operate, and scale with confidence.
            </div>
            <div style={{ display: "flex", justifyContent: "center", gap: 22, marginTop: 34 }}>
              {[0, 1].map((i) => {
                const t = prog(frame, 52 + i * 6, 14, ease.pop);
                return (
                  <div
                    key={i}
                    style={{
                      padding: "15px 30px", borderRadius: 8, fontSize: 19, display: "flex", gap: 12, alignItems: "center",
                      background: i ? "#fff" : AF.orange, color: i ? AF.orange : "#fff", border: i ? "1.5px solid #F7C7B3" : "none",
                      opacity: Math.min(1, t * 1.4), scale: String(mix(0.8, 1, t)),
                    }}
                  >
                    {i ? "Company Deck" : "Talk To Our Experts"} {i ? <FileText size={18} /> : <ArrowRight size={18} />}
                  </div>
                );
              })}
            </div>
          </div>
          {/* moving team-photo band — clip from Tarikul's screen recording of the live site */}
          {(() => {
            const t = prog(frame, 56, 22);
            const k = 1440 / 1340; // crop x 0–1340 (hides the site's floating chat buttons), scale to page width
            return (
              <div style={{ position: "absolute", left: 0, top: 560, width: 1440, height: 411 * k, overflow: "hidden", opacity: t, translate: `0 ${mix(90, 0, t)}px` }}>
                <Video
                  src={staticFile("adsfixter/hero-photos.mp4")}
                  muted
                  style={{ position: "absolute", left: 0, top: -543 * k, width: 1442 * k, height: 998 * k }}
                />
              </div>
            );
          })()}
        </div>

        {/* ---------- TOOLS ---------- */}
        <div style={{ height: 1000, position: "relative", borderTop: `1px solid ${AF.line}` }}>
          <div style={{ position: "absolute", left: 64, top: 70, fontSize: 54, fontWeight: 600, lineHeight: 1.12, ...blurSlide(frame, toolsStart - 20) }}>
            The Tools
            <br />
            Behind Every Solution
          </div>
          <div style={{ position: "absolute", left: 875, top: 76, width: 500, fontSize: 18, lineHeight: 1.55, color: AF.ink2, ...blurSlide(frame, toolsStart - 14) }}>
            We combine modern technologies, creative platforms, and advertising ecosystems to deliver reliable products and measurable business growth.
          </div>
          {Array.from({ length: 13 }).map((_, i) => {
            const row = i < 7 ? 0 : 1;
            const col = row ? i - 7 : i;
            const left = row ? 120 + col * 200 : 20 + col * 200;
            const top = 270 + row * 200;
            const t = prog(frame, toolsStart + toolDelays[i], 14, ease.pop);
            return (
              <div key={i} style={{ position: "absolute", left, top, width: 200, height: 200, borderRight: `1px solid ${AF.line}`, borderBottom: `1px solid ${AF.line}`, borderTop: row ? "none" : `1px solid ${AF.line}`, display: "flex", alignItems: "center", justifyContent: "center", opacity: prog(frame, toolsStart + toolDelays[i] - 4, 8) }}>
                <Img src={staticFile(`adsfixter/tool${i + 1}.png`)} style={{ width: 92, height: 92, opacity: Math.min(1, t * 1.5), scale: String(mix(0.5, 1, t)) }} />
              </div>
            );
          })}
          <div style={{ position: "absolute", left: 0, right: 0, top: 712, textAlign: "center", fontSize: 32, fontWeight: 500, ...blurSlide(frame, toolsStart + 44) }}>Our Advertising Partners</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 778, display: "flex", justifyContent: "center", gap: 46 }}>
            {[1, 2, 3, 4].map((p) => {
              const t = prog(frame, toolsStart + 52 + p * 5, 14, ease.pop);
              return <Img key={p} src={staticFile(`adsfixter/partner${p}.png`)} style={{ width: 84, height: 84, opacity: Math.min(1, t * 1.5), scale: String(mix(0.5, 1, t)) }} />;
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
