# Motion rules

Distilled from HyperFrames' motion-doctrine / cut-the-curve / oversized-cursor and
video-shotcraft's aesthetic rules, translated to Remotion. Sources (for the full
reasoning) live in `Skills-Reference/hyperframes-main/.claude/skills/` and
`Skills-Reference/video-shotcraft-main/references/aesthetic-rules.md`.

## Remotion mechanics

- Everything is a function of `useCurrentFrame()`. Use `interpolate()` with
  `extrapolateLeft/Right: "clamp"`, and `spring()` / `Easing.spring()`.
  CSS transitions/animations and Tailwind animate classes do not render.
- Use the `scale`, `translate`, `rotate` style properties (not `transform` strings)
  where possible; keep `interpolate()` inline so Studio can edit it.
- Seconds → frames via `fps` from `useVideoConfig()`.
- Deterministic only: `random("seed-" + i)` from remotion; no `Math.random`/`Date.now`.

## House easings

```ts
export const ease = {
  out:    Easing.bezier(0.16, 1, 0.3, 1),   // default entries (expo-like)
  in:     Easing.bezier(0.7, 0, 0.84, 0),   // exits, accelerating out of frame
  inOut:  Easing.bezier(0.65, 0, 0.35, 1),  // camera moves, group slides
  pop:    Easing.bezier(0.34, 1.45, 0.64, 1), // small overshoot (≤ ~1.05) for chips/buttons
};
// springs: { damping: 200 } = no overshoot (cards, text); { damping: 14, mass: 0.6 } = light pop
```

Banned: bounce and elastic eases, linear motion on anything visible (except
deliberate constant scrolls), uniform speed for group entrances.

## Timing intents (30 fps)

- Single element entry ≤ 24 f (0.8 s). Longer build-ups = staggered groups.
- Exit ≈ 75% of entry duration.
- Stagger: 3–4 f per word, 4–6 f per card; total stagger ≤ 15 f (cap the first
  few if there are 8+ items).
- Similar elements share one ease + duration. Never a unique curve per element.
- Text entry default ("blur-slide"): translateY 0.38em → 0, blur 18px → 0,
  opacity 0 → 1, all on `ease.out`, ~18 f, 4 f between words.
- Batch entries accelerate (each next item arrives sooner), then 0.5 s rest.

## Holds and pace (the most-violated rules)

- Key information, the logo and the name hold still ≥ 1 s once landed.
- Stillness before climax: 9–22 f pause between an action and its result.
- Simulated interactions (typing, clicking, filtering) run at real human speed —
  a viewer should be able to follow along. Typing ≈ 12–16 chars/s.
- First versions are almost always too fast. Default one notch slower.

## Continuity between scenes (the seam law)

- **The current:** each video picks one dominant direction (default: leftward —
  content exits left, new content enters from the right). Ordinary cuts follow it.
- Reserved directions carry meaning: **up** = conclusion/reveal; **zoom forward**
  = going deeper into the same thing; **zoom backward** = something bigger arrives.
  Don't spend them as decoration. Never ping-pong directions on consecutive cuts.
- Cut mid-motion: the exiting scene is still accelerating out (`ease.in`) when the
  cut happens; the entering scene starts already moving (≥ 50% along its path,
  `ease.out`) in the same direction at a matched speed. No settle-then-cut.
- Hand a **carrier** across cuts when possible: the cursor mid-glide, a card that
  docks into the next layout, a logo that flies into its slot.
- **No crossfades between scenes.** Use: cut-the-curve push (default), zoom-through,
  blur-slide word swap, or a shared-element morph. 2–3 transition types per video,
  repeated consistently. Implement with `@remotion/transitions` `TransitionSeries`
  and a custom presentation when the built-ins don't match.

## Sustained motion (no idle wobble)

Floating, breathing, glow-pulsing loops are banned as "filler". Between a scene's
entry and exit, one of these must own every second:

| Route | Example |
|-------|---------|
| Staged reveals | content groups land on VO beats |
| Camera with intent | slow push/pan from wide to the subject (scale + translate on a wrapper) |
| Sequenced UI life | the rebuilt app does things: progress fills, numbers tick, list items arrive |
| Animated sequences | a card files into a stack, an item is dragged |
| Cursor-led action | the oversized cursor walks the eye and clicks to trigger the next beat |

Test: pause on any frame — something meaningful should be mid-flight.

## Oversized cursor (`<Cursor>`)

- macOS-style arrow, **~130px** in full-frame scenes (90–105px inside a device
  mock). White body + ink stroke on dark, ink body + white stroke on light — one
  style per video. Drop shadow below (it's a card-like object too).
- Enters from off-screen (default from below) in one decelerating glide,
  13–28 f, `ease.out`. Never fades in on the spot.
- The **tip** lands on the target; scale pivots at the tip (`transformOrigin: "21% 14%"`).
- Click = compress to 0.84 in 3 f, release to 1 in 7 f. The target reacts on the
  same frame (button scale 0.94 + darker blue), and **the click causes the next
  beat** (menu opens, typing starts, layout morphs). Nothing important just
  "starts" when a cursor is on screen.
- During beats it doesn't own, it drifts aside (15–27 f). Exits off-frame with
  `ease.in`, or carries across the cut.

## Camera and depth

- Product shots: straight-on or a gentle 2.5D tilt (rotateX ≤ 12°, rotateY ≤ 18°)
  via `perspective` on a wrapper. Dense/text-heavy UIs stay straight-on.
- No handheld shake. No beat-pumping the whole frame (max 3 full-frame impacts
  per video, only on the strongest musical hits).
- Text in 3D: render the rebuilt UI at native size and scale the wrapper; check
  stills for blurry text (if blurry, render larger and scale down, never rely on DoF).

## Effects budget

- Glint/sheen: at most once per video, on the hero, clipped by the card radius.
- Blue glow on Night backgrounds: ambient only, ≤ 25% opacity, never pulsing idly.
- Motion blur (`@remotion/motion-blur` / transition `motionBlur`) only on fast
  whips/zooms.
- Each technique is the hero once. Duplicate shots and repeated taglines get cut.

## Sound (when music/SFX are added)

- Music: modern, clean, rhythmic (lo-fi house / minimal tech) under the VO at
  −18 to −22 dB relative; duck further under speech.
- SFX vocabulary: soft whoosh (camera moves), click (real cursor clicks), subtle
  pop (chips/cards landing), riser → impact (one climax). No game-like bleeps.
- SFX pinned to exact frames in one table per video; retime the table after any
  timeline change. Store files in `assets/audio/sfx/`, note source + licence.
