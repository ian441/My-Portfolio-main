# Lumen Analytics — Premium BI & AI Automation Agency Site

A modern, conversion-focused international portfolio website for a freelancer/agency specializing in **Power BI dashboards, business intelligence, data analytics, AI automation, Make.com, Stripe integrations, web development and workflow systems**.

Built to build trust instantly, convert visitors into leads, and rank internationally.

## Tech stack

- **Next.js 16** (App Router) + **TypeScript** (strict)
- **Tailwind CSS v4** with an HSL-based design-token system (dark/light)
- **Framer Motion** for scroll reveals and micro-interactions
- **ShadCN-style UI** primitives on **Radix UI**
- **next-themes** for dark/light mode with system detection
- SEO: metadata, Open Graph, JSON-LD structured data, dynamic OG image, `sitemap.xml`, `robots.txt`

## Pages

| Route | Description |
| --- | --- |
| `/` | Home — hero, trust/marquee, services, Power BI explorer, process, case studies, testimonials, FAQ, CTA |
| `/services` | All 12 services with problems solved, outcomes, process, tech + region SEO sections |
| `/showcase` | Interactive Power BI dashboard explorer + dashboard gallery (Sales, Financial, HR, Inventory) |
| `/portfolio` | Case studies with category filtering and detailed write-ups |
| `/about` | Mission, vision, philosophy, expertise, trust |
| `/blog` | SEO blog index with category filtering + reading time |
| `/blog/[slug]` | Individual posts with JSON-LD `BlogPosting`, related posts |
| `/contact` | Lead-capture form, channels (email/WhatsApp), Calendly placeholder, socials |

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

## Scripts

```bash
npm run dev      # start dev server (Turbopack)
npm run build    # production build
npm run start    # serve production build
npm run lint     # eslint
```

## Configuration

All brand, contact and SEO defaults live in [`src/lib/site.ts`](src/lib/site.ts). Update the brand name, email, WhatsApp number, Calendly link, social URLs and `url` (used for canonical/OG tags) there. Site content (services, case studies, testimonials, FAQs, dashboards, blog posts) lives in [`src/lib/data.ts`](src/lib/data.ts).

> The contact form currently uses a placeholder submit handler — wire it to your form backend / CRM / email service in [`src/components/contact/contact-form.tsx`](src/components/contact/contact-form.tsx).

## Deployment

Optimized for **Vercel**. Push the repo, import into Vercel, and set the production domain. Update `siteConfig.url` so canonical URLs, the sitemap and OG tags resolve correctly.
