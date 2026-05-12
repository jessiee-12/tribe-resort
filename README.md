# TRIBE RESORT — Landing Page

> *Where culture, luxury, and nature meet — experience belonging, not just a stay.*

A production-ready, single-page landing built for **Tribe Resort**, a luxury, culturally immersive resort that blends modern hospitality with African heritage, nature, and community-driven experiences. The page is engineered as a bespoke editorial artefact — not a template — with a primary conversion goal of **Book Your Stay**.

---

## 1. Stack

| Layer        | Choice                                                |
| ------------ | ----------------------------------------------------- |
| Framework    | **Next.js 14** (App Router, `app/` directory)         |
| Language     | **TypeScript** (strict mode)                          |
| Styling      | **CSS Modules** + a global `app/globals.css`          |
| Components   | React functional components, server-first by default  |
| Images       | `next/image` with `picsum.photos` placeholders        |
| Fonts        | `next/font/google` — **Playfair Display** + **Inter** |
| Icons        | Inline SVGs (no icon library)                         |
| Build target | **Static export** (`output: 'export'`)                |
| Extras       | Anchor-based navigation, smooth scrolling, no router  |

No additional UI libraries. No CSS-in-JS. No animation frameworks. Pure CSS Modules and a small handful of `IntersectionObserver` and `requestAnimationFrame` hooks for motion.

---

## 2. Design Direction

A luxury editorial aesthetic, nature-rich, with cultural texture. Reference points: Aman Resorts, Six Senses, Habitas, plus the editorial restraint of Linear, Vercel, and Arc Browser.

### Color palette

| Token        | Hex       | Use                                |
| ------------ | --------- | ---------------------------------- |
| Deep charcoal| `#0F0F0F` | Primary ink, dark sections         |
| Warm sand    | `#EDE5DA` | Page background, light sections    |
| Bone         | `#F7F1E7` | Alt background, cards              |
| Earthy brown | `#6B4F3A` | Italic accents, hover states       |
| Soft gold    | `#C8A96A` | Highlights, CTAs, ornament         |

Hard rule: **no purple** — anywhere, in any form.

### Typography

- **Playfair Display** — serif, used in display, headings, italic accents
- **Inter** — sans-serif, used for body, eyebrows, UI

### Motion

- Scroll reveals via `IntersectionObserver` + CSS transitions
- Subtle parallax on Hero and Showcase via `requestAnimationFrame`
- Marquee on the Trusted-By bar
- Counter animations on Stats
- Cinematic, restrained, never flashy
- All motion respects `prefers-reduced-motion`

---

## 3. Page Structure

A single `/` route with anchor-based in-page navigation.

```
#hero            Hero — cinematic asymmetrical layout, parallax bg, editorial card
#trusted-by      Featured-in publication marquee
#features        Four pillars: villas, culture, architecture, concierge (alternating)
#how-it-works    Three-step flow, image-led
#showcase        Asymmetrical editorial gallery + pull-quote panel (parallax)
#testimonials    Carousel — auto-advance, pause-on-hover
#stats           Animated counters, four columns
#pricing         Three stay packages — Signature / Premium / Private
#faq             Accordion, 8 questions
#cta             Final CTA — full-bleed cinematic
                  Footer — brand, links, socials, newsletter
```

---

## 4. Interactivity

- **Booking modal** triggered from any "Book", "Reserve", or "Join Waitlist" CTA. Front-end-only form, with success state.
- **Testimonials carousel** with auto-advance (7s), pause-on-hover/focus, pagination dots, prev/next, accessible counter.
- **FAQ accordion** with proper `aria-expanded` and `aria-controls`.
- **Active nav highlighting** via `IntersectionObserver`.
- **Mobile drawer** with focus management and body scroll lock.
- **Floating WhatsApp** button with a "Chat with Concierge" affordance and avg-reply microcopy.
- **Scroll-to-top** floating button (appears past 800px).
- **Limited Availability** indicator in navbar and final CTA.
- **Newsletter form** in footer.

---

## 5. Accessibility

- Semantic HTML throughout (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`).
- All sections labelled via `aria-labelledby`.
- Skip-to-content link.
- Visible focus rings (`:focus-visible`) using a non-purple gold outline.
- Form fields with proper labels and autocomplete.
- Carousel exposes `role="region"`, `aria-roledescription="carousel"`, `aria-live="polite"`.
- Accordion buttons use `aria-expanded` and `aria-controls`.
- `prefers-reduced-motion` honoured for all motion features.
- Color contrast meets WCAG AA across all combinations.
- All decorative SVGs marked `aria-hidden="true"`; functional ones have accessible labels.

---

## 6. Performance & SEO

- Next.js Metadata API (title template, OpenGraph, Twitter card, robots).
- Image optimization through `next/image`.
- Self-hosted Google Fonts via `next/font` — zero layout shift.
- Static export — no server runtime needed.
- Minimal client JS — only the components that need browser APIs are `'use client'`.
- Pre-fetched images via `priority` on the hero.

---

## 7. Project Structure

```
tribe-resort/
├── app/
│   ├── components/
│   │   ├── BookingModal/
│   │   ├── BookingProvider.tsx
│   │   ├── Faq/
│   │   ├── Features/
│   │   ├── FinalCta/
│   │   ├── FloatingButtons/
│   │   ├── Footer/
│   │   ├── Hero/
│   │   ├── HowItWorks/
│   │   ├── Icons.tsx
│   │   ├── Navbar/
│   │   ├── Pricing/
│   │   ├── RevealOnScroll.tsx
│   │   ├── Showcase/
│   │   ├── Stats/
│   │   ├── Testimonials/
│   │   └── TrustedBy/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/
├── next.config.js
├── package.json
├── tsconfig.json
└── README.md
```

Each component lives in its own folder with a `Component.tsx` and a co-located `Component.module.css`. Shared utilities (`Icons.tsx`, `BookingProvider.tsx`, `RevealOnScroll.tsx`) sit at the components root.

---

## 8. Getting Started

### Prerequisites

- **Node.js 18.18+** (Node 20 LTS recommended)
- **npm**, **pnpm**, or **yarn**

### Install

```bash
npm install
```

### Develop

```bash
npm run dev
```

The site runs at <http://localhost:3000>.

### Production build (static export)

```bash
npm run build
```

The static site is emitted to `out/`. You can deploy that folder to any static host — Vercel, Netlify, Cloudflare Pages, S3, GitHub Pages — without a Node runtime.

### Type-check & lint

```bash
npx tsc --noEmit
npm run lint
```

---

## 9. Customisation Notes

- **Color tokens** live in `app/globals.css` under `:root`. Change them once and the entire site re-skins.
- **Replace placeholder imagery** by swapping the `picsum.photos` URLs with real assets in `public/`. Reference them with `next/image` for optimisation.
- **Copy** is centralised at the top of each section file as a `const` array, making editorial updates a single-file change.
- **WhatsApp number** lives in `app/components/FloatingButtons/FloatingButtons.tsx`.
- **Metadata** (title, description, OG, etc.) is in `app/layout.tsx`.

---

## 10. Conversion Architecture

Every section funnels toward the primary conversion: **Book Your Stay.**

- Hero — primary CTA above the fold, secondary "Explore Experiences"
- Navbar — persistent "Book Now"
- Features — every pillar links to packages
- Pricing — three CTAs preset the modal with the chosen tier
- Final CTA — primary "Reserve" + secondary "Join Waitlist"
- WhatsApp floating button — low-friction concierge channel
- Limited Availability indicator — soft urgency, twice on the page

The modal accepts a `preset` and pre-selects the chosen package, eliminating a step in the funnel.

---

## 11. Browser Support

Modern evergreen browsers: latest Chrome, Edge, Safari, Firefox. iOS Safari 15+. Mobile-first responsive at every breakpoint.

---

## 12. Licence

This page was crafted as a bespoke commission for Tribe Resort. All copy is illustrative; replace before production. Imagery is sourced from public placeholder services — license real photography before launch.

---

*Designed and built with intention.*
