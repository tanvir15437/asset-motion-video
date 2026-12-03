# Brand system — Tarikul Islam

All values are for a **1920×1080** canvas. For 1080×1920 vertical, keep the same
pixel sizes (the short side is the same 1080) and re-lay out, don't rescale.

## Identity

- Name: **Tarikul Islam** · Bangla: **তারিকুল ইসলাম**
- Role line: **UI/UX & Product Designer** · "2+ years designing apps, dashboards & websites"
- Logo: `assets/brand/logo-tarikul.svg` — blue `#2B6FF0` rounded square (rx 9 of 36
  = 25% radius) with a white glyph inside. `assets/brand/logo-mark.png` is the glyph
  alone (512×512, transparent) for animating the glyph separately from the tile.
- Social handles for the follow card (`src/brand/handles.ts`):

  ```ts
  export const handles = {
    linkedin:  { label: "linkedin.com/in/tarik23", url: "https://www.linkedin.com/in/tarik23/" },
    email:     { label: "tarikulislamtanvir85@gmail.com" },
    whatsapp:  { label: "+880 1726 512261" },
    dribbble:  { label: "dribbble.com/tarik15437", url: "https://dribbble.com/tarik15437", show: false },
    portfolio: { label: "tarikul.framer.ai", url: "https://tarikul.framer.ai", live: false },
  } as const;
  ```

  Follow card shows (Tarikul's choice, 2026-11-26): **LinkedIn, email, WhatsApp**.
  He explicitly approved showing email + WhatsApp number publicly. Dribbble is hidden.
  Portfolio site is **not finished yet** (`live: false`): leave it off; ask once per
  new video whether it's live.

## Colour tokens (`src/brand/tokens.ts`)

```ts
export const color = {
  blue:      "#2B6FF0", // B1 — the only accent. Spoken word, CTAs, highlights, logo
  blueHover: "#1F5AD1", // pressed / darker state
  blue100:   "#E8F0FE", // tinted surfaces, selection, chips
  blue50:    "#F4F8FF",
  ink:       "#0E1424", // primary text on light, dark background base
  ink2:      "#475069", // secondary text
  ink3:      "#8A93A8", // tertiary / placeholders
  line:      "#E4E8F0", // borders, dividers on light
  paper:     "#F6F8FC", // light background
  white:     "#FFFFFF",
  night:     "#080C18", // deepest dark background
  night2:    "#121A2E", // dark surface (cards on dark)
  success:   "#16A34A", warning: "#F59E0B", danger: "#E5484D", // only inside rebuilt UIs
} as const;
```

Never introduce another accent hue (no purple, no gradients into other hues).
Gradients are allowed only within the blue family (e.g. `#2B6FF0 → #5B8FF5`) or
blue glow on dark (`radial-gradient(#2B6FF0 at 30% opacity → transparent)`).

## Background modes (B1 "based on context")

Pick per scene by what it says, and change modes only at a cut:

| Mode | Base | Use for |
|------|------|---------|
| **Night** | `night` + soft blue radial glow (≤ 25% opacity) + optional 1px grid at 4% white | Hooks, logo moments, dramatic reveals, transitions between chapters |
| **Paper** | `paper` (optionally a faint 32px dot grid at `line`) | Showing rebuilt UIs, process/wireframes, explanations — the default for product shots |
| **Brand** | solid `blue` with white type | One punch moment per video (a key statement, the follow card background option) |
| **Project** | a tint derived from the featured project's own primary colour at ≤ 8% over `paper` | A project showcase where the app has its own brand colour |

Contrast rule: text on Night is `white`/`#C9D3EA`; text on Paper is `ink`/`ink2`.

## Typography (`src/brand/fonts.ts`)

```ts
import { loadFont as loadInstrument } from "@remotion/google-fonts/InstrumentSans";
import { loadFont as loadBengali } from "@remotion/google-fonts/NotoSansBengali";

loadInstrument("normal", { weights: ["400", "500", "600", "700"], subsets: ["latin"] });
loadBengali("normal", { weights: ["400", "500", "600", "700"], subsets: ["bengali"] });

export const fontStack = `"Instrument Sans", "Noto Sans Bengali", sans-serif`;
```

Type scale (px @1080p):

| Token | Size / weight / line-height / tracking | Use |
|-------|----------------------------------------|-----|
| display | 140 / 700 / 1.0 / -0.035em | Hook word, name reveal |
| h1 | 96 / 700 / 1.05 / -0.03em | Scene headlines |
| h2 | 64 / 600 / 1.1 / -0.02em | Project names, statements |
| h3 | 44 / 600 / 1.2 / -0.01em | Card titles |
| body | 32 / 500 / 1.4 / 0 | Supporting lines (minimum for text meant to be read) |
| label | 24 / 600 / 1.2 / 0.04em, uppercase (Latin only) | Tags, chips, eyebrows |
| subtitle | 40 / 600 / 1.35 | B5 caption pill |

Bangla adjustments: line-height +0.15 (conjuncts and matras need room), tracking 0
(never negative), never uppercase-style transforms, animate per word.

## Cards (B2) — `<BrandCard>`

Every card-like surface uses this. Radius and shadow are the brand signature.

```ts
export const radius = { card: 24, inner: 16, chip: 999, phone: 56, laptop: 18 };

export const shadow = {
  // soft, offset downward, two layers: a wide ambient + a tight contact shadow
  light: "0 28px 56px -16px rgba(14,20,36,0.18), 0 10px 20px -10px rgba(14,20,36,0.12)",
  lifted: "0 44px 80px -20px rgba(14,20,36,0.24), 0 14px 28px -12px rgba(14,20,36,0.14)",
  dark:  "0 30px 60px -18px rgba(0,0,0,0.55), 0 10px 22px -10px rgba(0,0,0,0.45)",
};
```

- On Paper: `background: white; border: 1px solid line; boxShadow: shadow.light`.
- On Night: `background: night2; border: 1px solid rgba(255,255,255,0.08); boxShadow: shadow.dark`.
- When a card lifts (hover/hero moment) interpolate to `shadow.lifted` and
  `translateY(-8px)` together — the shadow proves the lift.
- `overflow: hidden` on every card so inner content and any sheen respect the radius.
- Device frames (phone/laptop) are cards too: rounded + soft shadow below.

## Spacing & layout

- 8px grid. Safe areas: action-safe 5% inset (96px / 54px), title-safe 10% inset.
- Subtitle pill sits centred, bottom edge at 7% from the frame bottom (≈ 76px),
  inside title-safe horizontally.
- Generous whitespace: a frame shows one idea. Max ~3 text blocks per frame.

## Logo usage

- Minimum on-screen size 72px tile. Clear space = 0.5× tile on all sides.
- Allowed animations: tile scales up from 0.6 with spring (no overshoot > 1.06),
  glyph draws/fades in after the tile lands; hold ≥ 1 s.
- Never recolour the tile away from `#2B6FF0`; never put it on a blue background
  without a white plate (use a white BrandCard behind it).
