# Sections — what goes on the page, in order

Based on the Ungrammary pages (Adobe, REDCap Cloud) + the ux-case-study section guide.
Not every project needs every section. Required = ●, optional = ○.

| # | Section (left label) | Purpose | Typical components |
|---|---|---|---|
| ● 1 | **Hero** (no label) | Project name eyebrow + one big outcome-style headline + hero image + meta row | `.hero`, `.meta` (Industry · My role · Timeline · Platform/Preview link) |
| ● 2 | **OVERVIEW** | What the product is, who uses it, the business goal. 2–4 sentences. Bold lead sentence + muted follow-up. | `.lead`, optional module chips / platform cards |
| ● 3 | **CHALLENGES** | What was broken + what he faced. 3 cards, each = title + 1–2 lines. | `.cards-3` tinted cards with icon |
| ○ 4 | **RESEARCH** | Only if real research happened. Methods + numbers + the "aha" finding. | `.ladder` stats, insight cards, quote, competitor table |
| ○ 5 | **USERS** | Roles/personas (for Syncbari: tenant roles — owner, manager, staff, client). Evidence-based only. | `.user-cards`, role tier diagram |
| ○ 6 | **STRATEGY** | Design goals / direction — 3–4 numbered cards. | `.goals` numbered cards |
| ● 7 | **SOLUTIONS** | One intro line, then 3–6 feature blocks. Each block = heading, *what → why → what it solves*, visual. | `.feature` (text + visual side by side), `.feature--wide` full width, `.decision` (Option A vs B), `.before-after` |
| ○ 8 | **VISUAL LANGUAGE / BRAND** | Brand board like Musemind/Behance identity posts: logo in use (white / brand colour / dark + pattern), typography specimen (big "AaBb", weights, real type scale from Figma), blurred big-word "Color and typography" panel, notched colour cards with HEX/RGB/CMYK, UI style chips, CSS-built brand mockups (phone app icon, poster, business cards, social post). Colours + fonts come from the Figma file (REST API). If he didn't design the logo, say so on the page and call it "Visual language". Photoreal mockups (mugs, buildings) only if he supplies them. | `.logo-grid`, `.type-board`, `.blur-word`, `.palette`, `.ui-kit`, `.apps` (see case-studies/syncbari/index.html) |
| ● 9 | **IMPACT** | Numbers + qualitative proof + praise. | `.stats` (3 big numbers), `.quote-card` (boss/CEO/user), `.impact-cards` |
| ● 10 | **REFLECTION** | 1 real thing he'd change, 1 real learning. Short. | prose |
| ● 11 | **Closing CTA** | "Next case study →" + his name + "Let's work together". His personal brand here. | `.next`, `.cta` |

## Writing each section

**Hero headline** — an outcome/ambition sentence like Ungrammary ("Elevating clinical research
through a unified data platform"), not just the product name. ≤ 14 words. Specific to this product.

**Overview** — first sentence bold (what + for whom); second paragraph muted (scale, context, goal).

**Challenges** — user-facing + business-facing. Name *who* felt the pain. Each card title is a
noun phrase ("Too many modules, one sidebar"), body says the consequence.

**Research** — only real methods and real numbers. Present findings that *changed direction*,
not a method list. Limited research is fine — name the constraint honestly.

**Solutions** — lead with the overview line, then each feature block:
- Heading = benefit ("Find any client in two clicks"), not the module name alone
- Body: what he designed → why (user need / UX principle / business) → what it solves
- At least ONE `.decision` block per case study: two options, the trade-off, his call.
- Use laws of UX only when they genuinely explain a choice (Hick's law for fewer nav items,
  progressive disclosure for advanced settings, Jakob's law for familiar patterns,
  Fitts's law for primary action placement, Miller/chunking for grouping modules).

**Impact** — hard numbers with context (what, over what period). Then proof: user quote,
boss/CEO praise (exact words, his permission for name/title). No numbers → qualitative proxies,
stated honestly ("Launched in [month]; staff stopped asking where to find invoices").

**Reflection** — one real mistake or surprise, one learning. No platitudes.
