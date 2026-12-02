# Zubuyer Kaolin — Portfolio

A modern redesign of [zubuyerkaolin.com](https://zubuyerkaolin.com) built with **Next.js 16 (App Router)**, **Tailwind CSS v4**, **Motion**, **yet-another-react-lightbox** and **OpenSeadragon**.

## Getting started

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build && pnpm start
```

## Pages

| Route          | What's there                                                        |
| -------------- | ------------------------------------------------------------------- |
| `/`            | Hero, featured-on marquee, bio, selected works, shop, videos, journal |
| `/about`       | Full bio, timeline, dark-sky advocacy, press & media kit           |
| `/astro`       | Filterable astrophotography gallery with lightbox + zoom           |
| `/art`         | Digital art & animation masonry gallery                            |
| `/gears`       | Cameras, lenses, telescopes, mounts, tripods, filters (affiliate links) |
| `/shop`, `/shop/[slug]` | Limited edition prints; "Order" links to the existing WooCommerce product page |
| `/blog`, `/blog/[slug]` | Journal posts, incl. interactive deep-zoom moon mosaics     |
| `/contact`     | Contact form (server action)                                       |

Old WordPress URLs (`/<post-slug>/`, `/product/<slug>/`, `/gallery/`) redirect to the new routes.

## Content

- `content/data.json` — astro/art images, products and blog posts imported from the original site.
- `content/dims.json` — intrinsic image sizes (used for masonry layouts).
- `lib/gears.ts` — gear list. `lib/site.ts` — nav, socials, featured-on, YouTube videos.
- `public/images/**` — all images, downloaded locally.

## Configuration

| Env var               | Purpose                                                                 |
| --------------------- | ----------------------------------------------------------------------- |
| `CONTACT_WEBHOOK_URL` | Endpoint that receives contact form submissions as JSON (Formspree, Web3Forms, Zapier, Slack…). In dev, messages are logged to the console if unset. |

Deep-zoom tiles are still served from the original server via the `/deepzoom/*` rewrite in `next.config.ts`; copy them into `public/deepzoom` if the WordPress site is retired.
