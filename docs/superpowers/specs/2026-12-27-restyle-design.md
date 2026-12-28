# WECON USA — full visual restyle

Date: 2026-12-27

## Intent & why

wecon-usa.com currently renders with near-default browser styling (Arial, blue
underlined links, hairline borders, no hierarchy). The site sells industrial
PLC/HMI hardware to US buyers; it should look like a trustworthy supplier, not
a placeholder. Goal: a modern, credible B2B look without changing what the site
says or how it is built.

## Goals

- Modern typography, spacing, and color system
- Product cards that sell: consistent image area, emphasized price, stock chip,
  hover state
- A hero that reads as "in-stock US warehouse": bigger headline, gradient
  overlay over the existing photo, badge chips
- Sticky header with readable nav and hover states
- Fully responsive (phone width included)

## Non-goals

- No content/structure changes: same sections, same order, same copy
- No new pages, no cart/checkout, no framework migration — stays plain Jekyll +
  one stylesheet
- No JavaScript beyond what exists (none today)

## Anti-goals

- It would be a failure if the site became slow (heavy webfonts, big JS) or if
  any product data / SEO text was lost.

## Approaches considered

1. **Light touch-up** — fix link colors and spacing only. Rejected: leaves the
   site plain; user picked a bigger jump.
2. **Restyle + layout changes** — also fill Featured, reorder sections, add
   trust strip. Rejected for now: involves content decisions; user chose to
   keep structure as-is.
3. **Full visual restyle (chosen)** — rewrite `css/site.css` and the small
   inline header styles in `index.html`; keep all markup structure and content.

## Design decisions

- **Typography**: Inter (Google Fonts) with `system-ui` fallback. Self-hosted
  fallback means the site still renders fine if the font fails to load.
- **Palette**: anchored on the existing brand navy `#0d3b66`, plus an orange
  accent for price/CTA, light gray section backgrounds, white cards. Colors
  defined as CSS custom properties.
- **Cards**: white card, fixed-height image area with `object-fit: contain`,
  bold price with orange accent, green "In stock" chip (gray when 0),
  subtle shadow + lift on hover.
- **Header**: sticky, dark navy, blur on scroll is out (no JS) — plain sticky.
- **Featured section**: currently renders an empty heading because no product
  has `featured: true`. Fix: wrap the section in a Liquid `if` so it disappears
  when nothing is featured (markup change only, no content change).
- **Cleanup**: remove a stray Russian comment in `site.css`.

## Constraints

- Plain CSS, no build step; must work on GitHub Pages (Jekyll) unchanged
- Must keep existing class names where possible so `_layouts/product.html` and
  `_includes/product-card.html` keep working (they may get small class additions)

## Verification plan

- Build locally (`jekyll serve` or equivalent), screenshot desktop + phone
  widths with the Playwright browser, compare before/after, iterate with the
  user before any push.

## What's left to the builder

- Exact spacing scale, shadow values, breakpoints — builder's judgment within
  the system above
