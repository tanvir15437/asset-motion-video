import React from "react";
import { useCurrentFrame } from "remotion";
import { Cursor, pressAt } from "../brand/Cursor";
import { blurSlide, ease, mix, prog, typed } from "../lib/anim";
import { BrowserWindow } from "../ui/common/Chrome";
import { MailInbox } from "../ui/mailbari/Mailbari";
import { ProjectChip, Stage } from "./common";

const COMPOSE = 52;
const TO = 74;
const SUBJ = 100;
const BODY = 126;
const SEND = 184;

export const MailbariScene: React.FC = () => {
  const frame = useCurrentFrame();
  const s = 0.72;
  const W = 1440 * s;
  const tilt = prog(frame, 0, 200, ease.inOut);
  // window centred; cursor targets computed in un-tilted space (tilt is small)
  const L = (1920 - W) / 2;
  const T = 120;
  const pt = (x: number, y: number) => ({ x: L + x * s, y: T + 44 * s + y * s });
  const compose = pt(140, 154);
  const send = pt(1440 - 30 - 640 + 80, 1024 - 30 - 46);
  return (
    <Stage mode="paper">
      <ProjectChip logo="logos/mailbari.svg" ratio={4681 / 825} desc="Business email" style={{ left: L, top: 34, ...blurSlide(frame, 0) }} />
      <div style={{ position: "absolute", inset: 0, perspective: 2400 }}>
        <div style={{ position: "absolute", inset: 0, rotate: `y ${mix(-12, -3, tilt)}deg`, transformOrigin: "50% 50%" }}>
          <BrowserWindow url="mail.mailbari.com/inbox" scale={s} style={{ position: "absolute", left: L, top: T }}>
            <MailInbox
              rows={prog(frame, 4, 40)}
              composePress={pressAt(frame, COMPOSE)}
              composeT={prog(frame, COMPOSE + 2, 16)}
              to={typed(frame, TO, "rafi@brightline.co", 20)}
              subject={typed(frame, SUBJ, "Your new brand kit is ready", 20)}
              body={typed(frame, BODY, "Hi Rafi,\nThe final logo files are attached. Let me know what you think!", 26)}
              sendPress={pressAt(frame, SEND)}
              sent={prog(frame, SEND + 6, 12, ease.in)}
            />
          </BrowserWindow>
        </div>
      </div>
      <Cursor
        path={[
          { f: 18, x: compose.x + 40, y: 1250 },
          { f: 46, x: compose.x, y: compose.y },
          { f: 60, x: compose.x, y: compose.y },
          { f: 90, x: 820, y: 1150 },
          { f: 160, x: 900, y: 1130 },
          { f: 180, x: send.x, y: send.y },
          { f: 192, x: send.x, y: send.y },
          { f: 215, x: 1750, y: 1250 },
        ]}
        clicks={[COMPOSE, SEND]}
      />
    </Stage>
  );
};
