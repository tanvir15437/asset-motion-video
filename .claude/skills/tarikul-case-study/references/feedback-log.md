# Feedback log

Apply confirmed preferences silently. Append new signals at the bottom.
Entry format: `- YYYY-MM-DD · [project] · signal · proposed change · status (pending/approved/declined)`

## Confirmed preferences
- 2026-11-28 · all · Layout like Ungrammary case studies (Adobe, REDCap Cloud): serif display hero, left section labels, soft tinted cards, stat ladder, quote card. · approved
- 2026-11-28 · all · Theme (fonts/colours) comes from each project, not his personal brand. · approved
- 2026-11-28 · all · Visuals mixed: Figma exports for hero/key screens, rebuilt components for details. · approved
- 2026-11-28 · all · Wants iteration over first-try perfection. · approved
- 2026-11-28 · all · Also likes Musemind agency case studies (Behance blocks fetching — ask him for PDF/screens). · noted

## What each case study proves
- Syncbari (v1, 2026-11-28) — complexity → clarity: unified multi-channel inbox, channel-icon decision (3 options), client context / no single-person dependency, message→delivery flow, invoices + local payments, roles at invite, website.

## Log
- 2026-11-28 · syncbari · He wants team names shown (PM + junior full-stack devs), CEO NOT named, no reflection section when he has nothing real to say. · applied in v1 · approved
- 2026-11-28 · all · Blur his phone/email if visible inside Figma exports (done via CoreImage on the case-study copy, originals untouched). · approved (profile rule)
- 2026-11-28 · all · He doesn't want MCP for Figma. Export route that works: Figma REST API with his personal token in `.figma-token` (project root, chmod 600): GET /v1/files/<key>/nodes?ids=<page>&depth=2 to list frames → /v1/images/<key>?ids=…&scale=2&format=png → save raw 2x to case-studies/<slug>/figma/, web copies (2000px, private info blurred) to assets/. · approved
- 2026-11-28 · syncbari · Research: he asked me to add research myself — added only items grounded in his answers (pain journey from interviews, inbox pattern study he mentioned, dogfooding). Impact = dogfooding by own team. · approved
- 2026-11-28 · all · Every case study needs a branding / visual-language board (refs: BlueTree, Musemind Teravo + Dustrial, Onest + Aeonik type specimens). Pull real fonts/colours from Figma, not from video rebuilds. · approved
- 2026-11-28 · syncbari · Framer: edit the existing Projects CMS item directly (no separate branch; Framer auto-branches on first edit — merge after his OK). Confirm with him before any Framer edit. · approved
- 2026-11-28 · syncbari · v2: case study was too text-heavy → visual-first redesign, visual language before UI, device mockups (his mockup photos), project = main screen not kanban, website as long-page columns + iPad, screens wall, 'Thank you for scrolling!' ending. · approved
