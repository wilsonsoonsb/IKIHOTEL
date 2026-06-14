# Iki Hotel

A website for **Iki Hotel** — a boutique retreat shaped by *iki* (粋), the Japanese
spirit of understated, refined calm. Single-page, scroll-based site with a warm
wabi-sabi palette, built with [Astro](https://astro.build) and
[Tailwind CSS](https://tailwindcss.com).

Layout and interaction take inspiration from [zen-browser.app](https://zen-browser.app)
(calm, minimalist, soft gradients, rounded "glassy" cards, gentle scroll-reveal
animations) while keeping Iki Hotel's own concept and color theme.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output → ./dist
npm run preview  # preview the production build
```

## Project structure

```
src/
  layouts/Base.astro        # <head>, fonts, SEO/OG meta, global styles
  styles/global.css         # Tailwind layers + reveal animation + base type
  pages/index.astro         # assembles every section
  components/                # Nav, Hero, About, Rooms, Experiences,
                             # Gallery, Location, Contact, Footer, ScrollReveal
public/
  favicon.svg
  images/                   # placeholder SVG scenes (see below)
```

## Customizing

Everything intended to change is centralized:

- **Colors** — edit the palette in `tailwind.config.mjs` (`sand`, `clay`, `wood`,
  `charcoal`, `stone`, `ink`). The whole site retunes from there.
- **Fonts** — set in `tailwind.config.mjs` (`fontFamily`) and loaded in
  `src/layouts/Base.astro`.
- **Photography** — replace the placeholder SVGs in `public/images/` with real
  photos (keep the same filenames, or update the references in
  `Hero.astro`, `Rooms.astro`, and `Gallery.astro`).
- **Copy / rooms / experiences** — text and card data live at the top of each
  component in `src/components/`.
- **Instagram link** — `https://www.instagram.com/ikihotel/` in `Gallery.astro`
  and `Footer.astro`.
- **Location & contact** — address, map iframe, email and phone in
  `Location.astro` and `Contact.astro`.

### Enquiry form

The form in `src/components/Contact.astro` is currently front-end only (client-side
validation + a friendly confirmation). To receive submissions, point the form's
`action` at an endpoint such as [Formspree](https://formspree.io):

```html
<form action="https://formspree.io/f/your-id" method="POST" ...>
```

and remove the `e.preventDefault()` handler in the component's `<script>` (search
for the `TODO` comment).

> **Note:** Brand colors and photography are tasteful placeholders — Instagram and
> the reference site could not be fetched automatically. Swap in the real assets
> using the pointers above.
