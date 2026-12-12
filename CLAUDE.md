# Tarikul Islam — Motion Video Studio

This folder is Tarikul Islam's (UI/UX & Product Designer, 2+ years) motion-video workspace.

## Rules

1. **Everything stays inside this folder.** Every file, every task, every temp file
   and every render lives under this project root. Never write to ~/Downloads,
   Desktop, /tmp or elsewhere. Renders go to `renders/<video-slug>/`.
2. For any video work, load the **`tarikul-motion`** skill first (house style,
   brand rules, workflow). Use **`remotion-best-practices`** for Remotion API details.
3. If anything is unclear, ask Tarikul before building.
   - **Big work** (new video, new project setup, installing packages, restructuring
     folders, changing brand rules, long renders, anything touching many files):
     first say what you're going to do, then WAIT for his confirmation.
   - **Minor work** (small edits, tweaks, a fix he asked for): just do it.
   - Facts about him come from `.claude/skills/tarikul-motion/references/profile.md`
     (built from `assets/profile/cv/`). Never show phone/email in videos unless asked.
4. Talk to Tarikul in simple English; he often writes in Banglish (Bangla in
   Latin letters). Bangla words in replies are welcome.

## Brand at a glance (full spec: `.claude/skills/tarikul-motion/references/brand.md`)

- Main colour `#2B6FF0` (blue). Background by context.
- Cards: rounded corners + soft shadow below.
- Fonts: Instrument Sans + Noto Sans Bengali.
- Show apps by rebuilding them as components — never paste screenshots.
- Small subtitle at the bottom with one word in `#2B6FF0`. Portfolio reels = music + text (no voice); case studies/tips = his own voice.
- Structure: Hook → short intro with his name → body → Follow card.

## Layout

- `assets/brand/` logo · `Motion Video Kit/<project>/` reference screens, 2x PNG (reference only)
- `assets/audio/` voiceover, music, sfx · `studio/` Remotion project (created on first video)
- `renders/` outputs · `Reference video/` style refs · `Skills-Reference/` skill sources

## Current state / how to continue

- **Portfolio reel v1** — `studio/src/videos/portfolio-reel/` (composition `PortfolioReel`,
  1920×1080, 30 fps, 2364 frames ≈ 79 s). Scene-by-scene plan: `shotlist.md` there.
  Timeline + beat-synced durations: `timeline.ts`. Exported 2K file:
  `renders/portfolio-reel/portfolio-reel-2k.mp4`.
- **Preview:** `cd studio && npm run dev` → http://localhost:3000 → PortfolioReel.
- **Export again:** `cd studio && npx remotion render PortfolioReel ../renders/portfolio-reel/<name>.mp4`
  (add `--scale=1.3333333333333333 --crf=16` for 2K). Renders use system Google Chrome
  (set in `studio/remotion.config.ts`; the bundled headless shell crashes on this Mac).
- Reusable pieces for new videos: `studio/src/brand/` (tokens, fonts, cards, cursor,
  subtitles, logo), `studio/src/ui/` (rebuilt Sitebari / Syncbari / MailBari / AdsFixter /
  SSC screens, phone, browser window, call screen), `studio/src/scenes/`.
- **Reels cut (9:16)** — `studio/src/videos/portfolio-reels/` (composition `PortfolioReels`,
  1080×1920, 62.4 s). Export: `renders/portfolio-reels/portfolio-reels-1080x1920.mp4`.
  Scenes are shared with the 16:9 reel and adapt via `useLayout()` — edit once, both update.
- **Case studies** — load the **`tarikul-case-study`** skill. Pages go in
  `case-studies/<slug>/index.html` (+ `assets/` for his Figma exports). Theme (fonts/colours)
  comes from each project; his brand only in nav + CTA. First one in progress: Syncbari.
- **Character (Tarikul, semi-realistic vector)** — design sheet:
  `assets/characters/tarikul/character-sheet.html` (older versions `-v1/-v2/-v3.html`).
  Remotion: `<Tarikul view="front"|"side" height idle blinkOffset waveAt talk={[[start,end]]} walking />`
  in `studio/src/characters/`. Move a walking character with `walkSpeed(height, fps)` px/frame.
  `TarikulParts.tsx` = static SVG (first generated from the sheet, now hand-maintained; ids prefixed `tk-`).
  `TarikulRig.tsx` = jointed arms (shoulder/elbow/wrist), side legs (hip/knee/ankle), mouths, and the
  wave / talk / walk pose maths. `Tarikul.tsx` = idle motion (breathing, head sway, blinks) + wiring.
  Test composition: `CharacterDemo` / `CharacterDemoVertical` (wave + talk, then walk; 9:16 uses a follow camera).
  On Windows add `--browser-executable="C:/Program Files/Google/Chrome/Application/chrome.exe"` to renders.
  If the project sits in a long path (>260 chars to ffmpeg.exe), also pass `--binaries-directory=<8.3 short path
  of studio/node_modules/@remotion/compositor-win32-x64-msvc>` or ffmpeg fails with spawn ENOENT.
  Exports: `renders/character-demo/character-demo-v2.mp4` (16:9) and `character-demo-vertical-v2.mp4` (9:16); v1 = idle only.
- **Character (Sweety, Tarikul's wife — hijab + three-piece)** — same props/behaviour as `<Tarikul>` plus `crop="head"`:
  `<Sweety view height idle waveAt talk walking />` in `studio/src/characters/Sweety.tsx` (+ `SweetyParts.tsx`, `SweetyRig.tsx`, ids `sw-`).
  Drawn 8% shorter than Tarikul; move her with `sweetyWalkSpeed(height, fps)`. Reuses Tarikul's pose maths (`TarikulRig`).
  Reference photo in `assets/characters/sweety/reference/` is gitignored — never commit or show it.
  Sheet still: `SweetySheet`; demos: `SweetyDemo` / `SweetyDemoVertical` (CharacterDemo with `who="sweety"`).
- **Character (Tasfi, their son, ~6 yrs — blue t-shirt, shorts, sneakers)** — same props as `<Tarikul>` (+ `crop="head"`):
  `studio/src/characters/Tasfi.tsx` (+ `TasfiParts.tsx`, `TasfiRig.tsx`, ids `ts-`). Drawn at 60% height on the same
  ground line (pass the same `height` to all three to keep scale); quicker, bouncier walk: move him with `tasfiWalkSpeed()`.
  Sheet still: `FamilySheet` (Tasfi + family to scale); demos: `TasfiDemo` / `TasfiDemoVertical`.
- **Character (Emran, Tarikul's father, 35–40 — tupi, full beard with some grey, off-white panjabi + pajama, sandals)** —
  same props as `<Tarikul>` (+ `crop="head"`): `studio/src/characters/Emran.tsx` (+ `EmranParts.tsx`, built from
  TarikulParts so the face matches; `EmranRig.tsx`; ids `em-`). 2% shorter than Tarikul; move with `emranWalkSpeed()`.
  Sheet still: `EmranSheet` (all four characters to scale); demos: `EmranDemo` / `EmranDemoVertical`.
- New video = new folder in `studio/src/videos/<slug>/` + a new `<Composition>` in `studio/src/Root.tsx`.
