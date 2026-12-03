# Shot library

Ready-made motion recipes live in video-shotcraft (124 cards with tuned Remotion
demo code): `Skills-Reference/video-shotcraft-main/references/shots/<category>/<card>.md`.
Cards are written in Chinese; the parameter tables and the referenced demo TSX
(under `Skills-Reference/video-shotcraft-main/`, see each card's "参考实现" section)
are the source of truth. Online gallery to browse with Tarikul:
https://vincentwei1021.github.io/video-shotcraft/library.html

How to use a card: read the full card → open its exact demo TSX → copy the motion
logic into `studio/src/scenes/` → **re-skin completely** with brand.md (colours,
fonts, BrandCard, rebuilt UI — never the demo's own logos, palettes or screenshots).
Keep the card's tuned timings unless a brand/motion rule says otherwise.

## Curated picks by part of the video

| Need | Card (category/name) | Notes |
|------|----------------------|-------|
| Hook — trailer bumper | rhythm/trailer-grammar-moves | 3 × 9 f flash cuts + silent black beat |
| Hook — giant word reveal | opening/text-as-mask | word reveals rebuilt UI inside, zoom through |
| Hook — glitch/slice logo (like the reference showreel) | transition/tear-streak-transitions | glitch-displace; use once |
| Hook — bold question | typography/blur-slide, typography/marker-underline-title | last word blue |
| Intro — name reveal | typography/blur-slide, typography/lead-word-zoom-assemble | waterfall by word |
| Intro — skills word cycle | typography/pill-slot-cycle, typography/vertical-word-roll-blur-cycle | "I design ___" |
| Project hero — single card spotlight | opening/spotlight-hero-card | full action arc ≥ 3 s |
| Project hero — cursor tour | camera/cursor-flyover | overview → zoom to areas, cursor clicks |
| Project — search/filter interaction | interaction/type-and-filter | real typing speed |
| Project — dashboard numbers | data/chart-live-moves, data/gauge-readout-moves | sequenced UI life |
| Project — list/rows | ui-entrance/row-embed, ui-entrance/list-reveal, ui-entrance/list-stack-press | |
| Project — cards into a grid | ui-entrance/deck-deal-flyin, ui-entrance/card-stack | accelerating deal + 0.5 s rest |
| Project — mosaic of all work | transition/mosaic-reframe, ui-entrance/page-waterfall-wall | rebuilt tiles, not screenshots |
| Project — card flip to result | transition/card-flip-reveal | big result number on the back |
| Process — wireframe → UI | effects/assemble-then-type-flyin, effects/scanline-assemble-flyin | pair with rebuild-ui wireframe mode |
| Process — before/after | data/before-after-slider-scrub | |
| Depth / 2.5D camera | camera/depth-layer-moves, camera/steep-tilt-glide | readable angles only |
| Scene transition — default | transition/shot-transitions (push/whip) | follow the current |
| Scene transition — hidden cut | transition/transition-hidden-cut | foreground wipe |
| Mobile phone showcase | effects/radial-ripple-phone-chips | phone + chips popping |
| Outro build-up before follow card | outro/ui-strip-away-outro, outro/logo-shrink-wordmark-lockup | then the Follow card |
| Karaoke text (alt subtitle style) | typography/type-rhythm-sync | karaoke-fill-sync |

Full-video energy curve reference: `Skills-Reference/video-shotcraft-main/references/sequences/promo-energy-arc.md`
(low brand open → one hero → rising feature section with breathing title cards → peak finish).

## From the reference showreel (`Reference video/main_showreel.mp4`)

Techniques worth borrowing (reskinned): glitch/slice logo open and close, kinetic
service words on black, card-stack flip of project covers, mosaic wall of many
projects, UI close-ups with cursor clicks and typing, tilted device mockups,
client-logo strip, URL end card. Not reproducible in code: photoreal 3D render
environments — substitute clean Paper/Night stages with BrandCard depth.
