# GitHub Pages + Cloudflare Migration Guide

This guide replaces the earlier WordPress/Netlify direction with GitHub Pages plus Cloudflare Free.

## Final hosting decision

Use:

- GitHub repository as source of truth
- GitHub Pages as the main public website host
- Cloudflare Free for DNS, CDN, redirect rules, and basic protection
- WordPress retired from the public production stack
- Netlify retired

## Canonical domain strategy

Primary/canonical website:

- `maslayehhai.com`

Redirects:

- `open.maslayehhai.com` redirects to `https://maslayehhai.com`
- Other Masla Yeh Hai / MYH domains should redirect to the canonical domain unless they have a specific campaign, product, or app purpose.

## Current repository status

- Static HTML pages exist in the repository root.
- Netlify config has been removed.
- `.nojekyll` exists for static GitHub Pages hosting.
- `CNAME` should contain `maslayehhai.com` only.
- GitHub Pages should serve from the `main` branch root.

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

GitHub will provide a Pages URL first. Then the custom domain can be attached.

## Step 2 — Set GitHub Pages custom domain

In GitHub Pages settings:

1. Under Custom domain, enter:
   - `maslayehhai.com`
2. Save.
3. Wait for DNS check.
4. Enable Enforce HTTPS when available.

## Step 3 — Cloudflare DNS for apex domain

In Cloudflare DNS, configure the apex/root domain using GitHub Pages A records:

- Type: A | Name: @ | Value: 185.199.108.153
- Type: A | Name: @ | Value: 185.199.109.153
- Type: A | Name: @ | Value: 185.199.110.153
- Type: A | Name: @ | Value: 185.199.111.153

Optional IPv6 records can be added later if needed.

## Step 4 — Redirect open subdomain

`open.maslayehhai.com` should redirect to:

- `https://maslayehhai.com`

Recommended Cloudflare setup:

1. Create a DNS record:
   - Type: CNAME
   - Name: open
   - Target: `maslayehhai.com`
   - Proxy status: Proxied
   - TTL: Auto
2. Create a Redirect Rule:
   - If hostname equals `open.maslayehhai.com`
   - Static redirect URL: `https://maslayehhai.com${uri.path}`
   - Status code: 301
   - Preserve query string: enabled, if available

## Step 5 — Retire WordPress safely

Before retiring WordPress completely:

- Export final WordPress content backup.
- Download media library backup if available.
- Confirm pages exist in GitHub Pages.
- Confirm legal pages exist.
- Confirm sitemap and robots.txt exist.
- Remove or cancel paid WordPress features only after GitHub Pages is verified.
- Keep a local/private archive of WordPress XML exports.

## Step 6 — Other domain strategy

Use other MYH domains as strategic gateways, not duplicate websites.

Possible use cases:

- Redirect typo domains to `maslayehhai.com`
- Redirect campaign domains to specific pages
- Use product subdomains later, such as `learn`, `research`, `data`, `labs`, or `app`
- Keep serious domains parked in Cloudflare until needed

Avoid copying the same website across multiple domains. Use one canonical brand domain and redirect the rest.

## Step 7 — Pre-public repository checklist

Before making the repo public:

- Confirm no private files are included.
- Confirm no credentials are included.
- Confirm no PHI or client data is included.
- Confirm no employer-owned files are included.
- Confirm WordPress XML exports are either safe, removed, or kept in a private archive.
- Confirm RCM/RevHealth assets are safe or moved to a private repo.
- Enable GitHub security features.
- Protect the main branch.

## Final target structure

- GitHub Pages = main public site
- Cloudflare = DNS, redirects, HTTPS/security layer
- GitHub repo = source of truth
- WordPress = retired/archived
- Netlify = retired
