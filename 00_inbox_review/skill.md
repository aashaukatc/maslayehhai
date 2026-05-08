---
name: masla-yeh-hai-design
description: PROJECT-SCOPED design skill for the single venture "Masla Yeh Hai" (project rendered as Startup_Masla Yeh Hai). Generate well-branded interfaces, decks, social assets, and editorial pages. Tagline Sach · Soch · Samjh. Bilingual (Roman Urdu + English). Voice: street-smart elder brother, calm reformer, tough coach. Audience 16–46 in Pakistan + diaspora. Founder: Aftab Shaukat.
scope: project-only
user-invocable: false
---

# Masla Yeh Hai — Project Design Skill

> **Scope: this project only.** This design system, its tokens, fonts, components, and skill rules are exclusively for the *Masla Yeh Hai* venture. Do not reuse on other brands or clients.

## Authoritative source order (read these in priority before building anything substantial)
1. `strategy/01_Bio_Pack.md` — bios, IG/X/LinkedIn copy, founder bio (canonical voice).
2. `strategy/business_master_pack/10_Brand_Kit.md` — colors, tagline, personality.
3. `strategy/business_master_pack/06_Editorial_Doctrine.md` — voice rules, dual headline format.
4. `strategy/business_master_pack/09_Writing_Style_Guide.md` — tone, formula, examples.
5. `strategy/business_master_pack/08_Core_Values.md` — Sach, Soch, Samjh + 7 supporting values.
6. `strategy/business_master_pack/01_Executive_Idea_Brief.md` — concept, promise, revenue.
7. `strategy/business_master_pack/04_Financial_Projections.md` — 3-year USD figures.
8. `strategy/business_master_pack/05_Business_Model_Canvas.md` — full canvas.
9. `strategy/enterprise_pack_v2/04_Revenue_Architecture.md` — six revenue lines.
10. `strategy/enterprise_pack_v2/13_90_Day_Launch_Plan.md` — launch milestones.
11. `extracted/Masla_Yeh_Hai_Forensic_Brand_Identity_Guidelines.txt` — fonts, hierarchy, logo.
12. `extracted/Masla_Yeh_Hai_Canva_Brand_Guidelines.txt` — content formulas, 70/20/10 ratio.
13. `extracted/Masla_Yeh_Hai_Operating_Model_V3.txt` — PKR financial model (legacy v3).

When the founder pack and the legacy v3 docs disagree, **the founder/Bio Pack and Brand Kit win.**

## Hard brand rules
- **Colors**: Masla Black `#111111`, Steam Cream `#F4EDE3`, Chai Brown `#6B4423`, Reform Green `#2F6B4F`, Truth Orange `#C96A1A`.
- **Color ratio**: 70% black/neutral · 20% cream/brown · 10% orange or green accents.
- **Headline fonts**: League Spartan Bold / Montserrat ExtraBold. **Body**: Inter / Open Sans / Lato. **Accent quote**: Poppins SemiBold. All self-hosted in `/fonts/`.
- **CTA color rule**: Reform Green for positive action · Truth Orange for urgency · Chai Brown for warm identity.
- **Personality**: "Modern chai adda meets premium civic media."
- **Logo**: Speech bubble + M icon. Clear space = height of M. Never stretch, recolor, or place on busy bg without solid container.

## Voice (verbatim from Editorial Doctrine + Style Guide)
"Street-smart elder brother. Sharp, warm, practical."
"Bold but fair. Painful truth with hope."

**Rules:** Challenge ideas, not people. Avoid needless controversy. Use evidence when possible. End with action.

**Forbidden:** corporate jargon, fake motivation, insults, outrage farming, cheap clickbait.

## Mandatory content formulas
- **Hook → Reality → Insight → Action** (every editorial piece).
- **Dual Voice Headline System**: Roman Urdu lead + simple English translation. Always paired on hero surfaces.
  Canonical example: *Masla Yeh Hai: Degree Hai, Direction Nahi (We have degrees, but no direction.)*
- **Carousel structure**: Slide 1 hook · 2–6 problem · 7–9 solution · 10 CTA.
- **Reels covers**: 3–6 words max, bold, high contrast, icon visible.
- **YouTube thumbnails**: 2–4 words, big face/icon, bold colors, curiosity not clickbait.

## Three-layer architecture (always model in product surfaces)
1. **Movement** — public reasoning, editorial, dual-voice headlines.
2. **EdTech** — courses, memberships, community.
3. **Research / Civic Intelligence** — surveys, dashboards, public reports.

## Core values (8 supporting Sach · Soch · Samjh)
Dignity · Responsibility · Self-sufficiency · Respect · Learning · Courage · Reform through competence.

## Personas
1. Students 16–24 · 2. Early-career 25–35 · 3. Family builders 35–46 · 4. Diaspora Urdu/Hindi audiences.

## Audience JTBD (founder framing)
"Wake people up without humiliating them. Make people think, then act. Reform happens through competence, not emotion."

## Revenue lines (six)
Courses · Memberships · Sponsorships · Advisory/consulting · Premium reports · Affiliate partnerships.

## 3-year financial frame (USD, founder pack)
Y1 $8K rev → Y2 $35K → Y3 $95K. Y3 mix: Courses 40% · Sponsorships 20% · Membership 15% · Consulting 15% · Reports/Data 10%.
*(Legacy V3 PKR model — Y1 1.71M / Y2 11.99M / Y3 30.38M PKR — is also in `extracted/`. Reconcile USD per the founder pack as canonical.)*

## 90-Day launch plan (founder pack)
Days 1–30 website + identity · 31–60 audience growth + surveys · 61–90 first monetization.

## Founder
**Aftab Shaukat** — Founder/CEO. US Healthcare RCM + business operations + systems architecture background. Bring his discipline frame ("systems thinking, operational clarity, evidence-backed decisions") forward in any founder-facing surface.

## Output behavior
- All HTML artifacts MUST `<link rel="stylesheet" href="…/colors_and_type.css">`. Tokens and self-hosted fonts live there.
- Reach for components in `ui_kits/website/` and `ui_kits/social/` first; build new only when needed.
- Slide decks use `slides/deck-stage.js` at 1920×1080.
- Roman Urdu in Latin script (Roman Urdu) is default; only add Nastaliq if explicitly requested.
- Every statistic in a deliverable MUST carry a source line.
- Bio/about/founder copy: pull verbatim from `strategy/01_Bio_Pack.md` whenever possible — that's the canonical voice.

## When invoked cold
Ask which surface (Movement editorial · EdTech course · Research dashboard · Social asset · Investor/Founder pitch · Founder bio · About page). Then ask Hook + Action and bilingual headline pair before building.

## Connectors
ClickUp (operating model `06_ClickUp_Operating_Model.md`), WordPress, and Canva are part of the operating stack but are not directly readable from this design environment. Treat them as targets for export (PNG / PDF / PPTX / HTML embed).
