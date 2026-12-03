import React from "react";
import { color, radius, shadow } from "./tokens";

type Props = {
  readonly children?: React.ReactNode;
  readonly dark?: boolean;
  readonly lift?: number; // 0..1 → interpolates to lifted shadow
  readonly r?: number;
  readonly style?: React.CSSProperties;
};

/** B2: every card has rounded corners + a soft shadow below. */
export const BrandCard: React.FC<Props> = ({ children, dark, lift = 0, r, style }) => {
  const sh = dark ? shadow.dark : lift > 0.5 ? shadow.lifted : shadow.light;
  return (
    <div
      style={{
        background: dark ? color.night2 : color.white,
        border: dark ? "1px solid rgba(255,255,255,0.08)" : `1px solid ${color.line}`,
        borderRadius: r ?? radius.card,
        boxShadow: sh,
        overflow: "hidden",
        translate: `0 ${-8 * lift}px`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
