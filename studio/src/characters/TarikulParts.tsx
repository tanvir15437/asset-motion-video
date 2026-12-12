// Generated once from assets/characters/tarikul/character-sheet.html (v3 + fixes), now hand-maintained.
// Static SVG parts of the Tarikul character. Limbs and mouth are rigged in TarikulRig.tsx and passed in as slots.
import React from "react";

export type PartProps = {
  readonly bodyT: string; // upper-body breathing transform
  readonly headT: string; // head sway transform
  readonly blinkT: (eyeY: number) => string; // eyelid scale around the eye line
  readonly mouth: React.ReactNode; // rigged mouth (TarikulRig)
  readonly limbsBack: React.ReactNode; // arm skin (front) / back arm (side), drawn behind the shirt
  readonly limbsFront: React.ReactNode; // sleeves (front) / front arm (side), drawn over the shirt
  readonly legs?: React.ReactNode; // side view: rigged legs
};

export const TarikulDefs: React.FC = () => (
  <defs>

    {/* ---------- shading ---------- */}
    <radialGradient id="tk-skinFace" cx=".5" cy=".42" r=".62">
      <stop offset="0" stopColor="#D39C6E"/><stop offset=".72" stopColor="#C4875A"/><stop offset="1" stopColor="#A66D45"/>
    </radialGradient>
    <linearGradient id="tk-skinLimb" x1="0" x2="1">
      <stop offset="0" stopColor="#AE7146"/><stop offset=".45" stopColor="#CD9165"/><stop offset="1" stopColor="#AA6D43"/>
    </linearGradient>
    <linearGradient id="tk-skinNeck" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#9A6240"/><stop offset=".45" stopColor="#BC7F53"/><stop offset="1" stopColor="#C4875A"/>
    </linearGradient>
    <linearGradient id="tk-hairG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#2F2623"/><stop offset="1" stopColor="#141011"/>
    </linearGradient>
    <linearGradient id="tk-shirtG" x1="0" x2="1">
      <stop offset="0" stopColor="#14161C"/><stop offset=".5" stopColor="#23262F"/><stop offset="1" stopColor="#121419"/>
    </linearGradient>
    <linearGradient id="tk-jeansG" x1="0" x2="1">
      <stop offset="0" stopColor="#182E5C"/><stop offset=".5" stopColor="#26457F"/><stop offset="1" stopColor="#172C58"/>
    </linearGradient>
    <radialGradient id="tk-iris" cx=".45" cy=".4" r=".6">
      <stop offset="0" stopColor="#6A4630"/><stop offset="1" stopColor="#22140D"/>
    </radialGradient>

    {/* ---------- textures ---------- */}
    <filter id="tk-hairTex" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <filter id="tk-beardTex" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="1.5" numOctaves="2" seed="7" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="4.5" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.4 0 0 0 -0.45" result="speck"/>
      <feComposite in="speck" in2="d" operator="in" result="s"/>
      <feMerge><feMergeNode in="d"/><feMergeNode in="s"/></feMerge>
    </filter>

    {/* ============ HAND (back of hand, wrist at 0,0, fingers down, thumb toward +x) ============ */}
    <g id="tk-hand">
      {/* thumb */}
      <g transform="translate(13 8) rotate(-22)">
        <rect x="-4.6" y="0" width="9.6" height="36" rx="4.8" fill="url(#tk-skinLimb)" stroke="#8E5A38" strokeWidth=".9"/>
        <rect x="-2.6" y="27" width="5.6" height="7.6" rx="2.8" fill="#E2B595"/>
        <path d="M-3 16 q3.5 2 7 0" stroke="#8E5A38" strokeWidth=".9" fill="none"/>
      </g>
      {/* four separate fingers */}
      <g stroke="#8E5A38" strokeWidth=".9">
        <rect x="-17.6" y="38" width="7.2" height="27" rx="3.6" fill="url(#tk-skinLimb)"/>
        <rect x="-9.6"  y="40" width="7.8" height="33" rx="3.9" fill="url(#tk-skinLimb)"/>
        <rect x="-1.1"  y="40" width="8.1" height="37" rx="4.05" fill="url(#tk-skinLimb)"/>
        <rect x="7.6"   y="38" width="7.8" height="32" rx="3.9" fill="url(#tk-skinLimb)"/>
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
      <path d="M-10 0 Q-17 10 -17.5 24 L-17.6 42 Q-14.5 47 -10.6 44.6 Q-6.2 48.4 -1.6 45.6 Q3 49 7.4 45.6 Q11.8 48 15.6 43 Q18 26 16 12 Q13 4 10 0 Z" fill="url(#tk-skinLimb)"/>
      <path d="M-6 12 Q-4 24 -6 36 M2 12 Q2 24 2 37 M8 12 Q9 24 10 35" stroke="#A36A42" strokeWidth="1" fill="none" opacity=".4"/>
      <path d="M-14.5 44.5 q1.8 -1.2 3.6 0 M-6.6 45.6 q2 -1.3 4 0 M1.6 46 q2 -1.3 4 0 M9.8 45 q1.8 -1.2 3.6 0" stroke="#8E5A38" strokeWidth=".8" fill="none" opacity=".55"/>
    </g>

    {/* side hand: palm toward thigh, thumb forward (+x) */}
    <g id="tk-hand-side">
      {/* back fingers */}
      <rect x="-10" y="34" width="8" height="38" rx="4" fill="#B47850" stroke="#8E5A38" strokeWidth=".9"/>
      <rect x="-5" y="36" width="8" height="40" rx="4" fill="#BC7F55" stroke="#8E5A38" strokeWidth=".9"/>
      {/* index finger */}
      <rect x="1" y="36" width="8.6" height="35" rx="4.3" fill="url(#tk-skinLimb)" stroke="#8E5A38" strokeWidth=".9"/>
      <rect x="2.8" y="61" width="5" height="8" rx="2.5" fill="#E2B595"/>
      <path d="M2.4 50 q3 1.5 6 0" stroke="#8E5A38" strokeWidth=".9" fill="none"/>
      {/* hand body over the finger bases */}
      <path d="M-10 0 Q-13 14 -12 28 L-11 44 Q-4.5 49 1.5 45.6 Q6.5 49 10.6 44 L12 26 Q13 12 10 0 Z" fill="url(#tk-skinLimb)"/>
      {/* thumb */}
      <g transform="translate(9 10) rotate(-28)">
        <rect x="-4.6" y="0" width="9.4" height="33" rx="4.7" fill="url(#tk-skinLimb)" stroke="#8E5A38" strokeWidth=".9"/>
        <rect x="-2.6" y="24" width="5.4" height="7.4" rx="2.7" fill="#E2B595"/>
      </g>
    </g>

  </defs>
);

export const TarikulFront: React.FC<PartProps> = ({ bodyT, headT, blinkT, mouth, limbsBack, limbsFront }) => (
  <g>

      <ellipse cx="200" cy="834" rx="120" ry="13" fill="#0E1424" opacity=".09"/>
      {/* jeans */}
      <path d="M142 452 H258 L256 798 H208 L202 566 H198 L192 798 H144 Z" fill="url(#tk-jeansG)"/>
      <path d="M200 468 V566 M150 470 L152 796 M250 470 L248 796" stroke="#142852" strokeWidth="2" fill="none" opacity=".7"/>
      <path d="M160 640 Q170 646 182 640 M218 640 Q230 646 240 640" stroke="#142852" strokeWidth="1.6" fill="none" opacity=".6"/>
      <path d="M144 460 H256" stroke="#142852" strokeWidth="3"/>
      {/* sneakers */}
      <g id="tk-f-shoes">
        <path d="M134 794 H196 Q200 794 200 800 V818 Q200 824 194 824 H134 Q126 824 126 816 Q126 794 134 794 Z" fill="#fff" stroke="#DDE2EA" strokeWidth="2"/>
        <path d="M204 794 H266 Q274 794 274 816 Q274 824 266 824 H206 Q200 824 200 818 V800 Q200 794 204 794 Z" fill="#fff" stroke="#DDE2EA" strokeWidth="2"/>
        <rect x="126" y="816" width="74" height="8" rx="4" fill="#2B6FF0"/>
        <rect x="200" y="816" width="74" height="8" rx="4" fill="#2B6FF0"/>
        <path d="M150 800 h22 M152 806 h18 M228 800 h22 M230 806 h18" stroke="#C9D0DB" strokeWidth="1.6" strokeLinecap="round"/>
      </g>
      <g transform={bodyT}>
      {limbsBack}
      {/* neck */}
      <path d="M176 176 H224 V246 H176 Z" fill="url(#tk-skinNeck)"/>
      <path d="M190 214 Q200 222 210 214" stroke="#9A6240" strokeWidth="1.4" fill="none" opacity=".5"/>
      {/* t-shirt */}
      <path d="M152 232 Q200 258 248 232 L280 246 Q292 252 292 270 L262 304 V470 Q200 480 138 470 V304 L108 270 Q108 252 120 246 Z" fill="url(#tk-shirtG)"/>
      <path d="M152 232 Q200 258 248 232 L241 227 Q200 250 159 227 Z" fill="#0B0C10"/>
      <path d="M150 300 Q160 330 154 370 M246 300 Q240 340 248 380 M170 440 Q200 452 232 440" stroke="#0B0C10" strokeWidth="1.6" fill="none" opacity=".7"/>
      <rect x="226" y="290" width="16" height="16" rx="4.5" fill="#2B6FF0"/>
      {limbsFront}

      {/* head: realistic proportion (scaled down around the chin) */}
      <g transform={headT}>
      <g id="tk-f-head" transform="translate(200 205) scale(.84) translate(-200 -205)">
        {/* ears */}
        <g id="tk-f-ears">
          <path d="M152 122 Q133 117 132 140 Q132 165 154 166 Z" fill="url(#tk-skinLimb)"/>
          <path d="M147 129 Q138 131 138.5 142 Q139 153 147 156 M143 137 Q147 143 143 149" stroke="#8E5A38" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
          <path d="M248 122 Q267 117 268 140 Q268 165 246 166 Z" fill="url(#tk-skinLimb)"/>
          <path d="M253 129 Q262 131 261.5 142 Q261 153 253 156 M257 137 Q253 143 257 149" stroke="#8E5A38" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
        </g>
        {/* face */}
        <path d="M150 110 Q150 70 200 68 Q250 70 250 110 L251 140 Q250 170 238 186 Q222 204 200 207 Q178 204 162 186 Q150 170 149 140 Z" fill="url(#tk-skinFace)"/>
        {/* cheek / temple shading */}
        <path d="M152 118 Q150 150 162 176" stroke="#A66D45" strokeWidth="6" fill="none" opacity=".25" strokeLinecap="round"/>
        <path d="M248 118 Q250 150 238 176" stroke="#A66D45" strokeWidth="6" fill="none" opacity=".25" strokeLinecap="round"/>
        {/* beard: short boxed, clear gap around the lips */}
        <g id="tk-f-beard" filter="url(#tk-beardTex)" fill="#2E2420" opacity=".5">
          <path d="M149 120 H156 Q157 150 167 165 Q174 173 179 177 L182 187 Q189 195 200 196 Q211 195 218 187 L221 177 Q226 173 233 165 Q243 150 244 120 H251 L252 140 Q252 172 239 189 Q222 210 200 211 Q178 210 161 189 Q148 172 148 140 Z"/>
          {/* mustache (sits above the lip with a skin gap) */}
          <path d="M181 175 Q186 168 196 168.5 Q200 170 204 168.5 Q214 168 219 175 Q213 173.5 206 174 Q200 172.6 194 174 Q187 173.5 181 175 Z"/>
          {/* small chin patch under the lower lip */}
          <path d="M196 193 Q200 191.5 204 193 L203 197 H197 Z"/>
        </g>
        {/* lips */}
        {mouth}
        {/* nose */}
        <g id="tk-f-nose">
          <path d="M195 128 Q193 146 189.5 155" stroke="#A66D45" strokeWidth="3" fill="none" opacity=".35" strokeLinecap="round"/>
          <ellipse cx="200" cy="156" rx="7.5" ry="5.5" fill="#D6A074" opacity=".7"/>
          <path d="M190 155 Q186 160.5 191.5 163 M210 155 Q214 160.5 208.5 163" stroke="#8E5A38" strokeWidth="1.9" fill="none" strokeLinecap="round"/>
          <path d="M194 163 Q197 161.5 199 163 M201 163 Q203 161.5 206 163" stroke="#6E3E26" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
          <ellipse cx="201" cy="152" rx="2.4" ry="1.6" fill="#fff" opacity=".25"/>
        </g>
        {/* eyes */}
        <g id="tk-f-eyes" transform={blinkT(140.5)}>
          <path d="M166 141 Q175 133.5 185 141 Q175 146.5 166 141 Z" fill="#F3EEE9"/>
          <circle cx="175.6" cy="140.6" r="4.6" fill="url(#tk-iris)"/><circle cx="175.6" cy="140.6" r="2" fill="#0E0907"/>
          <circle cx="177.2" cy="139" r="1.2" fill="#fff"/>
          <path d="M165.5 141 Q175 132.8 185.5 141" stroke="#1B1716" strokeWidth="2.3" fill="none" strokeLinecap="round"/>
          <path d="M167 136 Q175 131 184 136" stroke="#8E5A38" strokeWidth="1.1" fill="none" opacity=".6"/>
          <path d="M168 143.5 Q175 147 183 143.5" stroke="#8E5A38" strokeWidth=".9" fill="none" opacity=".5"/>
          <path d="M215 141 Q225 133.5 234 141 Q225 146.5 215 141 Z" fill="#F3EEE9"/>
          <circle cx="224.4" cy="140.6" r="4.6" fill="url(#tk-iris)"/><circle cx="224.4" cy="140.6" r="2" fill="#0E0907"/>
          <circle cx="226" cy="139" r="1.2" fill="#fff"/>
          <path d="M214.5 141 Q225 132.8 234.5 141" stroke="#1B1716" strokeWidth="2.3" fill="none" strokeLinecap="round"/>
          <path d="M216 136 Q225 131 233 136" stroke="#8E5A38" strokeWidth="1.1" fill="none" opacity=".6"/>
          <path d="M217 143.5 Q225 147 232 143.5" stroke="#8E5A38" strokeWidth=".9" fill="none" opacity=".5"/>
        </g>
        {/* brows */}
        <g id="tk-f-brows" filter="url(#tk-hairTex)" fill="#1B1716">
          <path d="M161 122 Q170 115 182 115.5 Q188 116 192 118 L191 122.5 Q182 119.6 172 120.6 Q166 121.6 162 125 Z"/>
          <path d="M208 118 Q212 116 218 115.5 Q230 115 239 122 L238 125 Q234 121.6 228 120.6 Q218 119.6 209 122.5 Z"/>
        </g>
        {/* glasses */}
        <g id="tk-f-glasses" stroke="#121212" strokeWidth="4.2">
          <rect x="157" y="128" width="37" height="26" rx="6" fill="rgba(232,240,254,.14)"/>
          <rect x="206" y="128" width="37" height="26" rx="6" fill="rgba(232,240,254,.14)"/>
          <path d="M194 136 Q200 132.5 206 136 M157 133 L149 131 M243 133 L251 131" fill="none"/>
          <path d="M162 134 L169 130 M211 134 L218 130" stroke="#fff" strokeWidth="1.8" opacity=".55"/>
        </g>
        {/* hair: short faded sides, longer textured top swept to the right */}
        <g id="tk-f-hair" filter="url(#tk-hairTex)">
          <path d="M149 126 Q146 100 152 92 L158 92 Q155 108 156 126 Z" fill="#1B1716" opacity=".55"/>
          <path d="M251 126 Q254 100 248 92 L242 92 Q245 108 244 126 Z" fill="#1B1716" opacity=".55"/>
          <path d="M152 112 Q154 96 166 92 Q186 90 200 93 Q216 90 234 92 Q246 96 248 112 L246 100 Q236 90 216 92 Q200 96 184 92 Q164 92 154 104 Z" fill="#1B1716" opacity=".35"/>
          <path d="M150 104 Q146 58 196 49 Q244 43 253 86 Q254 96 250 104 Q238 86 216 88 Q192 90 172 86 Q158 90 152 104 Z" fill="url(#tk-hairG)"/>
          <path d="M156 84 Q170 40 222 38 Q258 42 256 78 Q244 60 224 60 Q200 56 178 68 Q164 74 156 84 Z" fill="#2B2320"/>
          <g stroke="#463B36" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity=".9">
            <path d="M160 82 Q178 54 214 48"/><path d="M168 78 Q190 56 232 54"/><path d="M176 74 Q202 58 244 64"/>
            <path d="M186 70 Q214 60 250 74"/><path d="M164 92 Q186 74 220 74"/><path d="M196 84 Q222 74 248 86"/>
          </g>
          <g stroke="#0E0B0B" strokeWidth="1.4" fill="none" strokeLinecap="round" opacity=".8">
            <path d="M172 64 Q196 46 234 46"/><path d="M182 80 Q210 66 240 72"/><path d="M158 96 Q170 84 190 80"/>
          </g>
        </g>
      </g>
      </g>
      </g>
  </g>
);

export const TarikulSide: React.FC<PartProps> = ({ bodyT, headT, blinkT, mouth, limbsBack, limbsFront, legs }) => (
  <g>

      <ellipse cx="208" cy="834" rx="90" ry="13" fill="#0E1424" opacity=".09"/>
      {legs}
      <g transform={bodyT}>
      {limbsBack}
      {/* neck */}
      <path d="M194 180 H236 V248 H194 Z" fill="url(#tk-skinNeck)"/>
      {/* t-shirt */}
      <path d="M172 238 Q206 228 242 238 Q258 252 258 292 V470 Q214 480 172 470 Q166 362 166 292 Q166 252 172 238 Z" fill="url(#tk-shirtG)"/>
      <path d="M194 236 Q218 248 240 238 L238 231 Q218 242 196 229 Z" fill="#0B0C10"/>
      <path d="M176 360 Q172 410 178 460 M250 300 Q254 360 252 420" stroke="#0B0C10" strokeWidth="1.6" fill="none" opacity=".7"/>
      {limbsFront}
      {/* head */}
      <g transform={headT}>
      <g id="tk-s-head" transform="translate(214 207) scale(.84) translate(-214 -207)">
        {/* face profile */}
        <path d="M162 100 Q168 58 210 52 Q254 54 260 96 L262 116 Q262 124 266 130 L278 147 Q281 154 274 157 L266 159 Q263 160 262 162 Q266 166 265 170 Q262 173 260 174 Q264 177 262 181 Q258 184 257 186 Q263 192 261 200 Q258 207 248 209 L218 209 Q198 204 188 190 Q160 172 160 132 Z" fill="url(#tk-skinFace)"/>
        {/* nose detail */}
        <path d="M264 155 Q268 152.5 272 155.5" stroke="#6E3E26" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
        <path d="M258 138 Q264 146 268 151" stroke="#A66D45" strokeWidth="2" fill="none" opacity=".5" strokeLinecap="round"/>
        <path d="M256 160 Q262 152 268 156" stroke="#8E5A38" strokeWidth="1.5" fill="none" opacity=".6"/>
        {/* lips */}
        {mouth}
        {/* beard: jawline band, gap kept behind the lips */}
        <g filter="url(#tk-beardTex)" fill="#2E2420" opacity=".5">
          <path d="M213 122 H221 Q220 152 228 167 Q236 177 249 178 Q251 184 253 189 Q260 193 261 200 Q258 207 248 210 L218 210 Q203 207 195 198 Q205 182 209 160 Z"/>
          <path d="M251 164.5 Q256 160.5 262.5 161.5 Q259 165 251 166.5 Z"/>
        </g>
        {/* eye */}
        <g transform={blinkT(139)}>
        <path d="M246 140 Q253 133.5 260 137.5 Q256 143.5 246 140 Z" fill="#F3EEE9"/>
        <circle cx="254.6" cy="139" r="3.5" fill="url(#tk-iris)"/><circle cx="255.6" cy="138" r="1" fill="#fff"/>
        <path d="M245.5 140 Q253 132.8 260.5 137" stroke="#1B1716" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M247 135 Q253 131 259 133.5" stroke="#8E5A38" strokeWidth="1" fill="none" opacity=".6"/>
        </g>
        <path filter="url(#tk-hairTex)" d="M240 121 Q252 114.5 264 119 L263 123 Q252 119.8 241 125 Z" fill="#1B1716"/>
        {/* glasses */}
        <g stroke="#121212" strokeWidth="4.2">
          <rect x="245" y="127" width="18" height="26" rx="5" fill="rgba(232,240,254,.14)"/>
          <path d="M245 133 L206 135" fill="none"/>
        </g>
        {/* hair */}
        <g filter="url(#tk-hairTex)">
          <path d="M163 104 Q154 146 168 170 Q176 176 185 174 Q185 146 194 120 Q180 112 163 104 Z" fill="url(#tk-hairG)"/>
          <path d="M168 168 Q174 178 182 181 L189 180 L185 172 Q176 175 168 168 Z" fill="#1B1716" opacity=".45"/>
          <g stroke="#463B36" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity=".8">
            <path d="M168 112 Q162 136 170 160"/><path d="M178 116 Q172 140 178 166"/><path d="M188 122 Q182 142 184 168"/>
          </g>
          <path d="M194 118 Q186 122 186 132 L190 126 Q196 120 206 119 Z" fill="#1B1716" opacity=".5"/>
          <path d="M162 116 Q152 66 204 50 Q256 40 266 84 Q268 98 262 106 Q250 92 232 94 Q220 96 218 112 L216 122 Q205 117 194 120 Q178 116 162 116 Z" fill="url(#tk-hairG)"/>
          <path d="M190 60 Q230 28 272 64 Q250 56 228 62 Q208 56 190 60 Z" fill="#2B2320"/>
          <g stroke="#463B36" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity=".9">
            <path d="M172 90 Q196 58 240 54"/><path d="M180 100 Q206 72 254 70"/><path d="M196 104 Q224 84 262 92"/><path d="M168 76 Q190 52 228 46"/>
          </g>
          <path d="M186 82 Q214 64 250 64 M176 104 Q196 88 222 86" stroke="#0E0B0B" strokeWidth="1.4" fill="none" opacity=".8"/>
        </g>
        {/* ear */}
        <path d="M194 126 Q211 122 212 142 Q212 161 196 160 Q188 156 188 143 Q188 130 194 126 Z" fill="url(#tk-skinLimb)"/>
        <path d="M199 132 Q207 136 206 145 Q205 153 198 155 M199 139 Q202 143 199 148" stroke="#8E5A38" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
      </g>
      </g>
      </g>
  </g>
);
