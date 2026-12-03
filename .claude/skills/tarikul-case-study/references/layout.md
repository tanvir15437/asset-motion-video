# Layout + theming

Start every page from `assets/template.html`. Copy it to `case-studies/<slug>/index.html`.

## Page anatomy (from the Ungrammary references)

- **Container** max 1120px, centred, 24px gutter on mobile.
- **Hero band** on `--surface-alt` (light grey): eyebrow (project name, small) → display
  headline (serif or project display font, 56–72px desktop / 36–40px mobile, tight leading,
  max ~16ch per line) → hero media (rounded 16px, 16:9) → meta row (3–4 columns).
- **Section rows**: 2-column grid — 200px label column (UPPERCASE, bold, 15px) + content
  column (max ~720px). On mobile the label sits above the content.
- **Alternating bands**: CHALLENGES / STRATEGY / IMPACT on `--surface-alt`; others white.
- **Sub-blocks** inside a section: h3 (24px, semibold) + body (17px, muted, 1.6 line-height).
- **Feature block**: text left (40%) + visual right (60%), or full-width visual under text.
- **Cards**: radius 16px, 1px subtle border, soft tinted backgrounds (`--tint-1..3`), light shadow.
- **Stat ladder**: big light numbers (display font) with label + dotted rule, stacked.
- **Quote card**: large serif quote, name + title below, optional logo.
- **Closing**: "Next case study" link + CTA band with his name (his brand).

## Theming (rule C2)

Every page has ONE theme block at the top of `<style>`. Fill it from the project:

```css
:root {
  --font-display: "<project display or a fitting serif>", serif;
  --font-body: "<project UI font>", sans-serif;
  --accent: <project primary>;      /* links, highlights, chart main */
  --accent-ink: <readable text on accent>;
  --ink: #111;  --muted: #5b5f66;  --line: #e6e6e6;
  --surface: #fff;  --surface-alt: #f7f7f7;
  --tint-1: <accent at ~8% on white>;  --tint-2: <project secondary soft>;  --tint-3: <warm neutral soft>;
}
```

How to find the project theme:
1. `studio/src/ui/<project>/` — rebuilt components already hold the colours/fonts used in videos.
2. Figma exports in `Motion Video Kit/<Project>/` — sample primary button, sidebar, headings.
3. Unsure → ask Tarikul with 2 options.

Display font: if the product has no display face, pair its UI font with a refined serif
(e.g. Instrument Serif, Fraunces, DM Serif Display) for the hero headline only — this gives the
Ungrammary editorial feel while the rest stays in the product's font. Load from Google Fonts.

**His personal brand** (#2B6FF0, Instrument Sans) only in: nav wordmark "Tarikul Islam" and the
closing CTA band.

## Visual rules (C3)

| Visual | How |
|---|---|
| Hero image, key final screens | His Figma export: `<img src="assets/…png">` inside `.shot` (rounded, soft shadow) or inside a rebuilt browser/laptop frame |
| Flows, IA, sitemap | Rebuilt: HTML/CSS boxes + arrows, or inline SVG |
| Before / after | Two `.shot` panels with labels, or rebuilt simplified UI |
| Stats, charts | Rebuilt `.stats` / `.ladder` / inline SVG |
| Personas / roles | Rebuilt `.user-cards` (no stock photos — initials avatar or icon) |
| Component close-ups | Rebuilt HTML replicas (button, filter bar, card) on tinted background |
| Missing asset | `.placeholder` with exact description of the frame to export |

## Motion (light)
- Fade-up on scroll (IntersectionObserver), 500ms ease-out, 24px travel. Respect `prefers-reduced-motion`.
- No parallax, no heavy libraries. Vanilla JS only.

## Responsive
- ≤ 900px: section label above content; feature blocks stack; cards 1 column; meta row 2 columns.
- Test at 1440 and 390.
