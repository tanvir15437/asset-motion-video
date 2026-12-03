# Story structure (B6): Hook → Intro → Body → Follow card

Every video, any length, follows this spine. Default 30 fps.

| Part | Job | Duration |
|------|-----|----------|
| **Hook** | Stop the scroll in the first 1–3 s. A question, a bold claim, or a striking UI transformation. | 2–4 s |
| **Intro** | "Hi, I'm Tarikul Islam — UI/UX & Product Designer." Logo + name + role. Short. | 3–5 s |
| **Body** | The content: projects, a case study, a tip. | rest |
| **Follow card** | Logo, name, handles, "Follow for more". Holds still ≥ 1.5 s. | 4–6 s |

## Video types

### A. Portfolio reel (60–75 s, 16:9 + 9:16 cutdown)
1. Hook (3 s) — see hook recipes.
2. Intro (4 s) — name + role + "2+ years".
3. Skills line (4 s) — kinetic word cycle: *Mobile Apps · Web Apps · Dashboards · Design Systems*.
4. Projects ×3–4 (9–11 s each) — each: title card beat → rebuilt UI hero moment
   (cursor-led interaction) → one detail close-up. Each project uses a DIFFERENT
   hero technique (P4: one technique = hero once).
5. Process beat (6–8 s) — the UX differentiator: research note → wireframe →
   wireframe morphs into final UI (same rebuilt components, wireframe styling first).
6. Numbers (4 s) — "2+ years · N projects · Figma, FigJam, Framer" with counters.
7. Follow card (5 s).

### B. Case study (30–45 s)
Hook (problem statement) → Intro (3 s) → Problem → Process (wireframe→UI) →
Solution (rebuilt UI in action) → Result (a number) → Follow card.

### C. Short reel / design tip (15–30 s, 9:16)
Hook (2 s) → Intro (2–3 s, compact: logo + name chip) → one idea shown on rebuilt
UI (before/after works well) → Follow card (3–4 s).

## Hook recipes (pick one, never the same twice in a row)

1. **Wireframe → UI snap** — grey wireframe boxes on Paper; the oversized cursor
   clicks; everything snaps into the finished colourful UI in one beat.
   VO: "This is what good UX looks like." / "একটা ভালো UX দেখতে এমন।"
2. **Bold question** — Night background, one display-size question word by word,
   last word in blue. "Why do users leave your app in 8 seconds?"
3. **Trailer bumper** — three 9-frame flash cuts of the best project moments,
   one beat of black silence, then the intro. (shot: trailer-grammar-moves)
4. **Text-as-mask** — a huge word ("DESIGN") whose letters reveal a rebuilt UI
   moving inside, then zoom through a letter into the intro. (shot: text-as-mask)
5. **Bad → good** — a cluttered UI; the cursor clicks "fix"; it reorganises into
   a clean layout (before-after-slider-scrub or a layout morph).

Hook rules: sound and motion from frame 0 (no fade from black); the subject
readable at phone size; the VO's first words land in the first second.

## Intro (name card)

- Logo tile springs in → name `display`/`h1` waterfall entry by word
  ("Hi, I'm **Tarikul Islam**" — name in ink/white, nothing else blue except
  the logo) → role line `h3` in ink2 rises 6 f later → hold ≥ 1 s.
- Bangla variant: "আমি তারিকুল ইসলাম" + "UI/UX & প্রোডাক্ট ডিজাইনার" (word-level animation).
- Optional photo: circular crop inside a BrandCard, only if Tarikul provides one.
- Keep it ≤ 5 s in reels, ≤ 4 s in shorts. The hook already earned attention;
  don't spend it.

## Follow card

A centred BrandCard (white on Night, or white on Brand-blue):
- Logo tile (96px) + "Tarikul Islam" (h2) + "UI/UX & Product Designer" (body, ink2)
- Handle rows with platform icons, from `handles` in brand.md: LinkedIn, email,
  WhatsApp (Dribbble hidden); the portfolio site only once marked `live: true`.
- CTA chip in blue: "Follow for more" / "আরও দেখতে ফলো করুন".
- Entrance: card rises with shadow growing (lift), rows stagger 4 f apart,
  CTA chip pops last; the oversized cursor may glide in and click the CTA
  (the click pulses the chip once). Then **hold still ≥ 1.5 s** to the end.
- The last subtitle line ends before the card's hold starts.

### Alternative ending: "Incoming call" (used in the 2026-11-26 portfolio reel)

`studio/src/scenes/ContactScene.tsx`, paper background, ONE phone. Order matters
(Tarikul's feedback — the meaning must be clear):
1. Centre statement first: "Have an idea?" → "I'll turn your vision into visuals."
2. The statement moves to a small top-left headline; the phone rings — a **New Client
   is calling Tarikul** (generic caller avatar, "Incoming · New client" in the Caller ID
   bar, "A new client is calling…").
3. Cursor taps Accept → the incoming screen becomes the in-call interface (running
   timer + call controls), the bar says "Connected", and his photo/name/role + LinkedIn,
   email, WhatsApp land beside the phone. Hold ≥ 3 s.

## Timing budget

Plan holds first: logo/name hold 1 s, follow-card hold 1.5 s, 0.5 s rest after
every batch animation, 0.3–0.75 s stillness before each climax. Fill the rest
with content. If the VO is longer than the plan, extend shots — never rush a read.
