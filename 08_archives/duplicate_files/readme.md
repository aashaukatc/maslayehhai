# Masla Yeh Hai — Design System

> **Project-scoped design system — Startup_Masla Yeh Hai only.**
> Tokens, fonts, components, copy, and skill rules in this project belong to a single venture. Do not reuse on other brands.
>
> **Sach. Soch. Samjh.** — Truth. Thinking. Action.
> A Pakistan-first social change movement, EdTech platform, and data-backed editorial media company.
> *Voice:* Street-smart elder brother · funny truth teller · calm reformer · tough coach.
> *Color ratio:* 70% black/neutral · 20% cream/brown · 10% orange or green.
> *CTA rule:* Reform Green for positive action · Truth Orange for urgency · Chai Brown for warm identity.

---

## Index

| File / folder | What it holds |
|---|---|
| `README.md` | This file — brand context, content fundamentals, visual foundations, iconography. |
| `SKILL.md` | Agent-Skills compatible entry point for Claude Code. |
| `colors_and_type.css` | Token-driven CSS variables + utility classes (buttons, pills, prose). Import this in every artifact. |
| `fonts/` | Webfont links + substitution notes (Google Fonts: Fraunces, Inter, JetBrains Mono). |
| `assets/` | Logos, site icon, header art, app screenshot. Copy these into prototypes. |
| `preview/` | Design-system preview cards (colors, type, components) shown in the Design System tab. |
| `ui_kits/website/` | Marketing + editorial site recreation. Run `index.html`. |
| `ui_kits/social/` | Instagram, reels, YouTube thumbnails, poll & quote cards. |
| `slides/` | Investor / director sample deck (`index.html`, 9 slides). |
| `strategy/` | **Authoritative source pack** — mirrored directly from the founder's `MaslaYehHai/` folder. Read these BEFORE building copy. |
| `strategy/01_Bio_Pack.md` | Canonical bio voice — IG/X/LinkedIn/YouTube bios, About-page copy, founder bio (Aftab Shaukat). |
| `strategy/business_master_pack/` | 11 docs — brand kit, editorial doctrine, writing guide, core values, business analysis, BMC, financials, roadmap. |
| `strategy/enterprise_pack_v2/` | 13 docs — investor summary, Pakistan market model, 12-month financials, revenue architecture, org chart, ClickUp ops, risk register, content engine, AI blueprint, BI dashboard, founder manual, SECP checklist, 90-day plan. |

**Authority order when sources disagree:**
1. `strategy/01_Bio_Pack.md` (canonical voice — written latest, May 2026)
2. `strategy/business_master_pack/10_Brand_Kit.md` + `06_Editorial_Doctrine.md` + `09_Writing_Style_Guide.md`
3. `strategy/enterprise_pack_v2/*` (operational + investor)
4. `extracted/Masla_Yeh_Hai_Forensic_Brand_Identity_Guidelines.txt` + `Masla_Yeh_Hai_Canva_Brand_Guidelines.txt` (visual rules)
5. Legacy V3 docs in `extracted/` (Master Strategy Report V3, Operating Model V3, Investor Deck V3) — **superseded** by Founder Pack USD figures, kept for context only.

**Sources used to build this system (all extracted to `extracted/` for fast re-reading):**
- `Masla_Yeh_Hai_Forensic_Brand_Identity_Guidelines.pdf` — colors, fonts, logo, hierarchy.
- `Masla_Yeh_Hai_Canva_Brand_Guidelines.pdf` — voice, content formulas, 70/20/10 color ratio, CTA rules.
- `Masla_Yeh_Hai_Master_Strategy_Report_V3.docx` — full venture strategy, personas, JTBD, KPIs, governance *(legacy V3, superseded by Founder Pack)*.
- `Masla_Yeh_Hai_Investor_Incubator_Deck_V3.pptx` — official narrative + numbers *(legacy V3)*.
- `Masla_Yeh_Hai_Operating_Model_V3.xlsx` — 36-month P&L, PKR figures, assumptions, dashboard *(legacy V3)*.
- `Masla Partnership and Affiliate Strategy Report.docx` — partner/affiliate logic.
- **Founder Pack (May 2026, canonical)** — `MYH_Bio_Pack_v1.md` + `Masla_Yeh_Hai_Business_Master_Pack/*` + `Masla_Yeh_Hai_Enterprise_Pack_V2/*` mirrored to `strategy/`.
- Figma file: *Masla Yeh Hai — Complete Design System Blueprint* (3 pages, 10 frames).
- Uploaded brand assets: `uploads/logo.png`, `uploads/site icon.png`, `uploads/masla_header.png`, `uploads/App.png`.

**Heads-up on connectors:** ClickUp, WordPress, and Canva are part of the operating stack per the strategy doc, but are not directly readable from this design environment. The system is built to export TO them (PNG/PDF/PPTX/HTML), not pull from them live.

---

## What Masla Yeh Hai is

A three-layer venture system, not "a content page":

1. **Social Change Movement** — values-led public reasoning around dignity, responsibility, civic clarity, competence, self-sufficiency.
2. **EdTech + Practical Learning** — courses, sprints, quizzes, badges, cohorts, toolkits, gamified learning journeys built from real audience problems.
3. **Blog + Research Editorial** — passive evergreen stories, issue explainers, polls, surveys, dashboards, public reports, evidence-backed insights.

**Audience:** Pakistan + Urdu/Hindi speakers first; ages 16–46 (students, job seekers, early-career adults, family builders); diaspora later.

**Brand Personality:** Street-smart, warm, bold, practical, intelligent, sharp but fair, respectful but not soft.

**Visual Direction:** Modern digital chai adda meets premium civic media. Warm earthy palette, strong editorial layouts, dark authority sections, cream reading surfaces, rounded cards, practical UI, data-backed trust cues.

**Brand Promise:** *We identify real problems, explain them clearly, and move people toward better thinking and better living.*

**Content formula:** Hook → Reality → Insight → Action.
**Signature format:** Roman Urdu headline + simple English translation.
> *Masla Yeh Hai: Degree Hai, Direction Nahi*
> We have degrees, but no direction.

---

## Sources used to build this system

- **Figma file** — *Masla Yeh Hai — Complete Design System Blueprint* (mounted as virtual filesystem). 3 pages, 10 frames covering Brand Foundations, Design Tokens, Product Architecture, Templates, Components, Governance, Roadmap.
- **Brand assets uploaded by user** — `uploads/logo.png`, `uploads/site icon.png`, `uploads/masla_header.png`, `uploads/App.png`. All copied into `assets/`.
- **Design spec** — full company description, color tokens, type tokens, governance and voice rules supplied in chat.

> No external codebase was attached. WordPress + React/Tailwind is the stated engineering target; this system is token-driven and framework-agnostic so it can ship to all of those plus social templates, reports, and future apps.

---

## CONTENT FUNDAMENTALS

### Voice
**Sharp but fair. Bold but respectful. Street-smart but credible. Warm but not soft. Practical, not preachy. Evidence-backed, not arrogant. Challenge ideas, not people.**

### Tone shifts by surface
| Surface | Tone |
|---|---|
| Social hook (IG, Reels, YT thumbnail) | Sharp, provocative, Roman Urdu headline first |
| Blog / editorial | Calm, structured, evidence-led, longer sentences |
| Course / sprint | Practical, action-oriented, second-person ("you'll build…") |
| Research / dashboard | Neutral, sourced, label-clear ("Internal poll, n=412") |
| Founder note | Warm, first-person plural ("we"), conversational |
| Investor / incubator | Confident, structural, market-language |

### Casing & punctuation
- Headlines: **Title Case or Sentence case**, never ALL CAPS for paragraphs. ALL CAPS allowed only for short pills/labels (≤3 words).
- Roman Urdu always starts a hooked headline; English translation follows on the next line in lighter weight.
- End hooks with a **question or a clean period**, not exclamation marks. Exclamations read as "angry protest aesthetic" — banned.
- Numbers stay numerals in headlines (`80%`, `3 layers`), spelled out only inside flowing prose when ≤ ten.

### Person & address
- **"We"** for the movement (editorial, founder voice). **"You"** for the learner (course, sprint, CTAs). Never **"I"** outside an explicitly bylined founder note. Never **"they"** for the audience — that reads condescending.
- Pakistan/Urdu/Hindi first — never apologise for cultural specificity. Diaspora is welcomed, not catered to.

### Emoji & punctuation marks
- **No emoji in body copy or UI.** Emoji conflicts with the "premium civic media" mark.
- Allowed in social previews/Reels covers **only** if they replace what would otherwise be an icon (≤1 per asset). Default is the brand's own iconography.
- Em-dashes `—` welcome. Avoid ellipses `…` (reads passive-aggressive). No double-spacing.

### Signature patterns
- **Bilingual headline:** `Masla Yeh Hai: <Roman Urdu>` / *English translation* — every flagship hook uses this.
- **Hook → Reality → Insight → Action** — every long-form piece follows the four-beat structure.
- **Evidence labels** — every stat carries a source pill: `Internal Poll · 412 responses · Oct 2025`. Never bare percentages.
- **CTA verbs** — `Read the Reality`, `Take the Survey`, `Start the Sprint`, `Join the Cohort`. Never generic `Learn More`, `Click Here`, `Sign Up`.

### What we don't say
No fake statistics. No hate speech. No defamation. No reckless allegations. No motivational fluff ("Believe in yourself!"). No corporate hedging ("solutions that empower stakeholders…"). No fake luxury ("elevated", "curated"). No childish hype ("game-changer", "🔥🔥🔥").

---

## VISUAL FOUNDATIONS

### The Mood
A digital chai adda where evidence is on the table. Warm cream paper, earthy browns, the orange of a chai stove flame, the green of a thoughtful counter-argument, and the deep black of an authority section that says *"this matters."* Premium without being polished-corporate; street without being scrappy.

### Color
Six core tokens (full list in `colors_and_type.css`):

| Token | Hex | Use |
|---|---|---|
| Masla Black | `#111111` | Authority sections, headlines, primary text on cream |
| Steam Cream | `#F4EDE3` | Reading surface, page background, text on dark |
| Chai Brown | `#6B4423` | Warm earthy accent, secondary CTAs, founder/heritage cues |
| Reform Green | `#2F6B4F` | Progress, evidence labels, course/sprint accents |
| Truth Orange | `#C96A1A` | Primary action, hooks, accent bars, "this is the point" |
| Slate Gray | `#3A3F45` | Body copy on cream |

Section colors alternate in long pages: cream surface → dark authority → cream surface. Never two dark sections back-to-back.

### Type
- **Headlines:** League Spartan ExtraBold (800) — geometric, square, civic-confident. Falls back to Inter ExtraBold (which the Figma uses 100% for headlines).
- **Body:** Inter (400/500/700) — neutral, dense, screen-optimised.
- **Quotes / accent:** Poppins SemiBold for pull-quotes only. Used sparingly.
- **Line height:** `1.18` for headlines (matches Figma exactly), `1.65` for long-form reading.
- **Letter spacing:** `-0.01em` on headlines, default on body, `+0.02em` on small caps labels.

### Spacing
4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96. Cards always pad `32px`. Outer frame radius `28px`, inner card radius `22px`.

### Backgrounds
- **No full-bleed photography by default.** Imagery is editorial — square or 4:3 cropped, sits inside cards, never bleeds.
- **No gradients on UI surfaces.** Flat cream or flat black. Gradient is reserved for the **logo speech-bubble outline** (orange→yellow) and nowhere else.
- **No textures or patterns** on body surfaces. Allowed: a faint paper-grain at ≤4% opacity on hero sections **only**, never on cards.
- **No mesh / blob / aurora backgrounds.** Banned.

### Animation
- Calm and short. `200ms` standard, `120ms` micro, `320ms` for section reveals.
- `cubic-bezier(0.22, 1, 0.36, 1)` for entry/hover. No bounces, no springs, no parallax.
- Fade + 4–8px upward translate for content reveals. No card flips, no rotations.

### Hover states
- Buttons: darken to `--orange-deep` / `--green-deep` / pure black. Never lighten, never add shadow.
- Cards: lift `shadow-sm → shadow-md` and translate `-2px`. Border stays.
- Links: underline appears on hover, color stays.

### Press states
- Buttons translate `+1px` (the active rule on `.my-btn`). No scale shrink.
- No ripple. No glow.

### Borders
- Cards: `1px solid #D8C7B4` (cream-border) on white surface. Hairline.
- Dark cards: no border, contrast comes from elevation (`#1A1A1A` on `#111111`).
- Dividers in long-form: 1px `--cream-divider` (#E8DECF), full-bleed inside the reading column.

### Shadows
Soft, editorial, never glossy. Three steps: `xs` for resting cards, `sm` default, `md` on hover. Inner shadow `inset 0 0 0 1px cream-border` is the alternative to a hairline border on busy surfaces.

### Protection gradients vs capsules
For text-on-image (rare), use a **solid black 60% capsule** behind the text rather than a gradient. Gradients read cheap; flat capsules read editorial.

### Layout rules
- **Mobile-first.** Default reading column is 600px; max headline column 720px.
- **Fixed elements:** sticky top nav (cream surface, 1px bottom border), no other fixed UI. No floating chat bubbles. No cookie banners spanning the bottom.
- **Card grids:** 1 / 2 / 3 / 4 columns at 360 / 720 / 1080 / 1440 breakpoints.

### Transparency & blur
Used sparingly. Sticky nav uses `backdrop-filter: saturate(140%) blur(8px)` over a `rgba(244,237,227,0.85)` background. Modal scrim: `rgba(17,17,17,0.55)`. **No frosted-glass cards.**

### Imagery temperature
Warm. If photography is used, it leans **golden-hour or interior tungsten**, not cool overcast. Black-and-white reportage is acceptable for serious editorial pieces. **Never neon, never saturated stock.** Avoid stocky-business photos entirely.

### Corner radii
`8 / 12 / 16 / 22 / 28 / 32 / pill`. Cards default to `22px`. Outer frames `28px`. Buttons and pills are full-pill. Inputs `12px`. Avatars are circles.

### Cards
- White background.
- 1px cream-border.
- 22px radius.
- 32px padding.
- Optional 6px-tall pill-shaped accent bar at the top — orange (default), green (evidence/progress), brown (heritage). Replaces a heavy header.
- Soft shadow (`--shadow-sm`).

This is the single most important component pattern. Every card in the system is a variation on this base.

---

## ICONOGRAPHY

The Figma carries no custom icon set. The brand's iconography approach is **restraint over decoration**:

1. **The logo is the brand's only mandatory mark** — speech-bubble with `M` inside, orange→yellow stacked outline, on black or cream. Never on gradient, never tilted, never recoloured. Located in `assets/logo.png` (full lockup) and `assets/site-icon.png` / `assets/app-icon.png` (square marks).
2. **Line icons** — Lucide is the chosen system (24px, 2px stroke, rounded join). Loaded via CDN in artifacts that need icons. It pairs cleanly with Inter and stays out of the way of bold headlines.
3. **No emoji in UI.** No flag emoji, no 🔥, no 🎯. Emoji is reserved for social previews where it stands in for an icon (≤1 per asset).
4. **No Unicode glyphs as icons** (★, ➜, ✓ in body). Use the actual Lucide icon.
5. **No custom illustrated mascots.** The brand voice is media-credible; mascots read childish.
6. **Data icons** — bar / line / pie are drawn as actual charts, never decorative icons of charts.

> **Substitution flag:** Lucide is a CDN substitute, not a delivered asset. Once we have a custom Masla icon set (chai cup, qalam/pen, scale, dharti/earth, etc.) it replaces Lucide. Until then, Lucide ships.

CDN: `https://unpkg.com/lucide@latest/dist/umd/lucide.js` — initialise with `lucide.createIcons()` after DOM load.

---

## Font note (self-hosted)

The brand spec specifies **League Spartan** + **Montserrat** for headlines, **Inter** + **Open Sans** + **Lato** for body, and **Poppins** for accent quotes. **All six families are now self-hosted** in `/fonts/` as `.woff2` — no Google Fonts CDN dependency. The system runs fully offline.

---

## Index

| Path | What's there |
|---|---|
| `README.md` | This file — brand context, content rules, visual foundations, iconography |
| `SKILL.md` | Cross-compatible skill manifest for Claude Code / Claude.ai |
| `colors_and_type.css` | All design tokens as CSS variables + reusable patterns (`.my-card`, `.my-btn`, `.my-pill`, `.my-bilingual`) |
| `assets/` | Logo lockup, site icon, app icon, header — all copied from user uploads |
| `preview/` | Design System tab cards (colors, type, components) |
| `ui_kits/website/` | High-fidelity website UI kit — homepage, blog post, course page, dashboard |
| `ui_kits/social/` | Instagram carousel + Reel cover + YT thumbnail templates |
| `slides/` | Investor / incubator slide templates (16:9) |

---

## Final design test

Does this feel **smart, warm, useful, bold, trustworthy, practical, research-backed, and commercially scalable**?

If not, revise.
