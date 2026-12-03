import React from "react";
import { color, radius, shadow } from "../../brand/tokens";
import { fontStack } from "../../brand/fonts";

/** Browser window (BrandCard-styled). Renders a native-size UI scaled by `scale`. */
export const BrowserWindow: React.FC<{
  readonly url: string;
  readonly w?: number; // native content width
  readonly h?: number; // native content height
  readonly scale: number;
  readonly children: React.ReactNode;
  readonly style?: React.CSSProperties;
}> = ({ url, w = 1440, h = 1024, scale, children, style }) => {
  const bar = 44;
  return (
    <div
      style={{
        width: w * scale,
        height: (h + bar) * scale,
        borderRadius: radius.card,
        overflow: "hidden",
        background: "#fff",
        boxShadow: shadow.lifted,
        border: `1px solid ${color.line}`,
        position: "relative",
        ...style,
      }}
    >
      <div style={{ width: w, height: h + bar, scale: String(scale), transformOrigin: "0 0" }}>
        <div
          style={{
            height: bar,
            background: "#F3F4F7",
            borderBottom: `1px solid ${color.line}`,
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "0 18px",
          }}
        >
          {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
            <div key={c} style={{ width: 13, height: 13, borderRadius: 99, background: c }} />
          ))}
          <div
            style={{
              marginLeft: 24,
              flex: 1,
              maxWidth: 520,
              height: 28,
              borderRadius: 8,
              background: "#fff",
              border: `1px solid ${color.line}`,
              fontFamily: fontStack,
              fontSize: 14,
              color: color.ink2,
              display: "flex",
              alignItems: "center",
              paddingLeft: 12,
            }}
          >
            {url}
          </div>
        </div>
        <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
          {children}
        </div>
      </div>
    </div>
  );
};

/** Phone frame (rounded + soft shadow). Native screen 390×844 scaled. */
export const Phone: React.FC<{
  readonly scale: number;
  readonly children: React.ReactNode;
  readonly style?: React.CSSProperties;
}> = ({ scale, children, style }) => {
  const W = 390;
  const H = 844;
  const b = 14;
  return (
    <div
      style={{
        width: (W + b * 2) * scale,
        height: (H + b * 2) * scale,
        borderRadius: 64 * scale,
        background: "#11141C",
        boxShadow: shadow.lifted,
        padding: b * scale,
        position: "relative",
        ...style,
      }}
    >
      <div
        style={{
          width: W * scale,
          height: H * scale,
          borderRadius: 50 * scale,
          overflow: "hidden",
          background: "#fff",
          position: "relative",
        }}
      >
        <div style={{ width: W, height: H, scale: String(scale), transformOrigin: "0 0" }}>
          {children}
        </div>
        <div
          style={{
            position: "absolute",
            top: 12 * scale,
            left: "50%",
            translate: "-50% 0",
            width: 120 * scale,
            height: 34 * scale,
            borderRadius: 99,
            background: "#11141C",
          }}
        />
      </div>
    </div>
  );
};

/** Initials avatar — fictional people, no real photos. */
export const Avatar: React.FC<{
  readonly name: string;
  readonly size?: number;
  readonly hue?: number;
}> = ({ name, size = 40, hue = 220 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: 999,
      background: `hsl(${hue} 70% 92%)`,
      color: `hsl(${hue} 55% 38%)`,
      fontFamily: fontStack,
      fontWeight: 600,
      fontSize: size * 0.38,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    }}
  >
    {name
      .split(" ")
      .map((p) => p[0])
      .slice(0, 2)
      .join("")}
  </div>
);

/** Wireframe → final region. t=0 grey skeleton, t=1 real content. */
export const Region: React.FC<{
  readonly t: number;
  readonly style?: React.CSSProperties;
  readonly children: React.ReactNode;
  readonly bars?: number;
  readonly skeleton?: boolean;
}> = ({ t, style, children, bars = 3, skeleton = true }) => (
  <div style={{ position: "relative", ...style }}>
    {skeleton ? <div
      style={{
        position: "absolute",
        inset: 0,
        borderRadius: 14,
        border: "2px solid #CDD4E0",
        background: "#F1F3F7",
        opacity: 1 - t,
        padding: 22,
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      {Array.from({ length: bars }).map((_, i) => (
        <div
          key={i}
          style={{
            height: 14,
            width: `${[62, 84, 44, 70, 52][i % 5]}%`,
            borderRadius: 7,
            background: "#D9DEE7",
          }}
        />
      ))}
    </div> : null}
    <div style={{ position: "absolute", inset: 0, opacity: t, scale: String(0.97 + 0.03 * t) }}>
      {children}
    </div>
  </div>
);
