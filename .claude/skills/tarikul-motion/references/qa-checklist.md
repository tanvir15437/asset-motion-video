# QA checklist (run before showing a cut or rendering)

Render stills of key frames into `renders/<slug>/qa/` with
`npx remotion still <composition-id> --frame=<n> ../renders/<slug>/qa/f<n>.png`
(run from `studio/`) — at least: first frame, end of hook, name hold, each project
hero, each transition mid-point, follow card hold. Open and look at every still.

## Brand (B1–B7)
- [ ] Only `#2B6FF0` as accent; no stray purple/other hues outside rebuilt app UIs.
- [ ] Every card/panel/device/pill: rounded corners + soft shadow below.
- [ ] Only Instrument Sans + Noto Sans Bengali (check Bangla renders, not tofu boxes).
- [ ] No screenshot of an app anywhere — every app is rebuilt components.
- [ ] Subtitle pill present at bottom, small, current word blue, synced to voice
      (spot-check 3 words in Studio against the audio).
- [ ] Hook in the first 3 s → intro with "Tarikul Islam" → … → Follow card with hold ≥ 1.5 s.
- [ ] All files, assets and renders are inside the project folder.

## Motion
- [ ] No idle wobble; every second has a purposeful move.
- [ ] Logo/name/key info hold ≥ 1 s; 0.5 s rest after batch animations.
- [ ] Cuts follow the video's current; no crossfades between scenes; ≤ 3 transition types.
- [ ] Cursor enters from off-screen, tip lands on target, every click causes something.
- [ ] No technique used as hero twice; no repeated shot or tagline.
- [ ] Typing/clicking at human speed.

## Legibility
- [ ] Shrink each still to 480px wide (phone view): every text meant to be read is
      still readable (body ≥ 32px, subtitle 40px at 1080p).
- [ ] Zoomed UI text is crisp (no blur/pixel blocks) — crop and inspect at 100%.
- [ ] Bangla lines: correct conjuncts, no clipped matras (line-height ok).
- [ ] Nothing important outside title-safe; subtitles never overlap scene text.

## Content & audio
- [ ] Names, role, handles spelled exactly as in brand.md.
- [ ] No real client/private data in rebuilt UIs unless confirmed public.
- [ ] VO audible and clean; music ducked under speech; SFX on the right frames.
- [ ] Every caption word matches the approved script.

Report findings as a short list with frame numbers; fix, re-still, then show Tarikul.
For a full video, have a fresh subagent do an independent review of the stills
against this checklist before delivery.
