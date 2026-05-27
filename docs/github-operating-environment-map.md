# GitHub Operating Environment Map

This document maps how GitHub should be used for Masla Yeh Hai.

## Repository role

Repository: `aashaukatc/maslayehhai`

Primary role:

- source of truth for the public website
- GitHub Pages host for `maslayehhai.com`
- public documentation hub
- collaboration gateway
- issue and project tracking layer
- future automation and agent execution base

## Domain map

- `maslayehhai.com` — canonical main website, hosted through GitHub Pages
- `maslayehhai.blog` — canonical editorial/blog hub or blog gateway
- `open.maslayehhai.com` — redirect to main site for now; can later become collaboration hub

## Branch model

Current production branch:

- `main`

Recommended working branches:

- `docs/...` for documentation changes
- `site/...` for website changes
- `content/...` for articles and editorial work
- `automation/...` for scripts, actions, and workflows
- `security/...` for security and governance changes

## Commit model

Use clear commit prefixes:

- `docs:` documentation
- `site:` website files
- `content:` editorial/content files
- `security:` security/governance
- `chore:` maintenance
- `fix:` bug fix
- `workflow:` GitHub Actions or automation
- `codex:` AI-agent generated changes

Examples:

- `docs: add editorial domain strategy`
- `site: update homepage navigation`
- `security: add repository ruleset guidance`
- `workflow: add repository health check`

## PR model

For now, direct commits are acceptable while the project is still private and founder-controlled.

Before inviting collaborators or making the repo public, move to this model:

1. Create branch.
2. Commit changes.
3. Open pull request.
4. Use PR template checklist.
5. Review for privacy/security/quality.
6. Merge into `main`.

Recommended PR labels:

- `site`
- `docs`
- `content`
- `security`
- `governance`
- `automation`
- `codex`
- `public-readiness`
- `domain`

## Issue model

Use issues as the work intake system.

Recommended issue types:

- Bug report
- Idea proposal
- Codex task
- Security/governance task
- Domain/Cloudflare task
- Content/editorial task
- Website improvement

## GitHub Project model

Recommended project board views:

1. Public Readiness
2. Website / GitHub Pages
3. Domains / Cloudflare
4. Editorial / Blog
5. Security / Governance
6. Automation / Agents
7. Future Apps / Tools
8. Sponsorship / Collaboration

Recommended status fields:

- Inbox
- Ready
- In Progress
- Waiting on Owner
- Waiting on External Platform
- Review
- Done
- Parked

Recommended priority field:

- P0 — launch blocker
- P1 — important before public launch
- P2 — useful soon
- P3 — later

## GitHub Actions model

Use actions carefully. Start with lightweight checks:

- required file check
- domain/CNAME check
- basic HTML existence check
- privacy-risk keyword scan
- future link checker
- future sitemap checker
- future Pages deployment validation

Do not add complicated deployment workflows until GitHub Pages is stable.

## Agent/Codex model

Codex or other AI agents should work from issues.

Agent instructions:

- read README first
- read SECURITY.md before changing files
- read GOVERNANCE.md before public-facing changes
- never add secrets, PHI, client data, or employer data
- use branches and PRs for non-trivial changes
- keep changes focused
- include a summary and safety checklist in PRs

## Security model

Minimum current rules:

- protect `main`
- block force pushes
- restrict branch deletion
- keep secrets out of repo
- use `.gitignore`
- keep security policy active
- review WordPress exports and RCM/RevHealth files before public launch

Future rules after workflows exist:

- require PR before merge
- require status checks before merge
- require conversation resolution
- optionally require signed commits

## Public launch readiness checklist

Before making repository public:

- GitHub Pages works on `maslayehhai.com`
- Cloudflare redirects work
- WordPress is retired or archived
- risky exports/files are removed or reviewed
- security settings are enabled
- branch ruleset is active
- README is complete
- SECURITY, PRIVACY, GOVERNANCE, CONTRIBUTING, CODE_OF_CONDUCT are present
- issue templates and PR template are present
- basic workflow check passes

## Current principle

Do not optimize for complexity. Optimize for trust, control, clarity, and repeatability.
