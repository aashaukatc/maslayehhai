# Public Launch Final Checklist

This checklist closes the private-to-public launch phase for Masla Yeh Hai.

## Current target

- Main website: `maslayehhai.com`
- Editorial/blog hub: `maslayehhai.blog`
- Open subdomain: `open.maslayehhai.com` redirects to main website
- Hosting: GitHub Pages
- DNS/security: Cloudflare
- Source of truth: GitHub repository

## P0 before public launch

- [ ] GitHub Pages serves `maslayehhai.com`
- [ ] Cloudflare DNS points apex domain to GitHub Pages
- [ ] HTTPS works on `maslayehhai.com`
- [ ] `open.maslayehhai.com` redirects to `maslayehhai.com`
- [ ] `maslayehhai.blog` routes to the editorial/blog hub or agreed fallback
- [ ] Branch ruleset protects `main`
- [ ] Repository Health Check passes on `main`
- [ ] Codex PR for public collaboration pages is merged
- [ ] WordPress production use is retired or intentionally parked

## P0 file review before making repo public

Review whether these files should remain public, be sanitized, or move to a private archive:

- WordPress XML exports
- RCM technical architecture files
- RevHealth mockup or pitch package files
- Any archive folders
- Any audit/report folders
- Any raw exports or spreadsheet/data files

If the repository is made public before full review, keep the public launch scope conservative and remove questionable material first.

## Required public foundation files

- [x] `README.md`
- [x] `SECURITY.md`
- [x] `CONTRIBUTING.md`
- [x] `CODE_OF_CONDUCT.md`
- [x] `GOVERNANCE.md`
- [x] `PRIVACY.md`
- [x] `BRAND_USAGE.md`
- [x] `ROADMAP.md`
- [x] `SPONSORS.md`
- [x] `VOLUNTEERS.md`
- [x] `LICENSE`
- [x] `.github/pull_request_template.md`
- [x] `.github/ISSUE_TEMPLATE/`
- [x] `.github/workflows/repository-health-check.yml`

## Recommended GitHub Project fields

- Status
- Priority
- Workstream
- Timeline
- Owner
- Launch phase
- Blocker status

## Launch phases

### Phase 0 — Foundation

Governance, security, domains, Pages, Cloudflare, sponsor/volunteer foundation, and public collaboration pages.

### Phase 1 — Public website launch

Homepage, navigation, footer, blog gateway, contact, legal links, sponsor/volunteer pages, and GitHub Pages stability.

### Phase 2 — Editorial launch

First canonical posts, blog domain routing, media literacy format, correction policy, and distribution workflow.

### Phase 3 — Community and collaboration

GitHub Discussions, public roadmap, volunteer roles, sponsor outreach, and contributor onboarding.

## Final public launch rule

Make the repository public only when the site works, the public story is clear, and the repository does not expose private, sensitive, or strategically premature material.
