import React from "react";
import { useCurrentFrame } from "remotion";
import { Cursor } from "../brand/Cursor";
import { blurSlide, ease, prog, typed } from "../lib/anim";
import { BrowserWindow } from "../ui/common/Chrome";
import { SyncInbox, SyncTasks } from "../ui/syncbari/Syncbari";
import { ProjectChip, Stage, uiPt, useLayout } from "./common";

const MSG = 26;
const REPLY = 56;
const SW = 140;
const GRAB = 176;
const DROP = 226;

export const SyncbariScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { W, H, V } = useLayout();
  const s = V ? 0.62 : 0.74;
  const L = (W - 1440 * s) / 2;
  const T = V ? (H - 1068 * s) / 2 - 20 : 120;
  const sw = prog(frame, SW, 12, ease.inOut);
  const drag = prog(frame, GRAB + 6, DROP - GRAB - 6, ease.inOut);
  const lift = prog(frame, GRAB, 6) * (1 - prog(frame, DROP, 8));
  // task card centre (native coords) — start in To Do, end in In Progress
  const from = uiPt(L, T, s, 240 + 28 + 32 + 120, 72 + 175 + 80);
  const to = uiPt(L, T, s, 240 + 28 + 32 + 120 + 280, 72 + 175 + 80);
  const zoom = 1 + 0.06 * prog(frame, 0, SW, ease.inOut);
  return (
    <Stage mode="paper">
      <ProjectChip logo="logos/syncbari.svg" ratio={139 / 26} desc="Agency CRM" style={{ left: L, top: V ? T - 110 : 34, ...blurSlide(frame, 0) }} />
      <div style={{ position: "absolute", inset: 0, scale: String(frame < SW ? zoom : 1), transformOrigin: "52% 60%" }}>
        <BrowserWindow url={frame < SW ? "app.syncbari.com/inbox" : "app.syncbari.com/projects"} scale={s} style={{ position: "absolute", left: L, top: T }}>
          {frame < SW + 12 ? (
            <div style={{ position: "absolute", inset: 0, translate: `${-1440 * sw}px 0` }}>
              <SyncInbox msgT={prog(frame, MSG, 14)} reply={typed(frame, REPLY, "Logo in 3 days, packaging next week.", 18)} />
            </div>
          ) : null}
          {frame >= SW ? (
            <div style={{ position: "absolute", inset: 0, translate: `${1440 * (1 - sw)}px 0` }}>
              <SyncTasks drag={drag} lift={lift} />
            </div>
          ) : null}
        </BrowserWindow>
      </div>
      <Cursor
        path={[
          { f: SW + 8, x: from.x + 40, y: H + 170 },
          { f: GRAB - 2, x: from.x, y: from.y },
          { f: GRAB + 6, x: from.x, y: from.y },
          { f: DROP, x: to.x, y: to.y },
          { f: DROP + 16, x: to.x, y: to.y },
          { f: DROP + 44, x: W - 170, y: H + 170 },
        ]}
        clicks={[GRAB, DROP]}
      />
    </Stage>
  );
};
