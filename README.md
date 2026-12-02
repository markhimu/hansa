# HANSA – A Premium Residence

Website for HANSA – A Premium Residence, a 4-star hotel in Uttara, Dhaka.

- `frontend/` — Nuxt 4 + Tailwind CSS 4 + GSAP site. See [frontend/README.md](frontend/README.md).
- `logo-hansa.png` — master logo; the site's logo, favicon and home-screen icon are generated from it.
- Backend (Laravel API) — not started yet.

## Deploy (Cloudflare)

`wrangler.jsonc` at the repo root builds `frontend/` (`npm run generate`) and uploads `frontend/.output/public`
as Workers static assets. In Cloudflare, connect this repo with the default settings: root directory `/`,
deploy command `npx wrangler deploy`. The Worker name in the dashboard must match `"name"` in `wrangler.jsonc`.
