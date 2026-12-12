// Static SVG parts of the Sweety character (semi-realistic vector, hijab + three-piece).
// Same art box and skeleton as Tarikul (see TarikulRig) so all the pose maths are shared.
// Limbs and mouth are rigged in SweetyRig.tsx / TarikulRig.tsx and passed in as slots. Ids are prefixed `sw-`.
import React from "react";

export type SweetyPartProps = {
  readonly bodyT: string;
  readonly headT: string;
  readonly blinkT: (eyeY: number) => string;
  readonly mouth: React.ReactNode;
  readonly limbsBack: React.ReactNode;
  readonly limbsFront: React.ReactNode;
  readonly legs?: React.ReactNode;
  /** side view: horizontal sway of the kameez hem while walking (art units) */
  readonly hemShift?: number;
};

export const SW = {
  skin: "#DCA680",
  skinShade: "#B98260",
  crease: "#9A6A4C",
  hijab: "#1E4D47",
  hijabShade: "#143733",
  hijabLight: "#2C665E",
  cap: "#1B1A1A",
  kameez: "#17171C",
  kameezLine: "#2A2A32",
  frame: "#7A1F35",
  shoe: "#3A1A24",
  lips: { upper: "#8A2A2A", lower: "#A9362F", line: "#5E1C1C" },
} as const;

export const SweetyDefs: React.FC = () => (
  <defs>
    <radialGradient id="sw-skinFace" cx=".5" cy=".42" r=".62">
      <stop offset="0" stopColor="#ECC09A" />
      <stop offset=".72" stopColor="#DDA781" />
      <stop offset="1" stopColor="#C08A64" />
    </radialGradient>
    <linearGradient id="sw-skinLimb" x1="0" x2="1">
      <stop offset="0" stopColor="#C68F69" />
      <stop offset=".45" stopColor="#E1AD87" />
      <stop offset="1" stopColor="#C28B65" />
    </linearGradient>
    <linearGradient id="sw-hijabG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#25594F" />
      <stop offset="1" stopColor="#173F3A" />
    </linearGradient>
    <linearGradient id="sw-kameezG" x1="0" x2="1">
      <stop offset="0" stopColor="#101013" />
      <stop offset=".5" stopColor="#202027" />
      <stop offset="1" stopColor="#0F0F12" />
    </linearGradient>
    <linearGradient id="sw-sleeveG" x1="0" x2="1">
      <stop offset="0" stopColor="#141418" />
      <stop offset=".5" stopColor="#25252D" />
      <stop offset="1" stopColor="#131317" />
    </linearGradient>
    <radialGradient id="sw-iris" cx=".45" cy=".4" r=".6">
      <stop offset="0" stopColor="#6B5532" />
      <stop offset="1" stopColor="#24180E" />
    </radialGradient>
    {/* geometric three-piece print (cuffs, hem border, salwar) */}
    <pattern id="sw-print" patternUnits="userSpaceOnUse" width="28" height="22" patternTransform="scale(1.55)">
      <rect width="28" height="22" fill="#EAE0CC" />
      <polygon points="0,0 14,0 7,9" fill="#E3843A" />
      <polygon points="14,0 28,0 21,9" fill="#2E5DB0" />
      <rect x="0" y="10" width="28" height="3.5" fill="#1F5A45" />
      <polygon points="0,14.5 10,14.5 5,22" fill="#17171B" />
      <polygon points="14,14.5 24,14.5 19,22" fill="#2E5DB0" />
      <path d="M0 9.5 H28 M7 0 V9 M21 0 V9 M14 14.5 V22" stroke="#17171B" strokeWidth=".7" />
    </pattern>
    <filter id="sw-fabric" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="2" seed="11" result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    {/* hands: same shapes as Tarikul's, her skin tone */}
    <g id="sw-hand">
      <g transform="translate(13 8) rotate(-22)">
        <rect x="-4.6" y="0" width="9.6" height="36" rx="4.8" fill="url(#sw-skinLimb)" stroke="#A8775A" strokeWidth=".9" />
        <rect x="-2.6" y="27" width="5.6" height="7.6" rx="2.8" fill="#F2CDB8" />
      </g>
      <g stroke="#A8775A" strokeWidth=".9">
        <rect x="-17.6" y="38" width="7.2" height="27" rx="3.6" fill="url(#sw-skinLimb)" />
        <rect x="-9.6" y="40" width="7.8" height="33" rx="3.9" fill="url(#sw-skinLimb)" />
        <rect x="-1.1" y="40" width="8.1" height="37" rx="4.05" fill="url(#sw-skinLimb)" />
        <rect x="7.6" y="38" width="7.8" height="32" rx="3.9" fill="url(#sw-skinLimb)" />
      </g>
      <g fill="#F2CDB8">
        <rect x="-16.2" y="56" width="4.4" height="7.4" rx="2.2" />
        <rect x="-8.2" y="64" width="5" height="7.6" rx="2.5" />
        <rect x="0.4" y="68" width="5.1" height="7.8" rx="2.55" />
        <rect x="9" y="61" width="5" height="7.6" rx="2.5" />
      </g>
      <path d="M-16.2 50 q2.2 1.4 4.4 0 M-8.2 54 q2.5 1.5 5 0 M0.4 56 q2.6 1.5 5.2 0 M9 52 q2.5 1.5 5 0" stroke="#A8775A" strokeWidth=".9" fill="none" opacity=".8" />
      <path d="M-10 0 Q-17 10 -17.5 24 L-17.6 42 Q-14.5 47 -10.6 44.6 Q-6.2 48.4 -1.6 45.6 Q3 49 7.4 45.6 Q11.8 48 15.6 43 Q18 26 16 12 Q13 4 10 0 Z" fill="url(#sw-skinLimb)" />
      <path d="M-14.5 44.5 q1.8 -1.2 3.6 0 M-6.6 45.6 q2 -1.3 4 0 M1.6 46 q2 -1.3 4 0 M9.8 45 q1.8 -1.2 3.6 0" stroke="#A8775A" strokeWidth=".8" fill="none" opacity=".55" />
    </g>
    <g id="sw-hand-side">
      <rect x="-10" y="34" width="8" height="38" rx="4" fill="#C79370" stroke="#A8775A" strokeWidth=".9" />
      <rect x="-5" y="36" width="8" height="40" rx="4" fill="#D09B77" stroke="#A8775A" strokeWidth=".9" />
      <rect x="1" y="36" width="8.6" height="35" rx="4.3" fill="url(#sw-skinLimb)" stroke="#A8775A" strokeWidth=".9" />
      <rect x="2.8" y="61" width="5" height="8" rx="2.5" fill="#F2CDB8" />
      <path d="M-10 0 Q-13 14 -12 28 L-11 44 Q-4.5 49 1.5 45.6 Q6.5 49 10.6 44 L12 26 Q13 12 10 0 Z" fill="url(#sw-skinLimb)" />
      <g transform="translate(9 10) rotate(-28)">
        <rect x="-4.6" y="0" width="9.4" height="33" rx="4.7" fill="url(#sw-skinLimb)" stroke="#A8775A" strokeWidth=".9" />
        <rect x="-2.6" y="24" width="5.4" height="7.4" rx="2.7" fill="#F2CDB8" />
      </g>
    </g>
  </defs>
);

/* ------------------------------------------------------------------ */
/* Face pieces shared by both views                                     */
/* ------------------------------------------------------------------ */

const FrontFace: React.FC<{ blinkT: (y: number) => string; mouth: React.ReactNode }> = ({ blinkT, mouth }) => (
  <>
    {/* face oval (forehead partly under the hijab) */}
    <path d="M158 122 Q158 92 200 90 Q242 92 242 122 L243 142 Q242 172 231 188 Q217 204 200 206 Q183 204 169 188 Q158 172 157 142 Z" fill="url(#sw-skinFace)" />
    <path d="M160 128 Q158 156 168 180" stroke={SW.skinShade} strokeWidth={5} fill="none" opacity={0.22} strokeLinecap="round" />
    <path d="M240 128 Q242 156 232 180" stroke={SW.skinShade} strokeWidth={5} fill="none" opacity={0.22} strokeLinecap="round" />
    {/* blush + mole */}
    <ellipse cx={171} cy={166} rx={10} ry={6} fill="#E0857A" opacity={0.18} />
    <ellipse cx={229} cy={166} rx={10} ry={6} fill="#E0857A" opacity={0.18} />
    <circle cx={217} cy={178} r={1.5} fill="#5A3A2E" />
    {mouth}
    {/* nose: small and soft */}
    <path d="M196 132 Q194.5 147 191.5 155" stroke={SW.skinShade} strokeWidth={2.4} fill="none" opacity={0.35} strokeLinecap="round" />
    <ellipse cx={200} cy={156} rx={6.5} ry={4.8} fill="#EDBE98" opacity={0.7} />
    <path d="M192 155.5 Q189 160 193.5 162 M208 155.5 Q211 160 206.5 162" stroke={SW.crease} strokeWidth={1.6} fill="none" strokeLinecap="round" />
    <path d="M195.5 161.8 Q197.5 160.6 199 161.8 M201 161.8 Q202.5 160.6 204.5 161.8" stroke="#7A4A36" strokeWidth={1.8} fill="none" strokeLinecap="round" />
    {/* eyes: liner wing, lashes, soft gold shadow */}
    <g transform={blinkT(141)}>
      <path d="M166 137 Q175 129 185 137 Q175 134 166 137 Z" fill="#C9925A" opacity={0.35} />
      <path d="M166 141 Q175 133.5 185 141 Q175 146.5 166 141 Z" fill="#F4EFEA" />
      <circle cx={175.6} cy={140.6} r={4.5} fill="url(#sw-iris)" />
      <circle cx={175.6} cy={140.6} r={1.9} fill="#0E0907" />
      <circle cx={177.2} cy={139} r={1.2} fill="#fff" />
      <path d="M185.5 141 Q175 132.4 165.5 141 L161 137.4" stroke="#141010" strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M168 143.6 Q175 146.8 183 143.6" stroke={SW.crease} strokeWidth={0.9} fill="none" opacity={0.5} />
      <path d="M215 137 Q225 129 234 137 Q225 134 215 137 Z" fill="#C9925A" opacity={0.35} />
      <path d="M215 141 Q225 133.5 234 141 Q225 146.5 215 141 Z" fill="#F4EFEA" />
      <circle cx={224.4} cy={140.6} r={4.5} fill="url(#sw-iris)" />
      <circle cx={224.4} cy={140.6} r={1.9} fill="#0E0907" />
      <circle cx={226} cy={139} r={1.2} fill="#fff" />
      <path d="M214.5 141 Q225 132.4 234.5 141 L239 137.4" stroke="#141010" strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M217 143.6 Q225 146.8 232 143.6" stroke={SW.crease} strokeWidth={0.9} fill="none" opacity={0.5} />
    </g>
    {/* brows: thin, arched */}
    <path d="M163 123 Q176 114.5 190 119 L189.5 121.8 Q176 118 164 125.6 Z" fill="#3A2620" />
    <path d="M210 119 Q224 114.5 237 123 L236 125.6 Q224 118 210.5 121.8 Z" fill="#3A2620" />
    {/* glasses: maroon rectangular frames */}
    <g stroke={SW.frame} strokeWidth={3.8}>
      <rect x={157} y={128} width={37} height={26} rx={7} fill="rgba(240,232,236,.12)" />
      <rect x={206} y={128} width={37} height={26} rx={7} fill="rgba(240,232,236,.12)" />
      <path d="M194 136 Q200 132.5 206 136 M157 133 L151 131.5 M243 133 L249 131.5" fill="none" />
      <path d="M162 134 L169 130 M211 134 L218 130" stroke="#fff" strokeWidth={1.6} opacity={0.5} />
    </g>
  </>
);

/* ------------------------------------------------------------------ */
/* FRONT                                                                */
/* ------------------------------------------------------------------ */

export const SweetyFront: React.FC<SweetyPartProps> = ({ bodyT, headT, blinkT, mouth, limbsBack, limbsFront }) => (
  <g>
    <ellipse cx={200} cy={834} rx={110} ry={13} fill="#0E1424" opacity={0.09} />
    {/* salwar (printed), gathered at the ankle */}
    <path d="M146 600 H198 L195 788 Q176 794 156 788 Z" fill="url(#sw-print)" />
    <path d="M202 600 H254 L244 788 Q224 794 205 788 Z" fill="url(#sw-print)" />
    <path d="M160 650 Q166 720 162 780 M240 650 Q234 720 238 780" stroke="#000" strokeWidth={6} opacity={0.08} fill="none" />
    <rect x={154} y={778} width={42} height={14} rx={5} fill={SW.kameez} />
    <rect x={204} y={778} width={42} height={14} rx={5} fill={SW.kameez} />
    {/* flats */}
    <path d="M148 800 Q172 793 198 800 L199 818 Q174 828 146 818 Z" fill={SW.shoe} />
    <path d="M202 800 Q228 793 254 800 L254 818 Q226 828 201 818 Z" fill={SW.shoe} />
    <path d="M154 804 Q172 800 192 804 M208 804 Q228 800 248 804" stroke="#fff" strokeWidth={1.4} opacity={0.18} fill="none" />
    <g transform={bodyT}>
      {limbsBack}
      {/* kameez: A-line to the knee, printed hem border */}
      <path d="M146 238 Q200 226 254 238 L266 250 Q274 262 270 290 L268 300 L286 640 Q200 652 114 640 L132 300 L130 290 Q126 262 134 250 Z" fill="url(#sw-kameezG)" />
      <path d="M116 612 Q200 624 284 612 L286 640 Q200 652 114 640 Z" fill="url(#sw-print)" />
      <path d="M116 612 Q200 624 284 612" stroke={SW.kameez} strokeWidth={2} fill="none" />
      <path d="M172 400 Q166 520 160 610 M228 400 Q234 520 240 610 M200 470 V610" stroke={SW.kameezLine} strokeWidth={1.6} fill="none" opacity={0.8} />
      {limbsFront}
      {/* hijab drape over the chest */}
      <g filter="url(#sw-fabric)">
        <path d="M158 210 Q200 238 242 210 Q264 230 270 270 Q274 322 254 374 Q240 362 226 368 Q206 352 186 354 Q166 342 150 322 Q134 282 140 246 Q146 224 158 210 Z" fill="url(#sw-hijabG)" />
        <g stroke={SW.hijabShade} strokeWidth={2} fill="none" opacity={0.85}>
          <path d="M162 250 Q200 282 250 256" />
          <path d="M154 290 Q196 318 256 300" />
          <path d="M172 332 Q206 344 248 342" />
          <path d="M240 230 Q258 290 248 360" />
        </g>
        <g stroke={SW.hijabLight} strokeWidth={1.6} fill="none" opacity={0.7}>
          <path d="M170 262 Q204 288 244 270" />
          <path d="M164 304 Q200 326 248 314" />
        </g>
      </g>
      {/* small brooch, like in the photo */}
      <g transform="translate(150 262)">
        <circle r={4} fill="#C9A24A" />
        <circle r={1.8} fill="#C2185B" />
      </g>
      {/* head */}
      <g transform={headT}>
        <g transform="translate(200 205) scale(.84) translate(-200 -205)">
          {/* hijab around the head (behind the face) */}
          <g filter="url(#sw-fabric)">
            <path d="M200 48 Q254 50 262 104 Q268 150 256 194 Q244 224 200 232 Q156 224 144 194 Q132 150 138 104 Q146 50 200 48 Z" fill="url(#sw-hijabG)" />
            <path d="M178 58 Q214 50 244 72 Q220 62 186 66 Z" fill={SW.hijabLight} opacity={0.6} />
          </g>
          <FrontFace blinkT={blinkT} mouth={mouth} />
          {/* black under-cap band across the forehead */}
          <path d="M159 107 Q200 86 241 107 L242 99 Q200 77 158 99 Z" fill={SW.cap} />
          {/* hijab edge hugging the face + folds */}
          <path d="M158 104 Q152 160 170 198 Q186 214 200 215 Q214 214 230 198 Q248 160 242 104" stroke={SW.hijab} strokeWidth={7} fill="none" />
          <path d="M156 106 Q150 160 168 200 Q186 218 200 219 Q214 218 232 200 Q250 160 244 106" stroke={SW.hijabShade} strokeWidth={2} fill="none" opacity={0.8} />
          <g stroke={SW.hijabShade} strokeWidth={1.8} fill="none" opacity={0.8}>
            <path d="M170 70 Q200 58 236 72" />
            <path d="M146 130 Q144 172 160 208" />
            <path d="M254 130 Q256 172 240 208" />
          </g>
        </g>
      </g>
    </g>
  </g>
);

/* ------------------------------------------------------------------ */
/* SIDE (facing right)                                                  */
/* ------------------------------------------------------------------ */

export const SweetySide: React.FC<SweetyPartProps> = ({ bodyT, headT, blinkT, mouth, limbsBack, limbsFront, legs, hemShift = 0 }) => {
  const h = hemShift.toFixed(2);
  return (
    <g>
      <ellipse cx={210} cy={834} rx={84} ry={13} fill="#0E1424" opacity={0.09} />
      {legs}
      <g transform={bodyT}>
        {limbsBack}
        {/* kameez, hem sways a little while walking */}
        <path
          d={`M182 236 Q212 226 244 238 Q262 252 262 292 L${274 + hemShift} 640 Q218 652 ${156 + hemShift} 640 L168 292 Q168 252 182 236 Z`}
          fill="url(#sw-kameezG)"
        />
        <path d={`M${158 + hemShift * 0.95} 612 Q216 624 ${272 + hemShift * 0.95} 612 L${274 + hemShift} 640 Q218 652 ${156 + hemShift} 640 Z`} fill="url(#sw-print)" />
        <path d={`M176 380 Q172 500 ${168 + Number(h) * 0.8} 610 M250 360 Q256 480 ${262 + Number(h) * 0.8} 610`} stroke={SW.kameezLine} strokeWidth={1.6} fill="none" opacity={0.8} />
        {/* hijab drape over chest + shoulder */}
        <g filter="url(#sw-fabric)">
          <path d="M196 212 Q236 212 254 236 Q272 272 268 344 Q250 352 238 340 Q214 300 204 262 Q194 236 196 212 Z" fill="url(#sw-hijabG)" />
          <path d="M214 240 Q236 280 256 330 M206 262 Q228 300 244 336" stroke={SW.hijabShade} strokeWidth={2} fill="none" opacity={0.85} />
        </g>
        {limbsFront}
        {/* head */}
        <g transform={headT}>
          <g transform="translate(214 207) scale(.84) translate(-214 -207)">
            {/* face profile */}
            <path d="M200 96 L240 92 Q256 96 260 112 L262 120 Q262 126 266 132 L276 148 Q279 155 272 157 L266 159 Q263 160 262 162 Q266 166 265 170 Q262 173 260 174 Q264 177 262 181 Q258 184 257 186 Q262 192 260 200 Q256 208 246 209 L210 209 Z" fill="url(#sw-skinFace)" />
            <path d="M264 155 Q267.5 152.8 271 155.4" stroke="#7A4A36" strokeWidth={2} fill="none" strokeLinecap="round" />
            <path d="M257 138 Q262 146 266 151" stroke={SW.skinShade} strokeWidth={1.8} fill="none" opacity={0.5} strokeLinecap="round" />
            <ellipse cx={252} cy={166} rx={8} ry={5} fill="#E0857A" opacity={0.18} />
            {mouth}
            {/* eye with liner wing */}
            <g transform={blinkT(139)}>
              <path d="M247 135 Q255 130 262 134 Q255 133 247 135 Z" fill="#C9925A" opacity={0.35} />
              <path d="M246 140 Q253 133.5 260 137.5 Q256 143.5 246 140 Z" fill="#F4EFEA" />
              <circle cx={254.6} cy={139} r={3.4} fill="url(#sw-iris)" />
              <circle cx={255.6} cy={138} r={1} fill="#fff" />
              <path d="M260.5 137 Q253 132.6 245.5 140 L241.5 136.4" stroke="#141010" strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <path d="M242 124 Q253 117.5 264 121.5 L263 124 Q253 120.6 243 126.6 Z" fill="#3A2620" />
            {/* hijab: wraps the back of the head and under the chin */}
            <g filter="url(#sw-fabric)">
              <path d="M246 90 Q244 56 210 48 Q160 48 152 104 Q146 160 168 206 Q186 236 222 238 Q248 236 262 214 Q264 206 258 204 Q248 214 234 212 Q220 180 224 140 Q228 106 246 90 Z" fill="url(#sw-hijabG)" />
              <path d="M200 60 Q236 52 252 80 Q232 66 206 68 Z" fill={SW.hijabLight} opacity={0.55} />
              <g stroke={SW.hijabShade} strokeWidth={1.8} fill="none" opacity={0.85}>
                <path d="M243 96 Q224 140 232 210" />
                <path d="M176 90 Q160 150 186 214" />
                <path d="M200 70 Q182 130 204 222" />
              </g>
            </g>
            <path d="M237 94 Q251 90 262 101 L261 107 Q251 98 237 101 Z" fill={SW.cap} />
            {/* glasses */}
            <g stroke={SW.frame} strokeWidth={3.8}>
              <rect x={246} y={127} width={17} height={25} rx={5} fill="rgba(240,232,236,.12)" />
              <path d="M246 133 L228 134.5" fill="none" />
            </g>
          </g>
        </g>
      </g>
    </g>
  );
};
