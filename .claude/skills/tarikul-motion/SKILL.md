---
name: tarikul-motion
description: Tarikul Islam's personal motion-video system (UI/UX & Product Designer). Use for ANY motion video, reel, showreel, portfolio video, case-study video, project showcase, intro/outro, or animated scene made in this folder — new videos, edits to existing ones, subtitles/voiceover work, and renders. Holds the hard brand rules (#2B6FF0, rounded cards with soft shadow, Instrument Sans + Noto Sans Bengali, rebuild-never-screenshot, blue spoken-word subtitles, hook → intro → follow-card structure), the Remotion workflow, motion rules and QA. Load it before writing any video code, even for a "small" change.
---

# tarikul-motion

Motion videos for **Tarikul Islam — UI/UX & Product Designer (2+ years)**, built in Remotion
inside this project folder. This skill is the house style. It sits ON TOP of the
official `remotion-best-practices` skill (API how-to) — load that one for Remotion
mechanics; this one decides what the video looks like, how it moves and how it's made.

## 0. Ask first when unclear

If anything about a request is unclear — format, length, which projects, language
of a line, whether there's a voiceover yet, what the hook should say — **ask
before building**. Ask 1–4 focused questions at once, each with a recommended
option. Never guess on: brand colour, his name/role spelling, social handles,
project names, or client names/data.

## 1. Hard brand rules (never break without Tarikul's explicit OK)

| # | Rule | Implementation |
|---|------|----------------|
| B1 | **Main colour `#2B6FF0`** (blue). Background chosen by context. | Tokens + background modes in [references/brand.md](references/brand.md). Never invent other accent hues; tints/shades of the blue only. |
| B2 | **Every card: rounded corners + a soft shadow below.** | `<BrandCard>` spec in brand.md (radius 24px @1080p, layered soft shadow offset downward). Applies to UI panels, phone/laptop screens, title cards, subtitle pill, follow card. |
| B3 | **Fonts: Instrument Sans + Noto Sans Bengali.** | One stack: `"Instrument Sans", "Noto Sans Bengali", sans-serif` — Latin glyphs fall to Instrument Sans, Bangla to Noto. Load both via `@remotion/google-fonts`. No other families. |
| B4 | **Never paste a screenshot to show an app. Look at it and rebuild the app as real components.** | Workflow in [references/rebuild-ui.md](references/rebuild-ui.md). Screenshots/Figma are *reference only* and never appear in a frame. |
| B5 | **Small subtitle at the bottom with one word in `#2B6FF0`.** Two modes by video type (below). | Caption pill in [references/captions-voiceover.md](references/captions-voiceover.md). |
| B6 | **Structure: Hook → short intro with his name → body → Follow card at the end.** | Templates and timings in [references/story-structure.md](references/story-structure.md). |
| B7 | **Everything stays inside this project folder.** | Every source, asset, temp file and render lives under the project root (see §3). Nothing in ~/Downloads, /tmp, Desktop. |

Language: English + Bangla mix. Decide per line; Bangla lines use Noto Sans Bengali
automatically through the stack. **Animate Bangla by word, never by letter**
(letter-splitting breaks conjuncts like ক্ষ, ন্ত).

### Audio modes (decided 2026-11-26)

| Mode | Used for | Subtitle (B5) |
|------|----------|---------------|
| **Music + text** (default for portfolio reels, showreels, project showcases) | No voice. Background music + kinetic on-screen text; must work fully on mute. | Short text line per beat, timed to the music; the **key word** of each line in `#2B6FF0`. |
| **Voiceover** (case studies, design tips, process explainers) | Tarikul's own recorded voice (EN/BN mix) + quiet music. | Word-synced; the **currently spoken word** in `#2B6FF0`. |

If the request doesn't make the mode obvious, ask.

## 2. Workflow (every new video)

1. **Brief** — collect: video type (portfolio reel / case study / short reel), audio
   mode, format (16:9 1920×1080 default, 9:16 1080×1920 for Reels), target length,
   projects to feature, language mix. Ask what's missing (§0).
2. **Script** — line by line (EN/BN), mapped to the B6 structure, with a target
   duration per line. Music+text mode: the on-screen lines (short, punchy, ≤ 6
   words, key word marked). Voiceover mode: the VO script. Tarikul approves it.
3. **Audio** — Music+text: pick a royalty-free track (Tarikul's choice or 2–3
   suggestions he approves) → `assets/audio/music/`, analyse its beats/BPM so cuts
   land on the beat. Voiceover: Tarikul records (tips in captions-voiceover.md)
   → `assets/audio/voiceover/<video-slug>.wav`.
4. **Timing data** — Music+text: a beat grid + caption list (text, start, end,
   key word) in `captions.json`. Voiceover: transcribe → word timestamps, words
   corrected against the approved script (Whisper is only the clock).
5. **Shot list** — one row per shot: time range (from the beat grid or VO
   timestamps — *audio is the clock*), what's on screen, motion technique,
   transition out, which UI is rebuilt. Pick techniques from
   [references/shot-library.md](references/shot-library.md).
   Show Tarikul the shot list before building a full video.
6. **Rebuild UI** — for every app shown, rebuild it as React components (B4).
7. **Build scenes** — follow [references/motion-rules.md](references/motion-rules.md).
   Open Remotion Studio (`npx remotion studio`) so he can preview and steer.
8. **QA** — render stills of key frames and check them against
   [references/qa-checklist.md](references/qa-checklist.md) before showing anything.
9. **Render** — only when Tarikul explicitly asks ("render", "export", "MP4").
   Output to `renders/<video-slug>/<video-slug>-v<N>.mp4`.

Small edits skip 1–5: change, still-check what changed, show.

## 3. Project layout

```
<project root>/
├── CLAUDE.md
├── .claude/skills/            tarikul-motion (this), remotion-best-practices
├── assets/
│   ├── brand/                 logo-tarikul.svg (full mark), logo-mark.png (inner glyph)
│   └── audio/                 voiceover/, music/, sfx/
├── studio/                    the single Remotion project (all videos = compositions)
│   ├── public/                staticFile() assets (copy/symlink from assets/ as needed)
│   └── src/
│       ├── brand/             tokens.ts, fonts.ts, BrandCard, Subtitle, FollowCard, Cursor, Logo
│       ├── ui/<project>/      rebuilt app components per project
│       ├── scenes/            reusable scenes (Hook*, IntroName, ProjectShowcase, …)
│       └── videos/<slug>/     one folder per video: Composition, captions.json, shotlist.md
├── renders/<slug>/            final MP4s + QA stills
├── Motion Video Kit/          project screens, 2x PNG, one folder per project (REFERENCE ONLY — B4).
│                              Figma connector can't edit-access his files → PNGs are the source.
├── Reference video/           style references (never rendered into videos)
└── Skills-Reference/          source material this skill was distilled from
```

If `studio/` doesn't exist yet, create it with the remotion-best-practices
`remotion-create` guidance **inside the project root** (`npx create-video@latest studio`,
blank template, TypeScript), then build `src/brand/` first from brand.md.
Every video reuses `src/brand/` — never restyle per video.

## 4. Which reference to read

| Task | Read |
|------|------|
| His experience, projects, numbers, skills (script facts) | references/profile.md |
| Colours, type scale, cards, shadow, logo, backgrounds | references/brand.md |
| Planning a video, hooks, intro, follow card, durations | references/story-structure.md |
| Any animation, transition, cursor, timing | references/motion-rules.md |
| Showing an app / project UI | references/rebuild-ui.md |
| Voiceover, transcription, subtitles | references/captions-voiceover.md |
| Choosing a technique for a shot | references/shot-library.md |
| Before showing or rendering | references/qa-checklist.md |
| Remotion APIs (fonts, transitions, captions, render) | `remotion-best-practices` skill |

## 5. Non-negotiables from the motion rules (summary)

- Deterministic: no `Math.random()` / `Date.now()`; use `random("seed")` from remotion.
- Animate with `useCurrentFrame()` + `interpolate()`/`spring()`; no CSS transitions.
- No idle wobble (floating/breathing loops). Every second, something meaningful moves.
- Key info and the logo hold still ≥ 1 s. First versions are usually too fast — err slow.
- One technique is the hero only once per video. 2–3 transition types per video, max.
- Glints/sheens: at most once, on the hero, clipped inside the card radius.
