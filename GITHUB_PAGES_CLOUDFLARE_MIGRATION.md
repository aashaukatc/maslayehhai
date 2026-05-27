# GitHub Pages + Cloudflare Migration Guide

This guide replaces the earlier Netlify direction with GitHub Pages plus Cloudflare Free.

## Goal

Use:

- GitHub repository as source of truth
- GitHub Pages for free static hosting
- Cloudflare Free for DNS, CDN, and basic protection
- WordPress only where it remains useful for editorial/CMS workflows

## Current status

- Static HTML pages exist in the repository root.
- Netlify config has been removed.
- GitHub Pages can serve from the `main` branch root.
- Cloudflare can manage DNS after GitHub Pages is configured.

## Step 1 — Enable GitHub Pages

In GitHub:

1. Open the repository.
2. Go to Settings.
3. Go to Pages.
4. Under Build and deployment, choose:
   - Source: Deploy from a branch
   - Branch: main
   - Folder: /root
5. Save.

GitHub will provide a temporary Pages URL.

## Step 2 — Check the Pages site

Open the GitHub Pages URL and test:

- Home
- About
- Start Here
- Blog
- Join Us
- Contact
- Privacy
- Terms
- 404 page

## Step 3 — Decide domain strategy

Recommended options:

### Option A — GitHub Pages as main site

Use `maslayehhai.com` directly with GitHub Pages.

### Option B — WordPress remains main site, GitHub Pages as project hub

Use:

- `maslayehhai.com` for WordPress
- `build.maslayehhai.com` or `open.maslayehhai.com` for GitHub Pages

This is safer during transition.

## Step 4 — Cloudflare DNS

In Cloudflare:

1. Add the domain.
2. Update nameservers at the registrar if not already done.
3. Add DNS records according to the chosen strategy.

For GitHub Pages apex domain, GitHub provides official A records in its documentation. For subdomain use, create a CNAME pointing to the GitHub Pages host.

Avoid wildcard DNS records unless there is a specific reason.

## Step 5 — Custom domain in GitHub

In GitHub Pages settings:

1. Add the custom domain first.
2. Let GitHub verify it.
3. Enable Enforce HTTPS when available.

## Step 6 — Cloudflare SSL/TLS

In Cloudflare:

- Use Full SSL/TLS mode where possible.
- Keep HTTPS enabled.
- Avoid configurations that create redirect loops.

## Step 7 — Pre-public repository checklist

Before making the repo public:

- Confirm no private files are included.
- Confirm no credentials are included.
- Confirm no PHI or client data is included.
- Confirm no employer-owned files are included.
- Confirm WordPress XML exports are either safe or removed.
- Confirm RCM/RevHealth assets are safe or moved to a private repo.
- Enable GitHub security features.
- Protect the main branch.

## Recommended transition path

1. Keep WordPress live as the current public site.
2. Enable GitHub Pages as a project hub.
3. Use a subdomain first, such as `open.maslayehhai.com`.
4. Move public documentation and collaboration there.
5. Later decide if the full website should move from WordPress to GitHub Pages.

## Decision note

For now, the safest structure is:

- WordPress = public editorial website
- GitHub Pages = open project / collaboration / documentation hub
- Cloudflare = DNS and protection layer
- GitHub repo = public source of truth after safety cleanup
