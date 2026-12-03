# Subtitles (B5): music+text mode and voiceover mode

Both modes use the same white pill component (§4) and the same look.

## Music + text mode (portfolio reels, showreels — the default for those)

- No voice. One short line per musical phrase/beat group (≤ 6 words), e.g.
  "Designed for **6000+** users", "From **wireframe** to UI".
- Exactly one **key word** per line in `#2B6FF0` (set `highlight: true` on that
  word in `captions.json`; it's blue for the whole time the line is shown).
- Lines enter on a beat (pill rise 6 f), stay ≥ 1.5 s, exit before the next beat
  group. Must make sense on mute — the subtitle carries the story.
- Don't duplicate big on-screen titles: if a scene already shows a headline,
  the subtitle says something else or stays hidden.
- Music: modern, clean, rhythmic, royalty-free (Pixabay Music, Mixkit, YouTube
  Audio Library, or a track Tarikul owns a licence for). Keep the source + licence
  note next to the file in `assets/audio/music/`.

The rest of this file covers **voiceover mode**.

## Voiceover mode (case studies, tips, explainers)

Voice: **Tarikul's own recording**. Language: English + Bangla mix.
Subtitle: small, bottom-centred, the **currently spoken word in `#2B6FF0`**.

## 1. Script

- Write the script line by line, each line tagged `EN` or `BN`, mapped to
  Hook / Intro / Body / Follow, with a target duration.
- Spoken pace ≈ 2.3–2.7 words/s English, slightly slower for Bangla.
- Keep lines short (≤ 8 words) — each line becomes one subtitle page.
- Save as `studio/src/videos/<slug>/script.md`. Tarikul approves before recording.

## 2. Recording tips (tell Tarikul)

- Quiet room, phone or USB mic 15–20 cm from mouth, no music playing.
- Record WAV or high-quality M4A; one take per script section is fine.
- Leave ~1 s of silence at start and end; read naturally, not fast.
- Save to `assets/audio/voiceover/<slug>.wav` (or `<slug>-01.wav`, `-02`… per section).

## 3. Transcribe → word timestamps

Use the official route from `remotion-best-practices` → `remotion-captions/transcribe-captions.md`
(`@remotion/whisper-webgpu`, runs locally, free). Model choice:
- All-English VO: `small.en`.
- Bangla or mixed VO: multilingual `small` (or `medium` if accuracy is poor) with
  `language: "bn"` for Bangla-dominant files. Automatic language detection is not
  supported, so split mixed recordings per section/language when it helps.
- If WebGPU isn't available on this Mac, fall back to `@remotion/install-whisper-cpp`
  (whisper.cpp, token-level timestamps) — install it inside `studio/`.

**The approved script is the text truth.** Whisper's Bangla words are often wrong;
keep Whisper's timestamps and replace the words with the script's words
(align word-by-word; when counts differ, distribute the line's time across the
script words proportionally to character length). Save as
`studio/src/videos/<slug>/captions.json` in the `Caption` type from `@remotion/captions`.

Show Tarikul the corrected caption list (time + word) for a quick check.

## 4. The subtitle component (`src/brand/Subtitle.tsx`)

Design:
- A **white pill** (BrandCard: radius 999 for single line / 20 for two lines,
  soft shadow below) — it guarantees the blue word reads on any background.
- Text 40px / 600, `fontStack`, colour `ink`; the active word `#2B6FF0`.
  Already-spoken and upcoming words stay `ink` (only the current word is blue).
- Max ~6–8 words per page, max 2 lines, max width 70% of frame.
- Position: centred, bottom edge 7% above the frame bottom; in 9:16 raise to 14%
  (platform UI covers the bottom).
- Page entrance: pill fades+rises 12px over 6 f; page exit 4 f. The active word
  colour switches instantly on its start frame (no fade — it must feel locked to
  the voice). Optional: active word scale 1.0 → 1.04 on `ease.pop`, 4 f.
- Never collide with on-screen text: if a scene has text in the bottom 20%, the
  scene moves its content up — the subtitle position stays fixed.
- Hide subtitles during the Follow card hold (the card is the message).

Reference implementation (adapt; uses `createTikTokCaptions` to group words into pages):

```tsx
import { createTikTokCaptions, type Caption } from "@remotion/captions";
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { color, shadow } from "./tokens";
import { fontStack } from "./fonts";

const Page: React.FC<{ page: ReturnType<typeof createTikTokCaptions>["pages"][number] }> = ({ page }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nowMs = page.startMs + (frame / fps) * 1000;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: "7%" }}>
      <div style={{ background: color.white, borderRadius: 999, boxShadow: shadow.light,
                    padding: "14px 28px", maxWidth: "70%", fontFamily: fontStack,
                    fontSize: 40, fontWeight: 600, lineHeight: 1.35, color: color.ink,
                    whiteSpace: "pre-wrap", textAlign: "center" }}>
        {page.tokens.map((t) => {
          const active = nowMs >= t.fromMs && nowMs < t.toMs;
          return <span key={t.fromMs} style={{ color: active ? color.blue : color.ink }}>{t.text}</span>;
        })}
      </div>
    </AbsoluteFill>
  );
};

export const Subtitles: React.FC<{ captions: Caption[] }> = ({ captions }) => {
  const { fps } = useVideoConfig();
  const { pages } = createTikTokCaptions({ captions, combineTokensWithinMilliseconds: 1200 });
  return (
    <>
      {pages.map((p, i) => {
        const next = pages[i + 1];
        const endMs = next ? next.startMs : p.startMs + p.durationMs;
        return (
          <Sequence key={i} name="Subtitle" from={Math.round((p.startMs / 1000) * fps)}
                    durationInFrames={Math.max(1, Math.round(((endMs - p.startMs) / 1000) * fps))}>
            <Page page={p} />
          </Sequence>
        );
      })}
    </>
  );
};
```

(Add the 6 f entrance/4 f exit with `interpolate` on the pill. Whisper tokens
usually carry a leading space — keep it, it's the word gap.)

## 5. Timing the picture to the voice

Audio is the clock: shot boundaries and reveals come from caption timestamps
(`startMs` → frames). If a line is re-recorded, re-transcribe, re-correct, and
re-check every shot boundary and SFX frame that depended on it.
