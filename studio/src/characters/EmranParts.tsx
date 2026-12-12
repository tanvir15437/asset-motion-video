// Static SVG parts of Emran (Tarikul's father, 35-40 yrs): tupi (prayer cap), full beard with a little grey,
// off-white panjabi + pajama, sandals. Built from TarikulParts (same face/skeleton, so the family resemblance holds).
// Limbs are rigged in EmranRig.tsx, mouth + pose maths come from TarikulRig.tsx. Ids are prefixed `em-`.
import React from "react";

export type EmranPartProps = {
  readonly bodyT: string; // upper-body breathing transform
  readonly headT: string; // head sway transform
  readonly blinkT: (eyeY: number) => string; // eyelid scale around the eye line
  readonly mouth: React.ReactNode; // rigged mouth (TarikulRig)
  readonly limbsBack: React.ReactNode; // arm skin (front) / back arm (side), drawn behind the shirt
  readonly limbsFront: React.ReactNode; // sleeves (front) / front arm (side), drawn over the shirt
  readonly legs?: React.ReactNode; // side view: rigged legs
};

export const EmranDefs: React.FC = () => (
  <defs>

    {/* ---------- shading ---------- */}
    <radialGradient id="em-skinFace" cx=".5" cy=".42" r=".62">
      <stop offset="0" stopColor="#D39C6E"/><stop offset=".72" stopColor="#C4875A"/><stop offset="1" stopColor="#A66D45"/>
    </radialGradient>
    <linearGradient id="em-skinLimb" x1="0" x2="1">
      <stop offset="0" stopColor="#AE7146"/><stop offset=".45" stopColor="#CD9165"/><stop offset="1" stopColor="#AA6D43"/>
    </linearGradient>
    <linearGradient id="em-skinNeck" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#9A6240"/><stop offset=".45" stopColor="#BC7F53"/><stop offset="1" stopColor="#C4875A"/>
    </linearGradient>
    <linearGradient id="em-hairG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#2F2623"/><stop offset="1" stopColor="#141011"/>
    </linearGradient>
    <linearGradient id="em-shirtG" x1="0" x2="1">
      <stop offset="0" stopColor="#14161C"/><stop offset=".5" stopColor="#23262F"/><stop offset="1" stopColor="#121419"/>
    </linearGradient>
    <linearGradient id="em-jeansG" x1="0" x2="1">
      <stop offset="0" stopColor="#182E5C"/><stop offset=".5" stopColor="#26457F"/><stop offset="1" stopColor="#172C58"/>
    </linearGradient>
    <radialGradient id="em-iris" cx=".45" cy=".4" r=".6">
      <stop offset="0" stopColor="#6A4630"/><stop offset="1" stopColor="#22140D"/>
    </radialGradient>

    <linearGradient id="em-panjabiG" x1="0" x2="1">
      <stop offset="0" stopColor="#DCD4C5"/><stop offset=".5" stopColor="#F4F0E8"/><stop offset="1" stopColor="#D9D0C0"/>
    </linearGradient>
    <linearGradient id="em-pajamaG" x1="0" x2="1">
      <stop offset="0" stopColor="#E2DED6"/><stop offset=".5" stopColor="#F7F5F1"/><stop offset="1" stopColor="#DEDAD1"/>
    </linearGradient>
    <pattern id="em-crochet" patternUnits="userSpaceOnUse" width="9" height="8">
      <rect width="9" height="8" fill="#F8F6F1"/>
      <circle cx="4.5" cy="4" r="2" fill="none" stroke="#D9D3C7" strokeWidth="1"/>
    </pattern>

    {/* ---------- textures ---------- */}
    <filter id="em-hairTex" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <filter id="em-beardTex" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="1.5" numOctaves="2" seed="7" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="4.5" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.4 0 0 0 -0.45" result="speck"/>
      <feComposite in="speck" in2="d" operator="in" result="s"/>
      <feMerge><feMergeNode in="d"/><feMergeNode in="s"/></feMerge>
    </filter>

    {/* ============ HAND (back of hand, wrist at 0,0, fingers down, thumb toward +x) ============ */}
    <g id="em-hand">
      {/* thumb */}
      <g transform="translate(13 8) rotate(-22)">
        <rect x="-4.6" y="0" width="9.6" height="36" rx="4.8" fill="url(#em-skinLimb)" stroke="#8E5A38" strokeWidth=".9"/>
        <rect x="-2.6" y="27" width="5.6" height="7.6" rx="2.8" fill="#E2B595"/>
        <path d="M-3 16 q3.5 2 7 0" stroke="#8E5A38" strokeWidth=".9" fill="none"/>
      </g>
      {/* four separate fingers */}
      <g stroke="#8E5A38" strokeWidth=".9">
        <rect x="-17.6" y="38" width="7.2" height="27" rx="3.6" fill="url(#em-skinLimb)"/>
        <rect x="-9.6"  y="40" width="7.8" height="33" rx="3.9" fill="url(#em-skinLimb)"/>
        <rect x="-1.1"  y="40" width="8.1" height="37" rx="4.05" fill="url(#em-skinLimb)"/>
        <rect x="7.6"   y="38" width="7.8" height="32" rx="3.9" fill="url(#em-skinLimb)"/>
      </g>
      {/* nails */}
      <g fill="#E2B595">
        <rect x="-16.2" y="56" width="4.4" height="7.4" rx="2.2"/>
        <rect x="-8.2"  y="64" width="5" height="7.6" rx="2.5"/>
        <rect x="0.4"   y="68" width="5.1" height="7.8" rx="2.55"/>
        <rect x="9"     y="61" width="5" height="7.6" rx="2.5"/>
      </g>
      {/* knuckle creases */}
      <g stroke="#8E5A38" strokeWidth=".9" fill="none" opacity=".8">
        <path d="M-16.2 50 q2.2 1.4 4.4 0 M-8.2 54 q2.5 1.5 5 0 M0.4 56 q2.6 1.5 5.2 0 M9 52 q2.5 1.5 5 0"/>
      </g>
      {/* back of hand: drawn over the finger bases, knuckle bumps along the bottom edge */}
      <path d="M-10 0 Q-17 10 -17.5 24 L-17.6 42 Q-14.5 47 -10.6 44.6 Q-6.2 48.4 -1.6 45.6 Q3 49 7.4 45.6 Q11.8 48 15.6 43 Q18 26 16 12 Q13 4 10 0 Z" fill="url(#em-skinLimb)"/>
      <path d="M-6 12 Q-4 24 -6 36 M2 12 Q2 24 2 37 M8 12 Q9 24 10 35" stroke="#A36A42" strokeWidth="1" fill="none" opacity=".4"/>
      <path d="M-14.5 44.5 q1.8 -1.2 3.6 0 M-6.6 45.6 q2 -1.3 4 0 M1.6 46 q2 -1.3 4 0 M9.8 45 q1.8 -1.2 3.6 0" stroke="#8E5A38" strokeWidth=".8" fill="none" opacity=".55"/>
    </g>

    {/* side hand: palm toward thigh, thumb forward (+x) */}
    <g id="em-hand-side">
      {/* back fingers */}
      <rect x="-10" y="34" width="8" height="38" rx="4" fill="#B47850" stroke="#8E5A38" strokeWidth=".9"/>
      <rect x="-5" y="36" width="8" height="40" rx="4" fill="#BC7F55" stroke="#8E5A38" strokeWidth=".9"/>
      {/* index finger */}
      <rect x="1" y="36" width="8.6" height="35" rx="4.3" fill="url(#em-skinLimb)" stroke="#8E5A38" strokeWidth=".9"/>
      <rect x="2.8" y="61" width="5" height="8" rx="2.5" fill="#E2B595"/>
      <path d="M2.4 50 q3 1.5 6 0" stroke="#8E5A38" strokeWidth=".9" fill="none"/>
      {/* hand body over the finger bases */}
      <path d="M-10 0 Q-13 14 -12 28 L-11 44 Q-4.5 49 1.5 45.6 Q6.5 49 10.6 44 L12 26 Q13 12 10 0 Z" fill="url(#em-skinLimb)"/>
      {/* thumb */}
      <g transform="translate(9 10) rotate(-28)">
        <rect x="-4.6" y="0" width="9.4" height="33" rx="4.7" fill="url(#em-skinLimb)" stroke="#8E5A38" strokeWidth=".9"/>
        <rect x="-2.6" y="24" width="5.4" height="7.4" rx="2.7" fill="#E2B595"/>
      </g>
    </g>

  </defs>
);

export const EmranFront: React.FC<EmranPartProps> = ({ bodyT, headT, blinkT, mouth, limbsBack, limbsFront }) => (
  <g>

      <ellipse cx="200" cy="834" rx="120" ry="13" fill="#0E1424" opacity=".09"/>
      {/* pajama: straight white legs */}
      <path d="M150 600 H198 L195 796 H152 Z" fill="url(#em-pajamaG)"/>
      <path d="M202 600 H250 L248 796 H205 Z" fill="url(#em-pajamaG)"/>
      <path d="M166 660 Q170 730 166 790 M234 660 Q230 730 234 790" stroke="#CFCAC0" strokeWidth="1.6" fill="none"/>
      {/* bare feet in brown sandals */}
      <g id="em-f-sandals">
        <path d="M140 800 Q168 790 196 798 L198 818 H136 Q132 808 140 800 Z" fill="url(#em-skinLimb)"/>
        <path d="M204 798 Q232 790 260 800 Q268 808 264 818 H202 Z" fill="url(#em-skinLimb)"/>
        <path d="M144 806 Q170 798 194 806 M206 806 Q230 798 256 806" stroke="#5B3A26" strokeWidth="7" fill="none" strokeLinecap="round"/>
        <rect x="132" y="816" width="68" height="8" rx="3" fill="#4A2E1E"/>
        <rect x="200" y="816" width="68" height="8" rx="3" fill="#4A2E1E"/>
      </g>
      <g transform={bodyT}>
      {limbsBack}
      {/* neck */}
      <path d="M176 176 H224 V246 H176 Z" fill="url(#em-skinNeck)"/>
      <path d="M190 214 Q200 222 210 214" stroke="#9A6240" strokeWidth="1.4" fill="none" opacity=".5"/>
      {/* panjabi: knee length, band collar, button placket, side slits */}
      <path d="M152 232 Q200 252 248 232 L280 246 Q292 252 292 270 L270 304 L282 640 Q200 652 118 640 L130 304 L108 270 Q108 252 120 246 Z" fill="url(#em-panjabiG)"/>
      <path d="M176 230 Q200 244 224 230 L226 238 Q200 252 174 238 Z" fill="#E6DFD2" stroke="#CFC6B6" strokeWidth="1.4"/>
      <path d="M193 242 V350 H207 V242" fill="#EEE8DD" stroke="#CFC6B6" strokeWidth="1.4"/>
      <g fill="#BFB4A1"><circle cx="200" cy="262" r="2.6"/><circle cx="200" cy="290" r="2.6"/><circle cx="200" cy="318" r="2.6"/></g>
      <path d="M150 320 Q146 470 136 630 M250 320 Q254 470 264 630 M126 560 L120 640 M274 560 L280 640" stroke="#CFC6B6" strokeWidth="1.6" fill="none"/>
      <path d="M120 628 Q200 640 280 628" stroke="#CFC6B6" strokeWidth="2" fill="none"/>
      {limbsFront}

      {/* head: realistic proportion (scaled down around the chin) */}
      <g transform={headT}>
      <g id="em-f-head" transform="translate(200 205) scale(.84) translate(-200 -205)">
        {/* ears */}
        <g id="em-f-ears">
          <path d="M152 122 Q133 117 132 140 Q132 165 154 166 Z" fill="url(#em-skinLimb)"/>
          <path d="M147 129 Q138 131 138.5 142 Q139 153 147 156 M143 137 Q147 143 143 149" stroke="#8E5A38" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
          <path d="M248 122 Q267 117 268 140 Q268 165 246 166 Z" fill="url(#em-skinLimb)"/>
          <path d="M253 129 Q262 131 261.5 142 Q261 153 253 156 M257 137 Q253 143 257 149" stroke="#8E5A38" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
        </g>
        {/* face */}
        <path d="M150 110 Q150 70 200 68 Q250 70 250 110 L251 140 Q250 170 238 186 Q222 204 200 207 Q178 204 162 186 Q150 170 149 140 Z" fill="url(#em-skinFace)"/>
        {/* cheek / temple shading */}
        <path d="M152 118 Q150 150 162 176" stroke="#A66D45" strokeWidth="6" fill="none" opacity=".25" strokeLinecap="round"/>
        <path d="M248 118 Q250 150 238 176" stroke="#A66D45" strokeWidth="6" fill="none" opacity=".25" strokeLinecap="round"/>
        {/* beard: short boxed, clear gap around the lips */}
        <g id="em-f-beard" filter="url(#em-beardTex)" fill="#231B18" opacity=".86">
          <path d="M148 116 H156 Q157 150 167 165 Q174 173 179 177 L182 188 Q189 196 200 197 Q211 196 218 188 L221 177 Q226 173 233 165 Q243 150 244 116 H252 L253 140 Q255 180 241 204 Q224 230 200 234 Q176 230 159 204 Q145 180 147 140 Z"/>
          <path d="M179 176 Q185 166.5 196 167 Q200 168.6 204 167 Q215 166.5 221 176 Q213 173.6 206 174 Q200 172.4 194 174 Q187 173.6 179 176 Z"/>
        </g>
        <g stroke="#A49C94" strokeWidth="1.3" fill="none" strokeLinecap="round" opacity=".75">
          <path d="M186 206 l2 9 M200 212 l0 10 M213 205 l-2 9 M170 190 l3 8 M230 190 l-3 8 M194 220 l1 6 M206 220 l-1 6"/>
        </g>
        {/* age lines: forehead, smile folds, under-eye */}
        <g stroke="#9A6240" fill="none" strokeLinecap="round" opacity=".38">
          <path d="M172 104 Q200 98 228 104" strokeWidth="1.4"/>
          <path d="M178 111 Q200 106 222 111" strokeWidth="1.2"/>
          <path d="M184 159 Q177 170 178 180 M216 159 Q223 170 222 180" strokeWidth="1.6"/>
          <path d="M168 147 Q175 150.5 183 147 M217 147 Q225 150.5 232 147" strokeWidth="1"/>
        </g>
        {/* lips */}
        {mouth}
        {/* nose */}
        <g id="em-f-nose">
          <path d="M195 128 Q193 146 189.5 155" stroke="#A66D45" strokeWidth="3" fill="none" opacity=".35" strokeLinecap="round"/>
          <ellipse cx="200" cy="156" rx="7.5" ry="5.5" fill="#D6A074" opacity=".7"/>
          <path d="M190 155 Q186 160.5 191.5 163 M210 155 Q214 160.5 208.5 163" stroke="#8E5A38" strokeWidth="1.9" fill="none" strokeLinecap="round"/>
          <path d="M194 163 Q197 161.5 199 163 M201 163 Q203 161.5 206 163" stroke="#6E3E26" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
          <ellipse cx="201" cy="152" rx="2.4" ry="1.6" fill="#fff" opacity=".25"/>
        </g>
        {/* eyes */}
        <g id="em-f-eyes" transform={blinkT(140.5)}>
          <path d="M166 141 Q175 133.5 185 141 Q175 146.5 166 141 Z" fill="#F3EEE9"/>
          <circle cx="175.6" cy="140.6" r="4.6" fill="url(#em-iris)"/><circle cx="175.6" cy="140.6" r="2" fill="#0E0907"/>
          <circle cx="177.2" cy="139" r="1.2" fill="#fff"/>
          <path d="M165.5 141 Q175 132.8 185.5 141" stroke="#1B1716" strokeWidth="2.3" fill="none" strokeLinecap="round"/>
          <path d="M167 136 Q175 131 184 136" stroke="#8E5A38" strokeWidth="1.1" fill="none" opacity=".6"/>
          <path d="M168 143.5 Q175 147 183 143.5" stroke="#8E5A38" strokeWidth=".9" fill="none" opacity=".5"/>
          <path d="M215 141 Q225 133.5 234 141 Q225 146.5 215 141 Z" fill="#F3EEE9"/>
          <circle cx="224.4" cy="140.6" r="4.6" fill="url(#em-iris)"/><circle cx="224.4" cy="140.6" r="2" fill="#0E0907"/>
          <circle cx="226" cy="139" r="1.2" fill="#fff"/>
          <path d="M214.5 141 Q225 132.8 234.5 141" stroke="#1B1716" strokeWidth="2.3" fill="none" strokeLinecap="round"/>
          <path d="M216 136 Q225 131 233 136" stroke="#8E5A38" strokeWidth="1.1" fill="none" opacity=".6"/>
          <path d="M217 143.5 Q225 147 232 143.5" stroke="#8E5A38" strokeWidth=".9" fill="none" opacity=".5"/>
        </g>
        {/* brows */}
        <g id="em-f-brows" filter="url(#em-hairTex)" fill="#1B1716">
          <path d="M161 122 Q170 115 182 115.5 Q188 116 192 118 L191 122.5 Q182 119.6 172 120.6 Q166 121.6 162 125 Z"/>
          <path d="M208 118 Q212 116 218 115.5 Q230 115 239 122 L238 125 Q234 121.6 228 120.6 Q218 119.6 209 122.5 Z"/>
        </g>
        {/* short hair at the temples, under the tupi */}
        <g filter="url(#em-hairTex)">
          <path d="M149 128 Q146 104 152 96 L160 96 Q156 110 157 128 Z" fill="#1B1716" opacity=".75"/>
          <path d="M251 128 Q254 104 248 96 L240 96 Q244 110 243 128 Z" fill="#1B1716" opacity=".75"/>
          <path d="M152 100 Q200 90 248 100 L248 106 Q200 96 152 106 Z" fill="#2B2320"/>
        </g>
        {/* tupi: white crochet prayer cap */}
        <g id="em-f-tupi">
          <path d="M148 100 Q146 50 200 46 Q254 50 252 100 Q200 88 148 100 Z" fill="url(#em-crochet)"/>
          <path d="M148 100 Q200 88 252 100 L252 92 Q200 80 148 92 Z" fill="#EFEBE3"/>
          <path d="M150 92 Q200 80 250 92" stroke="#D6D0C4" strokeWidth="1.4" fill="none"/>
          <path d="M160 70 Q200 54 240 70" stroke="#E6E1D7" strokeWidth="3" fill="none" opacity=".8"/>
          <path d="M148 100 Q146 50 200 46 Q254 50 252 100" stroke="#D6D0C4" strokeWidth="1.4" fill="none"/>
        </g>
      </g>
      </g>
      </g>
  </g>
);

export const EmranSide: React.FC<EmranPartProps & { hemShift?: number }> = ({ bodyT, headT, blinkT, mouth, limbsBack, limbsFront, legs, hemShift = 0 }) => (
  <g>

      <ellipse cx="208" cy="834" rx="90" ry="13" fill="#0E1424" opacity=".09"/>
      {legs}
      <g transform={bodyT}>
      {limbsBack}
      {/* neck */}
      <path d="M194 180 H236 V248 H194 Z" fill="url(#em-skinNeck)"/>
      {/* panjabi (hem sways a little while walking) */}
      <path d={`M172 238 Q206 228 242 238 Q258 252 258 292 L${270 + hemShift} 640 Q214 652 ${160 + hemShift} 640 L166 292 Q166 252 172 238 Z`} fill="url(#em-panjabiG)"/>
      <path d="M200 232 Q220 240 242 236 L244 244 Q220 250 198 240 Z" fill="#E6DFD2" stroke="#CFC6B6" strokeWidth="1.4"/>
      <path d={`M176 360 Q172 500 ${168 + hemShift * 0.8} 630 M250 300 Q256 470 ${262 + hemShift * 0.8} 630`} stroke="#CFC6B6" strokeWidth="1.6" fill="none"/>
      <path d={`M${162 + hemShift} 628 Q214 640 ${268 + hemShift} 628`} stroke="#CFC6B6" strokeWidth="2" fill="none"/>
      {limbsFront}
      {/* head */}
      <g transform={headT}>
      <g id="em-s-head" transform="translate(214 207) scale(.84) translate(-214 -207)">
        {/* face profile */}
        <path d="M162 100 Q168 58 210 52 Q254 54 260 96 L262 116 Q262 124 266 130 L278 147 Q281 154 274 157 L266 159 Q263 160 262 162 Q266 166 265 170 Q262 173 260 174 Q264 177 262 181 Q258 184 257 186 Q263 192 261 200 Q258 207 248 209 L218 209 Q198 204 188 190 Q160 172 160 132 Z" fill="url(#em-skinFace)"/>
        {/* nose detail */}
        <path d="M264 155 Q268 152.5 272 155.5" stroke="#6E3E26" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
        <path d="M258 138 Q264 146 268 151" stroke="#A66D45" strokeWidth="2" fill="none" opacity=".5" strokeLinecap="round"/>
        <path d="M256 160 Q262 152 268 156" stroke="#8E5A38" strokeWidth="1.5" fill="none" opacity=".6"/>
        {/* lips */}
        {mouth}
        {/* beard: full, down past the chin */}
        <g filter="url(#em-beardTex)" fill="#231B18" opacity=".86">
          <path d="M213 120 H221 Q220 152 228 167 Q236 177 249 178 Q251 184 253 189 Q263 195 264 206 Q262 226 246 233 L222 233 Q202 228 192 208 Q205 182 209 160 Z"/>
          <path d="M250 163.5 Q256 159 263 160.5 Q259 165 250 166.5 Z"/>
        </g>
        <path d="M232 212 l3 9 M246 214 l1 9 M222 200 l4 8" stroke="#A49C94" strokeWidth="1.3" fill="none" strokeLinecap="round" opacity=".75"/>
        <path d="M244 160 Q240 170 242 178" stroke="#9A6240" strokeWidth="1.6" fill="none" opacity=".38" strokeLinecap="round"/>
        {/* eye */}
        <g transform={blinkT(139)}>
        <path d="M246 140 Q253 133.5 260 137.5 Q256 143.5 246 140 Z" fill="#F3EEE9"/>
        <circle cx="254.6" cy="139" r="3.5" fill="url(#em-iris)"/><circle cx="255.6" cy="138" r="1" fill="#fff"/>
        <path d="M245.5 140 Q253 132.8 260.5 137" stroke="#1B1716" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M247 135 Q253 131 259 133.5" stroke="#8E5A38" strokeWidth="1" fill="none" opacity=".6"/>
        </g>
        <path filter="url(#em-hairTex)" d="M240 121 Q252 114.5 264 119 L263 123 Q252 119.8 241 125 Z" fill="#1B1716"/>
        {/* hair */}
        <g filter="url(#em-hairTex)">
          <path d="M163 104 Q154 146 168 170 Q176 176 185 174 Q185 146 194 120 Q180 112 163 104 Z" fill="url(#em-hairG)"/>
          <path d="M168 168 Q174 178 182 181 L189 180 L185 172 Q176 175 168 168 Z" fill="#1B1716" opacity=".45"/>
          <g stroke="#463B36" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity=".8">
            <path d="M168 112 Q162 136 170 160"/><path d="M178 116 Q172 140 178 166"/><path d="M188 122 Q182 142 184 168"/>
          </g>
          <path d="M194 118 Q186 122 186 132 L190 126 Q196 120 206 119 Z" fill="#1B1716" opacity=".5"/>
          <path d="M162 116 Q160 104 166 100 L212 108 Q214 116 216 122 Q205 117 194 120 Q178 116 162 116 Z" fill="url(#em-hairG)"/>
        </g>
        {/* tupi */}
        <g>
          <path d="M160 108 Q154 52 212 46 Q262 48 264 100 Q212 92 160 108 Z" fill="url(#em-crochet)"/>
          <path d="M160 108 Q212 92 264 100 L264 92 Q212 84 158 100 Z" fill="#EFEBE3"/>
          <path d="M160 100 Q212 84 264 92" stroke="#D6D0C4" strokeWidth="1.4" fill="none"/>
          <path d="M160 108 Q154 52 212 46 Q262 48 264 100" stroke="#D6D0C4" strokeWidth="1.4" fill="none"/>
        </g>
        {/* ear */}
        <path d="M194 126 Q211 122 212 142 Q212 161 196 160 Q188 156 188 143 Q188 130 194 126 Z" fill="url(#em-skinLimb)"/>
        <path d="M199 132 Q207 136 206 145 Q205 153 198 155 M199 139 Q202 143 199 148" stroke="#8E5A38" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
      </g>
      </g>
      </g>
  </g>
);
