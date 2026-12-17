# ARC landing — migration to Next.js + before/after sliders

Source page (the reference, behaviour and look must match it):
`/Users/zeyad/.t3/scratch/2026-12-16-now-i-need-to-create-83329e1f/arc/index.html`
Brief with the allowed facts: same folder, `BRIEF.md`. Do not add facts, numbers, prices or testimonials.

Target: this repo (`/Users/zeyad/work/arc`), Next.js 16.5 App Router, React 19.3, Tailwind 4, pnpm.
Before writing code, read the bundled docs in `node_modules/next/dist/docs/` for `app/api-reference/components/image.md`, `font.md`, and the metadata guide. `next.config.ts` has `cacheComponents: true`: keep it, and keep the page static (no request APIs).

## 1. Principle: port, do not redesign

- Copy the page's whole `<style>` block (source lines 18–520) into `app/globals.css` below `@import "tailwindcss";`, replacing the scaffold styles. Keep every class name, so markup ports 1:1. No Tailwind rewrite.
- Port markup section by section to JSX (`class` → `className`, `for` → `htmlFor`, inline `style` → objects, self-closing tags, SVG attrs camelCased). Arabic copy stays byte-identical.
- Server components by default. `"use client"` only for the interactive pieces listed in §3.
- No new dependencies.

## 2. Files

```
app/layout.tsx         lang="ar" dir="rtl"; fonts; metadata (title, description, theme-color via viewport export, og:*, icon)
app/page.tsx           composes the sections in source order
app/globals.css        ported CSS + new before/after CSS
components/            one file per section, see §3
lib/content.ts         all data arrays: gallery (7 works incl. tag, title, alt, desc, w, h, optional before), services, steps, values, areas, faq, contact constants (phone 201055667266, wa.me base, instagram, facebook, address)
public/images/         arc-logo.png, arc-mark.png, work-1..7.jpg (copied from source assets/), before/before-1..4.jpg (already supplied)
```

Fonts: `next/font/google` — `IBM_Plex_Sans_Arabic` (400/500/700, subsets arabic+latin) and `Marcellus` (400), exposed as CSS variables; point the ported CSS font-family rules at those variables. Remove the Google Fonts `<link>`s and Geist.

Images: `next/image` everywhere with real `width`/`height` from `lib/content.ts`; `priority` only on the hero images; `sizes` set per layout. Background images set in CSS (`.ar-feat`, `.hero-bg`) switch to `/images/...` paths.

## 3. Components

| File | Kind | Notes |
|---|---|---|
| `Header.tsx` | client | sticky header, desktop nav, mobile menu: toggle, closes on link click, Esc, outside click; `aria-expanded` |
| `Hero.tsx` | server | text column + `.hero-visual` collage |
| `Showcase3D.tsx` | client | port `initTour` 1:1 (rAF rotation, autoplay paused on hover/focus/reduced-motion/open lightbox, drag with coast, arrows, keyboard, aria-live). Clicking the front card opens the lightbox. Clean up listeners and rAF on unmount |
| `Works.tsx` | client | `.wk-feat` + `.wk-grid`; image buttons open the lightbox; "اطلب تصميم مشابه" WhatsApp links unchanged |
| `Lightbox.tsx` + `LightboxProvider` | client | the `<dialog>`; context `open(index)`, `isOpen` (Showcase reads it to pause). Counter caption, prev/next, Esc, backdrop click, arrow keys, focus restored to the opener on close |
| `BeforeAfter.tsx` | client | new, see §4 |
| `Services.tsx`, `Process.tsx`, `Why.tsx`, `Regions.tsx`, `Faq.tsx` (native `<details>`), `Footer.tsx` | server | straight ports |
| `Booking.tsx` | client | form with the same validation (required fields, trimmed name, phone normalise + Egyptian mobile check, sqm > 0), `aria-invalid`, focus first invalid, builds the same Arabic WhatsApp message and opens `wa.me/201055667266?text=` |
| `Reveal.tsx` | client | renders nothing; on mount runs the IntersectionObserver over `.reveal` (adds `.visible`), falls back to all visible |
| `WhatsAppFab.tsx` | server | floating gold button |

## 4. Before/after slider (new)

Look: like the reference screenshot — one image, a vertical divider line, a round light handle with ‹ › chevrons at the middle, pill labels in the top corners on a dark translucent background: «قبل · BEFORE» on the before side, «بعد · AFTER» on the after side. Rounded corners as the existing cards.

Mechanics (no library):
- Container `dir="ltr"` so the drag direction is the same for everyone. Before image on the left, after (ARC render) on the right.
- Both images `fill` + `object-fit: cover` in one box with a fixed aspect ratio.
- After image is clipped with `clip-path: inset(0 0 0 var(--pos))`; divider and handle at `left: var(--pos)`. Default 50%.
- Control is a native `<input type="range" min=0 max=100>` stretched over the whole box, transparent, `aria-label="قارن قبل وبعد"`, so mouse, touch and keyboard work for free. `touch-action: pan-y` so vertical page scroll still works on phones.
- Respect `prefers-reduced-motion` (no transition on the line).

Where it appears:
- `.wk-feat` (featured work-1): the media becomes a large slider with before-1 (landscape). The "شوف التصميم" button still opens the lightbox.
- Grid cards whose work has a `before` (work-2 ↔ before-2, work-3 ↔ before-3, work-7 ↔ before-4): the card media is a slider; the lightbox opens from the existing zoom icon, which becomes its own button (the range input owns drags on the image). Cards without `before` keep the plain image button.
- A short note under the works header: «صور "قبل" توضيحية لحين إضافة صور الموقع الفعلية». The before photos are stock, not ARC sites; this keeps the page honest. Mark the data field `beforeIsSample: true` so it is easy to drop once real photos arrive.
- Credits for the stock photos are in `public/images/before/CREDITS.md`; add a small credits line in the footer bottom row linking to Unsplash.

## 5. Done when

- `pnpm lint` and `pnpm build` pass with no warnings from our code.
- `pnpm dev`, then at 1440px and 390px: no horizontal overflow; every section matches the source page; header menu, 3D ring (arrows, drag, card click → lightbox), lightbox (next/prev/close/Esc, counter, focus return), form (empty submit shows errors; valid submit builds the right wa.me URL), FAQ, reveal animations all work; sliders drag with mouse, touch and arrow keys and the page still scrolls vertically over them on mobile.
- No console errors or hydration warnings.
- Do not commit; leave changes in the working tree.
