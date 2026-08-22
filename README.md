# Media Diem — Portfolio Clone

A pixel-accuracy-focused recreation of the reference "Media Diem" agency site
(React + Vite + Tailwind CSS frontend, Node/Express backend), built from a
frame-by-frame analysis of the reference video.

## Structure

```
mediadiem/
├── frontend/          React + Vite + Tailwind app
│   └── src/
│       ├── components/  Preloader, Header, Hero, About, Interstitial,
│       │                Services, Work, FeaturedProjects, Testimonials,
│       │                Contact, Reveal, SectionHeader, icons
│       ├── data.js      Copy + placeholder image URLs (picsum.photos)
│       ├── App.jsx
│       └── index.css
└── backend/           Express API (contact form endpoint)
    └── index.js
```

## Getting started

From the project root:

```bash
npm run install:all   # installs root, frontend, and backend deps
npm run dev            # starts the Vite dev server on http://localhost:5173
```

In a second terminal, start the API (used by the footer email-capture form):

```bash
npm run dev:backend    # starts Express on http://localhost:4000
```

The Vite dev server proxies `/api/*` requests to `http://localhost:4000`
(see `frontend/vite.config.js`), so the contact form works out of the box in
development. For production, point the frontend at your deployed API URL.

## What's implemented

- **Preloader** — shuffling photo-stack animation with a live 0→100%
  counter and progress bar, slides away to reveal the hero (matches the
  reference's intro sequence).
- **Header** — fixed nav with hamburger-triggered dropdown (Home / Work /
  About), centered logo, location tag, and CTA pill.
- **Hero** — word-by-word headline reveal with an inline image chip
  mid-sentence, a clipped editorial portrait panel, and a scroll cue.
- **About** — two-column copy, thumbnail strip, and an image + heading +
  CTA spread ("Every Shot Tells a Story").
- **Interstitial** — full-bleed image band with an overlaid three-part
  heading and CTA pill.
- **Services** — asymmetric bento grid (5 service cards with icon, arrow
  link, and tag pills), sidebar CTA copy.
- **Work** — scroll-linked "MASTERPIECE" headline wipe (ghost text filling
  in as you scroll), thumbnail grid, and supporting copy.
- **Featured Projects** — two alternating image/copy spreads.
- **Testimonials** — rating card (4.8, stars, review count) plus a
  prev/next-driven quote carousel.
- **Contact/Footer** — large CTA heading, working email-capture form (POSTs
  to `/api/contact`), social icons, footer nav, contact details, and a
  giant "MEDIA DIEM" watermark.

All animations use Framer Motion, tuned to the easing/timing feel observed
in the reference (custom `cubic-bezier(0.16, 1, 0.3, 1)` "reveal" curve for
most enter transitions).

## Swapping in real content

- Replace the `picsum.photos` URLs in `frontend/src/data.js` with real
  image assets (aspect ratios are already matched to the reference).
- Edit copy directly in the section components or lift more of it into
  `data.js` if you want a single source of truth.
- The Express backend currently stores contact submissions in memory —
  swap in a database or email service for production use.

## Responsive behavior

Layouts collapse from the multi-column desktop grid down through
laptop/tablet breakpoints (Tailwind's `md:` prefix, ~768px) to a stacked
single-column mobile layout, with type sizes fluid via `clamp()`.
