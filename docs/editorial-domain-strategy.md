# Editorial Domain Strategy

## Final domain roles

- `maslayehhai.com` — canonical institutional website and main public home
- `maslayehhai.blog` — canonical editorial/blog publishing hub
- `open.maslayehhai.com` — redirect to main site for now; can later become an open collaboration hub if needed

## Strategic decision

Do not build duplicate websites across multiple domains.

Use one institutional home and one dedicated editorial hub:

- `maslayehhai.com` explains the institution, mission, projects, courses, research, contact, and collaboration model.
- `maslayehhai.blog` carries the editorial journal, essays, watchdog content, media literacy, social analysis, and content archive.

External platforms are not the source of truth. They are distribution surfaces.

## Recommended use of maslayehhai.blog

`maslayehhai.blog` should represent the editorial and journalistic layer of Masla Yeh Hai.

Primary purpose:

- social journalism
- civic education
- media literacy
- public-interest explainers
- social media watchdog work
- misinformation pattern analysis
- cultural and economic commentary
- Pakistan-first reporting and interpretation
- long-form editorial archive
- correction and clarification log

Expansion sequence:

1. Pakistan
2. South Asia
3. Asia
4. Europe and diaspora
5. Global comparative civic intelligence

## Publishing architecture

Main publishing rule:

- The complete canonical version is published on `maslayehhai.blog`.
- `maslayehhai.com` links to the blog from top navigation and featured sections.
- External platforms receive adapted versions, summaries, excerpts, visuals, carousels, infographics, or platform-native derivatives.

This means one idea can become multiple assets:

1. Canonical article on `maslayehhai.blog`
2. Short professional post on LinkedIn
3. Mirror/excerpt on Blogger or Medium/Substack, if useful
4. Instagram carousel or infographic
5. YouTube short or long explainer
6. X/thread-style summary, if used
7. GitHub issue/discussion for corrections, sources, or contributor notes later
8. Newsletter edition or email summary later

## Platform recommendation

Best current setup:

- Host the institutional website on GitHub Pages under `maslayehhai.com`.
- Use `maslayehhai.blog` as a dedicated editorial/blog hub.
- Use Cloudflare for DNS, redirects, and routing.
- Use LinkedIn, Blogger, Medium/Substack, Instagram, YouTube, and future GitHub Discussions as distribution channels.

Do not make Blogger, LinkedIn, or any third-party platform the main source of truth.

## Why the blog domain should be canonical for editorial content

- It gives the editorial layer a clear identity.
- It separates institutional pages from journal/editorial content.
- It can become the archive for articles, investigations, explainers, watchdog notes, and corrections.
- It supports SEO positioning around public-interest writing.
- It can feed all other content formats.
- It protects the brand from platform dependency.

## Why GitHub should remain the source of truth for site code/docs

- The project keeps technical control.
- Git history creates an auditable editorial and documentation archive.
- Pull requests can support review and corrections.
- Issues can support public tips, corrections, and topic suggestions.
- GitHub Pages keeps hosting cost low.
- Cloudflare can manage DNS, redirects, caching, and basic security.

## Distribution channels and roles

Use external platforms as satellites:

- LinkedIn: founder authority, professional commentary, partnerships, executive summaries
- Blogger: optional lightweight mirror/archive/excerpt only, useful for Google ecosystem presence
- Medium/Substack: optional reach, newsletter, and long-form discovery experiments
- GitHub Discussions: contributor/community debate once repo is public
- Instagram/Facebook: visual storytelling, carousels, reels, public engagement
- YouTube: explainers, video essays, visual analysis, shorts
- X/Twitter: short debate threads and public-interest alerts, if used

## Content format matrix

| Original idea | Blog hub | LinkedIn | Instagram | YouTube | Blogger/Medium/Substack | GitHub |
|---|---|---|---|---|---|---|
| Social problem analysis | Full article | Executive summary | Carousel | Explainer | Excerpt/mirror | Source notes |
| Media watchdog note | Evidence log | Professional angle | Visual breakdown | Short analysis | Optional summary | Corrections thread |
| Survey/report insight | Full report note | Data insight | Infographic | Dashboard walk-through | Newsletter version | Data/docs note |
| Civic education topic | Guide/article | Leadership lesson | Visual story | Tutorial | Optional mirror | Open issue for improvements |

## Editorial foundation

All watchdog/journal-style content must follow these rules:

- separate evidence from opinion
- cite sources when making factual claims
- avoid defamation
- avoid hate speech
- avoid reckless allegations
- critique systems and behaviors, not private individuals
- label internal surveys clearly
- correct mistakes publicly when needed
- maintain dignity and public usefulness
- avoid presenting AI-generated claims as verified facts
- preserve screenshots/evidence only when legally and ethically safe

## Suggested blog sections

- Pakistan Watch
- Social Media Watch
- Education Watch
- Jobs & Income
- Civic Literacy
- Media Literacy
- Public Data Notes
- South Asia Lens
- Diaspora Lens
- Visual Analysis
- Corrections & Clarifications

## Suggested URL plan

Institutional site:

- `maslayehhai.com`
- `maslayehhai.com/about.html`
- `maslayehhai.com/start-here.html`
- `maslayehhai.com/courses.html`
- `maslayehhai.com/reports.html`
- `maslayehhai.com/contact.html`

Editorial hub:

- `maslayehhai.blog`
- `maslayehhai.blog/pakistan-watch/`
- `maslayehhai.blog/social-media-watch/`
- `maslayehhai.blog/education-watch/`
- `maslayehhai.blog/media-literacy/`
- `maslayehhai.blog/corrections/`

Static fallback while routing is simple:

- `maslayehhai.blog` can first redirect to `https://maslayehhai.com/blog.html`
- Later it can host or route to a dedicated blog build.

## Navigation rule

The main website top navigation must include a clear Blog button.

Recommended label:

- Blog
- Journal
- Watch

Recommended first version:

- Label: Blog
- Target: `https://maslayehhai.blog`

## Non-negotiable rule

The editorial layer must become credible before it becomes aggressive.

Credibility comes from evidence, corrections, restraint, consistency, transparency, and usefulness — not outrage.
