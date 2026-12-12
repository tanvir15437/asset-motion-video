import React from "react";
import { color, radius, shadow } from "../../brand/tokens";
import "../../brand/fonts";
import { Stage } from "../../scenes/common";
import { Sweety } from "../../characters/Sweety";
import { Tarikul } from "../../characters/Tarikul";
import { Tasfi } from "../../characters/Tasfi";

const Card: React.FC<{ label: string; accent: string; children: React.ReactNode }> = ({ label, accent, children }) => (
  <div style={{ background: color.white, borderRadius: radius.card, boxShadow: shadow.light, padding: "18px 22px 10px" }}>
    <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: color.ink2, marginBottom: 6 }}>
      {label} <span style={{ color: color.blue }}>{accent}</span>
    </div>
    {children}
  </div>
);

/** Still: Tasfi's character sheet plus the whole family to scale. */
export const FamilySheet: React.FC = () => (
  <Stage mode="paper">
    <div style={{ position: "absolute", top: 40, left: 60, fontSize: 40, fontWeight: 700, letterSpacing: "-0.02em", color: color.ink }}>
      Tasfi — <span style={{ color: color.blue }}>Character</span> sheet v1
    </div>
    <div style={{ position: "absolute", top: 120, left: 60, right: 60, bottom: 40, display: "flex", gap: 28, alignItems: "flex-start" }}>
      <Card label="Front" accent="view">
        <Tasfi view="front" height={820} idle={false} style={{ marginLeft: -40, marginRight: -40 }} />
      </Card>
      <Card label="Side" accent="view">
        <Tasfi view="side" height={820} idle={false} style={{ marginLeft: -40, marginRight: -40 }} />
      </Card>
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <Card label="Front" accent="close-up">
          <Tasfi view="front" crop="head" height={360} idle={false} />
        </Card>
        <Card label="Side" accent="close-up">
          <Tasfi view="side" crop="head" height={360} idle={false} />
        </Card>
      </div>
      <Card label="The" accent="family">
        <div style={{ display: "flex", alignItems: "flex-end" }}>
          <Tarikul view="front" height={820} idle={false} />
          <Tasfi view="front" height={820} idle={false} style={{ marginLeft: -110, marginRight: -110 }} />
          <Sweety view="front" height={820} idle={false} />
        </div>
      </Card>
    </div>
  </Stage>
);
