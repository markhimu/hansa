import tailwindcss from '@tailwindcss/vite'

const description =
  'HANSA – A Premium Residence in Uttara, Dhaka. 76 rooms and suites, a rooftop infinity pool, 14th-floor spa, Goldberg Restaurant and HANSA Bar — ten minutes from Hazrat Shahjalal International Airport.'

export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: { include: ['gsap', 'gsap/ScrollTrigger', 'gsap/SplitText'] },
  },
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'HANSA – A Premium Residence, Uttara, Dhaka',
      titleTemplate: '%s | HANSA – A Premium Residence',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'theme-color', content: '#0e1a2f' },
        { name: 'description', content: description },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'HANSA – A Premium Residence' },
        { property: 'og:description', content: description },
        { property: 'og:image', content: '/images/pool-day.webp' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Marcellus&family=Jost:wght@300;400;500;600&display=swap' },
      ],
      script: [
        // Reveal styles only apply when JS runs, so the page is never blank without it.
        { innerHTML: "document.documentElement.classList.add('js')", tagPosition: 'head' },
      ],
    },
  },
  nitro: {
    // Always a plain static site, even when a host's CI (e.g. Cloudflare) would
    // otherwise make Nitro pick a server preset.
    preset: 'static',
    // /rooms -> rooms.html rather than rooms/index.html, so static hosts serve
    // the clean URL directly instead of redirecting to /rooms/.
    prerender: { crawlLinks: true, routes: ['/'], autoSubfolderIndex: false },
  },
})
