// Static SVG parts of Tasfi (Tarikul + Sweety's son, ~6 years; t-shirt + shorts + sneakers).
// Same art box and leg joints as Tarikul, so walkPose() works; the head is drawn bigger and the
// whole figure is scaled down in Tasfi.tsx. Ids are prefixed `ts-`.
import React from "react";

export type TasfiPartProps = {
  readonly bodyT: string;
  readonly headT: string;
  readonly blinkT: (eyeY: number) => string;
  readonly mouth: React.ReactNode;
  readonly limbsBack: React.ReactNode;
  readonly limbsFront: React.ReactNode;
  readonly legs?: React.ReactNode;
};

export const TS = {
  skinShade: "#B47E5A",
  crease: "#93613F",
  hair: "#17110E",
  tee: "#2B6FF0",
  teeShade: "#1F57C4",
  shorts: "#2F3A52",
  shortsShade: "#232C40",
  lips: { upper: "#A8584A", lower: "#C27464", line: "#6A3428" },
} as const;

const HEAD = 1.22; // head scale around the chin (Tarikul uses .84): bigger head = younger look

export const TasfiDefs: React.FC = () => (
  <defs>
    <radialGradient id="ts-skinFace" cx=".5" cy=".42" r=".62">
      <stop offset="0" stopColor="#EBBC94" />
      <stop offset=".72" stopColor="#D9A27B" />
      <stop offset="1" stopColor="#BC855F" />
    </radialGradient>
    <linearGradient id="ts-skinLimb" x1="0" x2="1">
      <stop offset="0" stopColor="#C28A63" />
      <stop offset=".45" stopColor="#DEA882" />
      <stop offset="1" stopColor="#BE865F" />
    </linearGradient>
    <linearGradient id="ts-teeG" x1="0" x2="1">
      <stop offset="0" stopColor="#2462DA" />
      <stop offset=".5" stopColor="#3577F2" />
      <stop offset="1" stopColor="#225CCF" />
    </linearGradient>
    <linearGradient id="ts-shortsG" x1="0" x2="1">
      <stop offset="0" stopColor="#28324A" />
      <stop offset=".5" stopColor="#36425E" />
      <stop offset="1" stopColor="#262F45" />
    </linearGradient>
    <linearGradient id="ts-hairG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#2A1F1A" />
      <stop offset="1" stopColor="#120D0B" />
    </linearGradient>
    <radialGradient id="ts-iris" cx=".45" cy=".4" r=".6">
      <stop offset="0" stopColor="#6A4A2C" />
      <stop offset="1" stopColor="#1E140C" />
    </radialGradient>
    <filter id="ts-hairTex" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="5" result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    {/* hands: same shapes as Tarikul's and Sweety's, his skin tone */}
    <g id="ts-hand">
      <g transform="translate(13 8) rotate(-22)">
        <rect x="-4.6" y="0" width="9.6" height="36" rx="4.8" fill="url(#ts-skinLimb)" stroke="#A4704F" strokeWidth=".9" />
        <rect x="-2.6" y="27" width="5.6" height="7.6" rx="2.8" fill="#F2CDB8" />
      </g>
      <g stroke="#A4704F" strokeWidth=".9">
        <rect x="-17.6" y="38" width="7.2" height="27" rx="3.6" fill="url(#ts-skinLimb)" />
        <rect x="-9.6" y="40" width="7.8" height="33" rx="3.9" fill="url(#ts-skinLimb)" />
        <rect x="-1.1" y="40" width="8.1" height="37" rx="4.05" fill="url(#ts-skinLimb)" />
        <rect x="7.6" y="38" width="7.8" height="32" rx="3.9" fill="url(#ts-skinLimb)" />
      </g>
      <g fill="#F2CDB8">
        <rect x="-16.2" y="56" width="4.4" height="7.4" rx="2.2" />
        <rect x="-8.2" y="64" width="5" height="7.6" rx="2.5" />
        <rect x="0.4" y="68" width="5.1" height="7.8" rx="2.55" />
        <rect x="9" y="61" width="5" height="7.6" rx="2.5" />
      </g>
      <path d="M-16.2 50 q2.2 1.4 4.4 0 M-8.2 54 q2.5 1.5 5 0 M0.4 56 q2.6 1.5 5.2 0 M9 52 q2.5 1.5 5 0" stroke="#A4704F" strokeWidth=".9" fill="none" opacity=".8" />
      <path d="M-10 0 Q-17 10 -17.5 24 L-17.6 42 Q-14.5 47 -10.6 44.6 Q-6.2 48.4 -1.6 45.6 Q3 49 7.4 45.6 Q11.8 48 15.6 43 Q18 26 16 12 Q13 4 10 0 Z" fill="url(#ts-skinLimb)" />
      <path d="M-14.5 44.5 q1.8 -1.2 3.6 0 M-6.6 45.6 q2 -1.3 4 0 M1.6 46 q2 -1.3 4 0 M9.8 45 q1.8 -1.2 3.6 0" stroke="#A4704F" strokeWidth=".8" fill="none" opacity=".55" />
    </g>
    <g id="ts-hand-side">
      <rect x="-10" y="34" width="8" height="38" rx="4" fill="#C79370" stroke="#A4704F" strokeWidth=".9" />
      <rect x="-5" y="36" width="8" height="40" rx="4" fill="#D09B77" stroke="#A4704F" strokeWidth=".9" />
      <rect x="1" y="36" width="8.6" height="35" rx="4.3" fill="url(#ts-skinLimb)" stroke="#A4704F" strokeWidth=".9" />
      <rect x="2.8" y="61" width="5" height="8" rx="2.5" fill="#F2CDB8" />
      <path d="M-10 0 Q-13 14 -12 28 L-11 44 Q-4.5 49 1.5 45.6 Q6.5 49 10.6 44 L12 26 Q13 12 10 0 Z" fill="url(#ts-skinLimb)" />
      <g transform="translate(9 10) rotate(-28)">
        <rect x="-4.6" y="0" width="9.4" height="33" rx="4.7" fill="url(#ts-skinLimb)" stroke="#A4704F" strokeWidth=".9" />
        <rect x="-2.6" y="24" width="5.4" height="7.4" rx="2.7" fill="#F2CDB8" />
      </g>
    </g>
  </defs>
);

/* ------------------------------------------------------------------ */
/* Sneaker (matches Tarikul's: white, blue sole)                        */
/* ------------------------------------------------------------------ */

export const FrontSneaker: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} 0)`}>
    <path d="M-22 800 Q-22 786 0 786 Q22 786 22 800 L23 816 H-23 Z" fill="#fff" stroke="#DDE2EA" strokeWidth={1.4} />
    <path d="M-9 792 H9 M-10 798 H10" stroke="#B9C2D0" strokeWidth={1.6} />
    <rect x={-24} y={814} width={48} height={8} rx={3} fill="#2B6FF0" />
  </g>
);

export const SideSneaker: React.FC = () => (
  <g>
    <path d="M196 794 Q228 786 256 800 Q268 806 266 816 L196 816 Q192 806 196 794 Z" fill="#fff" stroke="#DDE2EA" strokeWidth={1.4} />
    <path d="M214 794 L222 802 M222 792 L230 800" stroke="#B9C2D0" strokeWidth={1.6} />
    <rect x={194} y={814} width={74} height={8} rx={3} fill="#2B6FF0" />
  </g>
);

/* ------------------------------------------------------------------ */
/* FRONT                                                                */
/* ------------------------------------------------------------------ */

export const TasfiFront: React.FC<TasfiPartProps> = ({ bodyT, headT, blinkT, mouth, limbsBack, limbsFront }) => (
  <g>
    <ellipse cx={200} cy={826} rx={84} ry={12} fill="#0E1424" opacity={0.09} />
    {/* legs: chubby, socks, sneakers */}
    <rect x={155} y={580} width={42} height={200} rx={19} fill="url(#ts-skinLimb)" />
    <rect x={203} y={580} width={42} height={200} rx={19} fill="url(#ts-skinLimb)" />
    <path d="M168 640 q9 4 18 0 M214 640 q9 4 18 0" stroke={TS.skinShade} strokeWidth={1.4} fill="none" opacity={0.5} />
    <rect x={155} y={762} width={42} height={30} rx={6} fill="#F4F6FA" />
    <rect x={203} y={762} width={42} height={30} rx={6} fill="#F4F6FA" />
    <path d="M155 768 H197 M203 768 H245" stroke="#2B6FF0" strokeWidth={3} />
    <FrontSneaker x={176} />
    <FrontSneaker x={224} />
    <g transform={bodyT}>
      {limbsBack}
      {/* shorts */}
      <path d="M140 452 H260 L266 606 Q234 612 204 606 L200 530 L196 606 Q166 612 134 606 Z" fill="url(#ts-shortsG)" />
      <path d="M200 470 V530 M152 594 Q168 600 190 596 M210 596 Q232 600 248 594" stroke={TS.shortsShade} strokeWidth={2} fill="none" />
      {/* neck */}
      <rect x={184} y={196} width={32} height={46} rx={12} fill="url(#ts-skinLimb)" />
      {/* t-shirt body (sleeves are on the arms) */}
      <path d="M162 234 Q200 250 238 234 L262 242 Q272 248 272 264 L264 300 Q270 390 264 468 Q200 480 136 468 Q130 390 136 300 L128 264 Q128 248 138 242 Z" fill="url(#ts-teeG)" />
      <path d="M170 236 Q200 254 230 236" stroke={TS.teeShade} strokeWidth={4} fill="none" />
      <path d="M140 456 Q200 468 260 456" stroke={TS.teeShade} strokeWidth={2} fill="none" opacity={0.8} />
      {/* chest print: a small yellow star */}
      <path d="M200 318 L206.5 332 L221 333.5 L210 343 L213.5 357.5 L200 350 L186.5 357.5 L190 343 L179 333.5 L193.5 332 Z" fill="#FFC83D" />
      <path d="M168 380 Q172 420 168 452 M232 380 Q228 420 232 452" stroke={TS.teeShade} strokeWidth={1.6} fill="none" opacity={0.6} />
      {limbsFront}
      {/* head */}
      <g transform={headT}>
        <g transform={`translate(200 205) scale(${HEAD}) translate(-200 -205)`}>
          {/* ears */}
          <ellipse cx={157} cy={146} rx={9} ry={13} fill="#D49C75" />
          <ellipse cx={243} cy={146} rx={9} ry={13} fill="#D49C75" />
          <path d="M155 140 q4 6 0 12 M245 140 q-4 6 0 12" stroke={TS.crease} strokeWidth={1.4} fill="none" />
          {/* round face */}
          <path d="M158 118 Q160 82 200 80 Q240 82 242 118 L244 146 Q244 180 229 196 Q216 208 200 208 Q184 208 171 196 Q156 180 156 146 Z" fill="url(#ts-skinFace)" />
          <path d="M160 130 Q158 166 172 190" stroke={TS.skinShade} strokeWidth={5} fill="none" opacity={0.18} strokeLinecap="round" />
          <path d="M240 130 Q242 166 228 190" stroke={TS.skinShade} strokeWidth={5} fill="none" opacity={0.18} strokeLinecap="round" />
          <ellipse cx={170} cy={170} rx={11} ry={7} fill="#E5806F" opacity={0.22} />
          <ellipse cx={230} cy={170} rx={11} ry={7} fill="#E5806F" opacity={0.22} />
          {mouth}
          {/* small button nose */}
          <ellipse cx={200} cy={162} rx={7} ry={5} fill="#E9B58E" opacity={0.8} />
          <path d="M193.5 161 Q191 165.5 195.5 167 M206.5 161 Q209 165.5 204.5 167" stroke={TS.crease} strokeWidth={1.5} fill="none" strokeLinecap="round" />
          <path d="M197 166.5 Q198.5 165.4 199.6 166.5 M200.4 166.5 Q201.5 165.4 203 166.5" stroke="#7A4A36" strokeWidth={1.6} fill="none" strokeLinecap="round" />
          {/* big eyes */}
          <g transform={blinkT(145)}>
            <path d="M164 145 Q176 133 189 145 Q176 155 164 145 Z" fill="#F6F2EE" />
            <circle cx={177} cy={145} r={6.6} fill="url(#ts-iris)" />
            <circle cx={177} cy={145} r={2.8} fill="#0E0907" />
            <circle cx={179.4} cy={142.6} r={1.8} fill="#fff" />
            <path d="M163.5 145 Q176 132 189.5 145" stroke="#1A1210" strokeWidth={2.2} fill="none" strokeLinecap="round" />
            <path d="M211 145 Q224 133 236 145 Q224 155 211 145 Z" fill="#F6F2EE" />
            <circle cx={223} cy={145} r={6.6} fill="url(#ts-iris)" />
            <circle cx={223} cy={145} r={2.8} fill="#0E0907" />
            <circle cx={225.4} cy={142.6} r={1.8} fill="#fff" />
            <path d="M210.5 145 Q224 132 236.5 145" stroke="#1A1210" strokeWidth={2.2} fill="none" strokeLinecap="round" />
          </g>
          {/* soft brows */}
          <path d="M165 127 Q177 120 190 124" stroke="#2A1D17" strokeWidth={3} fill="none" strokeLinecap="round" />
          <path d="M210 124 Q223 120 235 127" stroke="#2A1D17" strokeWidth={3} fill="none" strokeLinecap="round" />
          {/* short hair with a soft fringe */}
          <g filter="url(#ts-hairTex)">
            <path d="M152 140 Q146 70 200 58 Q256 66 249 140 Q246 116 238 104 Q226 112 210 106 Q196 116 180 108 Q166 116 160 112 Q155 122 152 140 Z" fill="url(#ts-hairG)" />
            <path d="M176 66 Q204 56 232 70" stroke="#3A2B24" strokeWidth={2} fill="none" opacity={0.8} />
            <path d="M166 86 Q186 74 210 80 M200 70 Q222 72 240 90" stroke="#3A2B24" strokeWidth={1.6} fill="none" opacity={0.7} />
          </g>
        </g>
      </g>
    </g>
  </g>
);

/* ------------------------------------------------------------------ */
/* SIDE (facing right)                                                  */
/* ------------------------------------------------------------------ */

export const TasfiSide: React.FC<TasfiPartProps> = ({ bodyT, headT, blinkT, mouth, limbsBack, limbsFront, legs }) => (
  <g>
    <ellipse cx={212} cy={826} rx={70} ry={12} fill="#0E1424" opacity={0.09} />
    {legs}
    <g transform={bodyT}>
      {limbsBack}
      <rect x={198} y={196} width={32} height={46} rx={12} fill="url(#ts-skinLimb)" />
      {/* t-shirt: little round belly */}
      <path d="M180 236 Q214 228 240 238 Q258 252 260 292 Q272 384 262 468 Q218 480 172 470 Q168 380 172 300 Q166 252 180 236 Z" fill="url(#ts-teeG)" />
      <path d="M196 236 Q214 246 232 238" stroke={TS.teeShade} strokeWidth={4} fill="none" />
      <path d="M180 458 Q216 468 256 458" stroke={TS.teeShade} strokeWidth={2} fill="none" opacity={0.8} />
      <path d="M248 320 L252.5 330 L262 331 L255 337.5 L257 347 L248 342 L239.5 347 L241.5 337.5 L234.5 331 L244 330 Z" fill="#FFC83D" />
      {limbsFront}
      <g transform={headT}>
        <g transform={`translate(214 207) scale(${HEAD}) translate(-214 -207)`}>
          {/* round head + face profile with a small nose */}
          <path d="M200 94 L238 90 Q256 94 260 112 L262 122 Q262 128 265 134 L271 147 Q273 154 268 157 L265 159 Q263 160 262 162 Q266 166 265 170 Q262 173 260 174 Q264 177 262 181 Q258 184 257 186 Q260 196 254 202 Q246 210 232 210 L206 210 Z" fill="url(#ts-skinFace)" />
          <ellipse cx={200} cy={150} rx={44} ry={56} fill="url(#ts-skinFace)" />
          <path d="M262 155 Q265.5 153 268 155.4" stroke="#7A4A36" strokeWidth={1.8} fill="none" strokeLinecap="round" />
          <ellipse cx={248} cy={170} rx={10} ry={6.5} fill="#E5806F" opacity={0.22} />
          {mouth}
          <g transform={blinkT(142)}>
            <path d="M242 143 Q250 134 258 139 Q254 149 242 143 Z" fill="#F6F2EE" />
            <circle cx={252} cy={142} r={5} fill="url(#ts-iris)" />
            <circle cx={253.6} cy={140.4} r={1.5} fill="#fff" />
            <path d="M258.5 139 Q250 133 241.5 143" stroke="#1A1210" strokeWidth={2.1} fill="none" strokeLinecap="round" />
          </g>
          <path d="M240 126 Q250 120 260 124" stroke="#2A1D17" strokeWidth={3} fill="none" strokeLinecap="round" />
          {/* ear */}
          <ellipse cx={206} cy={148} rx={10} ry={14} fill="#D49C75" />
          <path d="M204 141 q6 7 0 14" stroke={TS.crease} strokeWidth={1.5} fill="none" />
          {/* hair: covers the crown and the back of the head */}
          <g filter="url(#ts-hairTex)">
            <path d="M258 118 Q262 70 214 60 Q168 56 156 104 Q150 140 160 172 Q168 190 180 196 L186 184 Q180 160 192 136 Q194 124 204 118 Q222 112 236 116 Q248 110 258 118 Z" fill="url(#ts-hairG)" />
            <path d="M188 70 Q224 62 250 86 M170 96 Q190 82 214 84" stroke="#3A2B24" strokeWidth={1.8} fill="none" opacity={0.75} />
          </g>
        </g>
      </g>
    </g>
  </g>
);
