# HANSA – A Premium Residence · website front end

Nuxt 4 + Tailwind CSS 4 + GSAP. This is a full redesign; it shares no code or layout with the current hansa.com.bd.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run generate     # static site in .output/public, ready for any static host
npx nuxt typecheck
```

## Where things live

| What | Where |
| --- | --- |
| All hotel content (rooms, rates, venues, spa menu, offers, phones) | `app/data/site.ts` |
| Design tokens (colours, fonts, buttons, form fields) | `app/assets/css/main.css` |
| Scroll animations (`v-reveal`, `v-parallax`, `v-split`) | `app/plugins/motion.ts` |
| Home page sections | `app/components/home/*` and `app/pages/index.vue` |
| Pages | `app/pages/*` — rooms, rooms/[slug], dining, dining/[slug], wellness, meetings-events, offers, gallery, about, contact, book |

## Photos

The source photos are in `../HANSA Content for Website`. To add or swap a photo, edit the map at the top of
`scripts/optimize-images.mjs` and run:

```bash
npm run images -- "../HANSA Content for Website"
```

This writes `public/images/<name>.webp` (1800px) and `<name>-sm.webp` (760px), updates `app/data/images.json`,
and rebuilds the logo mark, favicon and home-screen icon from `../logo-hansa.png`. Use a photo in a page with `<Pic name="..." alt="..." />`.

## Forms

There is no backend yet. The booking, events, contact and newsletter forms open the guest's email app with the
details filled in, addressed to the hotel (`reservation@hansa.com.bd` / `info@hansa.com.bd`). When the Laravel
API is ready, replace the `mailto(...)` calls in those pages with API requests.

## To confirm with the hotel

Search `CONFIRM` in `app/data/site.ts`. Open points:

- Check-in / check-out times (currently 2:00 pm / 12:00 noon).
- Room occupancy. hansa.com.bd lists "max guests 1" for most rooms; the site shows 2 (Royal Suite 4).
- Business Class vs Premium Twin. hansa.com.bd calls Business Class the twin room, but the photo files show
  Business Class with a king bed and Premium Twin with two beds. The site follows the photo files.
- Room count: the content document says 76 rooms incl. 12 suites; the old home page says 75.
- The "up to 45% off rack rate" book-direct offer, and whether it is still running.
- HANSA Bar opening hours.
- Drive times other than airport (10 min) and ICCB (15 min) are estimates.
- The weekend breakfast price (the poster gives no price).
