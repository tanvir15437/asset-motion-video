# Rebuild, never paste (B4)

To show an app, **look at the screenshot (or Figma frame) and rebuild the app as
real React components**. A screenshot `<Img>` of an app never appears in a frame —
not even blurred in the background. Screenshots are reference material only.

Why: rebuilt UI stays razor-sharp at any zoom, every element can move on its own
(cards fly in, numbers tick, buttons press), the brand card/shadow rule applies,
and the video shows *design skill*, not a slideshow.

## Sources (best first)

1. **Figma frame** — if Tarikul gives a Figma link, read it with the Figma MCP
   (`get_design_context` / `get_screenshot` after `create_session`; load the
   `figma-design-to-code` skill first). Its output is a reference to adapt, not
   final code — rewrite into `studio/src/ui/<project>/` with brand tokens where
   the app itself doesn't dictate otherwise.
2. **Screenshots** in `Motion Video Kit/<project>/` (Sitebari, Mailbari, Syncbari, Adsfixter, Other personal work) — open them with the Read tool,
   study layout, spacing, type sizes and colours, then rebuild.
3. **Live website** — only if he gives a URL; still rebuild, don't capture.

## Process

1. **Inventory** — for each screen: list regions (nav, sidebar, header, cards,
   charts, lists, buttons), the app's own colours and fonts, and which elements
   will animate in the shot list.
2. **Fidelity target** — match layout, proportions, hierarchy and colours of the
   original closely enough that Tarikul recognises his design immediately. The
   app keeps its OWN colours/typography inside the device or window; the brand
   rules (blue, Instrument Sans) govern everything around it (titles, subtitles,
   cards, background). Exception: if the app's font is unavailable, use Instrument
   Sans and say so.
3. **Component split** — one component per animatable piece
   (`<Sidebar>`, `<StatCard value=… />`, `<Chart progress=… />`, `<ListRow i=… />`).
   Expose animation props (`progress`, `revealed`, `pressed`, `typedChars`) and drive
   them from the scene, not from inside the component.
4. **Data** — use realistic but fictional data. No real client names, emails,
   phone numbers, or private numbers unless Tarikul confirms they're public.
5. **Icons** — use an icon set that matches the original (e.g. Lucide, Phosphor,
   Material Symbols via npm) or simple inline SVGs; images inside the app
   (avatars, product photos) may be image files — they are content, not
   screenshots of the app.
6. **Containers** — show the rebuilt app inside a `<BrowserWindow>`, `<Laptop>`,
   `<Phone>` (all BrandCard-styled: rounded + soft shadow below) or as floating
   cards pulled out of the layout.
7. **Verify** — render a still of the rebuilt screen next to the reference
   (side-by-side in the QA folder) and compare before animating.

## Wireframe mode (for process/hook shots)

Every rebuilt screen gets a `variant: "wireframe" | "final"` prop: wireframe =
grey boxes (`line`/`#D5DBE6`), 2px outlines, no colour, placeholder bars for text.
Interpolating between the two (a `t` from 0→1 per region, staggered) gives the
signature "wireframe → UI" morph used in hooks and case studies.

## Sizes

Build screens at their native design size (e.g. 1440×1024 desktop, 390×844
mobile) and scale the container to fit the shot. When zooming in > 1.5×, render
that region at a larger native size instead of scaling up (keeps text crisp).

## Approved exceptions (Tarikul, 2026-11-26)

- **"All my work" mosaic**: may show his own exported design shots exactly as he made
  them (from `Motion Video Kit/Other personal work/`), as image tiles with 12–16px corner
  radius and a soft shadow. Main project scenes are still rebuilt as components.
- **Project logos**: always use his exact logo files from `assets/brand/projects/`
  (syncbari, sitebari, mailbari, adsfixter) — never redraw a logo. Copies live in
  `studio/public/logos/` (+ `mailbari-white.svg` for dark backgrounds).
- **Wireframes**: when he provides a wireframe reference, rebuild it to match that
  reference (see `studio/src/ui/syncbari/SyncWire.tsx`), not a generic grey skeleton.
