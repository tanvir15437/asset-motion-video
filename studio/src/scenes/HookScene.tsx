import React from "react";
import { useCurrentFrame } from "remotion";
import { Cursor } from "../brand/Cursor";
import { ease, prog } from "../lib/anim";
import { BrowserWindow } from "../ui/common/Chrome";
import { SyncOverview } from "../ui/syncbari/Syncbari";
import { SyncWire } from "../ui/syncbari/SyncWire";
import { Stage, uiPt, useLayout } from "./common";

/** Hook: Syncbari dashboard as a wireframe → the cursor clicks → it snaps into the real UI. */
export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { W, H, V } = useLayout();
  const s = V ? 0.62 : 0.74;
  const L = (W - 1440 * s) / 2;
  const T = V ? (H - 1068 * s) / 2 - 40 : 70;
  const click = 44;
  // regions: side, head, stats, revenue, status, leads, tasks — staggered, accelerating
  const order = [2, 3, 4, 0, 1, 5, 6];
  const delays = [0, 6, 11, 15, 18, 21, 24];
  const wf = [0, 0, 0, 0, 0, 0, 0];
  order.forEach((r, i) => {
    wf[r] = prog(frame, click + 2 + delays[i], 14);
  });
  const count = prog(frame, click + 20, 40, ease.inOut);
  const draw = prog(frame, click + 18, 44, ease.inOut);
  const push = 1 + 0.05 * prog(frame, 0, 150, ease.inOut);
  const target = uiPt(L, T, s, 760, 190);
  return (
    <Stage mode="paper">
      <div style={{ position: "absolute", inset: 0, scale: String(push), transformOrigin: "50% 40%" }}>
        <BrowserWindow url="app.syncbari.com/dashboard" scale={s} style={{ position: "absolute", left: L, top: T }}>
          <div style={{ position: "absolute", inset: 0, opacity: 1 - wf.reduce((a, b) => a + b, 0) / wf.length }}>
            <SyncWire />
          </div>
          <div style={{ position: "absolute", inset: 0 }}>
            <SyncOverview wf={wf} count={count} draw={draw} sk={false} />
          </div>
        </BrowserWindow>
        <Cursor
          path={[
            { f: 4, x: target.x - 40, y: H + 120 },
            { f: 36, x: target.x, y: target.y },
            { f: 64, x: target.x, y: target.y },
            { f: 90, x: W - 220, y: H + 170 },
          ]}
          clicks={[click]}
        />
      </div>
    </Stage>
  );
};
