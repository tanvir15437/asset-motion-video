---
name: tarikul-case-study
description: Tarikul Islam's case-study / project-details page system. Use whenever he wants a UX case study, project details page, portfolio write-up, or "case study screen" for any project he worked on (Sitebari, Syncbari, MailBari, Metabari, AdsFixter website, SoftZen, freelance work, etc.) — new pages, edits, rewrites, adding impact/praise, or a teaser card for his portfolio grid. Covers the interview (problem → what he faced → how he solved it → impact), honest writing, the Ungrammary-style editorial layout, per-project theming (fonts + colours come from the PROJECT, not his personal brand), mixed visuals (his Figma exports + rebuilt HTML components), and recruiter-lens QA. Load before writing any case-study copy or HTML, even for a small change.
---

# tarikul-case-study

Portfolio case studies for **Tarikul Islam — UI/UX & Product Designer (2+ years)**.
Output = one self-contained HTML page per project, which he later moves into his
Framer portfolio. Built from three source packs in `UI:UX Skills Reference/`
(ux-case-study, claude-design-skills, ux-research-skills) + his own reference
case studies (Ungrammary: Adobe, REDCap Cloud).

## 0. Ask first when unclear

Talk to him in simple English / Banglish. Ask 1–4 focused questions at once, each with a
recommended option. **Never invent** facts, metrics, quotes, research, user counts,
client names or timelines. If something is missing, ask — or leave a visible
`[TODO: …]` in the page. A made-up number in a portfolio is worse than no number.

Facts about him: `.claude/skills/tarikul-motion/references/profile.md`.
Do not show phone/email on the page unless he asks. **Scan every exported screen for his phone/email (client panels, payments, project client info) and blur or drop it before publishing.**

## 1. Decisions locked (2026-11-28)

| # | Rule |
|---|------|
| C1 | **Format:** single HTML page → `case-studies/<project-slug>/index.html`. His exported images → `case-studies/<slug>/assets/`. Everything stays in the project folder. |
| C2 | **Theme comes from the project.** Fonts, accent colour, tints = the project's own brand (read from its Figma exports / `studio/src/ui/<project>/` tokens / ask). His personal brand (#2B6FF0, Instrument Sans) appears ONLY in the nav name + closing CTA. See [references/layout.md](references/layout.md) §Theming. |
| C3b | **Device mockups:** use his mockup photos in `case-studies/<slug>/mockups/raw/`. Composite screens with `case-studies/_tools/composite` (4-corner perspective; find corners with a 50px grid overlay first). Skip mockups where hands/objects cover the screen, and crop out any other brand's text. Brand items (app icon, splash, bottle) are built as HTML overlays and screenshotted. |
| C3 | **Visuals are mixed.** Hero + main final screens = his real Figma exports (`<img>`). Details, flows, before/after, stats, decision cards, persona/user cards = rebuilt as HTML/CSS components. Never use stock photos of people. |
| C4 | **Layout = visual-first (updated 2026-11-28).** Recruiters skim: every section = eyebrow + 1 bold headline + 1 short line + a BIG visual. Order: Hero (device mockup) → Problem (3 cards) → What I heard (quotes + insight) → **Visual language before any UI** (logo, type specimen, palette, brand mockups) → One connected system (monitor + laptop + iPad) → Key flows (main screens only; minor screens like kanban go to the screens wall) → Onboarding strip → Tilted screens wall → Website (iPad + long page in 3 columns) → Impact → "Thank you for scrolling!" → CTA. Reference build: `case-studies/syncbari/index.html` (v1 text-heavy Ungrammary version kept as `index-v1.html`). |
| C5 | **Story spine:** what the product is → what was broken / hard → what he faced → how he solved it (decisions + why) → impact (numbers, user feedback, boss/CEO praise) → reflection. |
| C6 | **Iterate, don't chase perfection.** Ship a solid v1, collect his feedback, log it, improve the skill. |

## 2. Workflow

1. **Load context.** Read [references/feedback-log.md](references/feedback-log.md) (apply silently), profile.md, and look at the project's assets in `Motion Video Kit/<Project>/` and `studio/src/ui/<project>/`.
2. **Pick path.**
   - *Transform* — he gave notes / voice-note text / a doc → map it to the story spine, then ask only about gaps.
   - *Interview* — little info → ask questions from [references/intake.md](references/intake.md) in 2–3 rounds (Quick mode by default; Guided one-by-one if he asks). Write questions in simple English; accept Banglish answers.
3. **Weak-spot check** (Pass 1 in [references/quality-checks.md](references/quality-checks.md)). Tell him the real gaps in one short message; he fills them or says "proceed".
4. **Section plan.** Pick which sections this project needs from [references/sections.md](references/sections.md) — each case study should prove something different (see §3). Confirm the plan + visuals list (which Figma exports he must give, which parts get rebuilt) in a short message.
5. **Theme.** Extract the project tokens (fonts, accent, tints) → fill the `:root` theme block. Confirm with him if unsure.
6. **Build** from `assets/template.html`. Copy rules in [references/writing.md](references/writing.md). Put real images where he gave them; elsewhere a specific placeholder (`[ADD: Tasks board — Kanban view, desktop 1440]`).
7. **QA.** Open in browser (desktop 1440 + mobile 390), check against the layout checklist, then run the Recruiter Lens (Pass 2) and give him 3–5 direct notes after the link.
8. **Feedback loop.** When he reacts ("hook ta weak", "eta valo, eivabe rakho"), log it in feedback-log.md and propose a one-line skill update; apply only after his yes.
9. **Optional extras** (offer, don't do unasked): teaser card for the portfolio grid; short reel version via `tarikul-motion`.

## 3. Portfolio differentiation

He has several AdsFixter products. Each case study should lean on a different strength:

| Project | Strongest angle (default — confirm with him) |
|---|---|
| Sitebari | Research + data → impact (6000+ users, Clarity findings). Hero case study. |
| Syncbari | Complexity → clarity: IA, navigation, multi-tenant flows, many modules. |
| MailBari | Competitive analysis → full product (dashboard + website), 0→1. |
| Metabari | Multi-platform workflows (Meta/TikTok/Google), campaign creation flows. |
| AdsFixter website | Repositioning / visual design; CEO praise. |

Keep a short "what each case study proves" list in feedback-log.md as more get written.

## 4. Reference files

| File | Read when |
|---|---|
| [references/feedback-log.md](references/feedback-log.md) | First, every time |
| [references/intake.md](references/intake.md) | Interviewing him about a project |
| [references/sections.md](references/sections.md) | Planning + writing sections |
| [references/writing.md](references/writing.md) | Writing any copy |
| [references/layout.md](references/layout.md) | Theming + building HTML |
| [references/quality-checks.md](references/quality-checks.md) | Before writing (Pass 1) and after (Pass 2) |
| [assets/template.html](assets/template.html) | Starting a new page |

Deeper source material (only if needed): `UI:UX Skills Reference/claude-design-skills-main/skills/design-critique/references/laws-of-ux.md`,
`…/journey-map/`, `…/screen-flow-diagram/`, `UI:UX Skills Reference/ux-research-skills-main/skills/{competitive-analysis,user-personas,jobs-to-be-done,research-readout}/`.
