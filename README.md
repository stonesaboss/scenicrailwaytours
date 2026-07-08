# Scenic Railway Tours

Static travel-affiliate site for **scenicrailwaytours.com**, built with [Astro](https://astro.build).

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at `http://localhost:4321` |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build locally |

## One-file configuration

Almost everything you'll ever need to change lives in **`src/config.ts`**:

- **`GA4_ID`** — paste your GA4 Measurement ID (`G-XXXXXXXXXX`). Analytics stays off until this is set.
- **`MAILERLITE.accountId`** — from your MailerLite embed code (`ml('account', '123456')` → `123456`).
- **`MAILERLITE.forms`** — one form ID per slot: `homepage` (above the fold), `article` (mid-article), `footer`.
  Until these are filled in, styled placeholder forms render so the design stays complete.
- **`SITE`** — name, description, contact email.
- **`CATEGORIES`** — the three hubs (North America, Europe, Luxury Trains).

## Writing articles

Add a `.mdx` file to `src/content/articles/`. Frontmatter:

```yaml
---
title: 'Article title (used as the meta/OG title)'
description: 'Meta description, also the card excerpt.'
category: 'north-america'   # north-america | europe | luxury-trains
heroImage: '/images/my-image.jpg'
heroAlt: 'Describe the image'
date: 2026-07-08
updatedDate: 2026-07-08     # optional — shows "Updated …" instead of "Published …"
draft: false                # true hides the article everywhere
---
```

The URL becomes `/{category}/{filename}/`. Every article automatically gets: the FTC
disclosure line at the top, a table of contents (from your `##`/`###` headings),
author/date line, schema.org Article + BreadcrumbList markup, and OpenGraph tags.

### Drop-in components

```mdx
import CheckPrices from '../../components/CheckPrices.astro';
import EmailCapture from '../../components/EmailCapture.astro';

<CheckPrices href="https://your-affiliate-link" product="Rocky Mountaineer" />

<EmailCapture variant="inline" formKey="article" heading="Optional custom heading" />
```

Place them anywhere in the article body, as many times as you like.

## Deploying to Cloudflare Pages

1. Push this repo to GitHub (see below).
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repo and use these build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Deploy. You'll get a `*.pages.dev` URL immediately.

### Connecting scenicrailwaytours.com

1. In your Pages project: **Custom domains → Set up a custom domain** → enter `scenicrailwaytours.com`.
2. If the domain's nameservers are already on Cloudflare, the DNS record is created for you — done.
3. If the domain is registered elsewhere (GoDaddy, Namecheap…), either:
   - **Recommended:** add the domain to Cloudflare (free plan), then change the
     nameservers at your registrar to the two Cloudflare gives you; or
   - Add a `CNAME` record at your registrar pointing `scenicrailwaytours.com` → `<project>.pages.dev`
     (apex CNAME only works if your DNS host supports CNAME flattening — Cloudflare does).
4. Repeat "Set up a custom domain" for `www.scenicrailwaytours.com`, then add a
   redirect rule (Rules → Redirect Rules) from `www` to the apex if you want a single canonical host.

SSL certificates are issued automatically; allow a few minutes after DNS propagates.
