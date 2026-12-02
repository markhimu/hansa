import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import type { Directive } from 'vue'

type Cleanup = { kill: () => void }
const store = new WeakMap<HTMLElement, Cleanup[]>()
const remember = (el: HTMLElement, c: Cleanup) => store.set(el, [...(store.get(el) ?? []), c])
const forget = (el: HTMLElement) => {
  store.get(el)?.forEach((c) => c.kill())
  store.delete(el)
}

const reducedMotion = () => import.meta.client && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * v-reveal                      fade + rise when scrolled into view
 * v-reveal="{ delay: .2 }"      with a delay
 * v-reveal="'clip'"             image curtain (set data-reveal="clip" in markup too)
 * Children marked [data-stagger] are revealed one after another instead of the host.
 */
const reveal: Directive<HTMLElement, { delay?: number } | string | undefined> = {
  getSSRProps(binding) {
    return { 'data-reveal': typeof binding.value === 'string' ? binding.value : '' }
  },
  mounted(el, binding) {
    const kind = typeof binding.value === 'string' ? binding.value : ''
    const delay = typeof binding.value === 'object' ? binding.value?.delay ?? 0 : 0
    el.dataset.reveal = kind
    if (reducedMotion()) {
      gsap.set(el, { opacity: 1, y: 0, clipPath: 'none' })
      return
    }
    const kids = el.querySelectorAll<HTMLElement>('[data-stagger]')
    if (kids.length) {
      gsap.set(el, { opacity: 1, y: 0 })
      gsap.set(kids, { opacity: 0, y: 28 })
      const t = gsap.to(kids, {
        opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.09, delay,
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      })
      remember(el, { kill: () => { t.scrollTrigger?.kill(); t.kill() } })
      return
    }
    const to = kind === 'clip'
      ? { clipPath: 'inset(0% 0 0 0)', duration: 1.5, ease: 'expo.inOut' }
      : { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out' }
    const t = gsap.to(el, { ...to, delay, scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
    remember(el, { kill: () => { t.scrollTrigger?.kill(); t.kill() } })
  },
  unmounted: forget,
}

/** v-parallax="14" — moves an image inside its overflow-hidden frame as the frame scrolls by. */
const parallax: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    if (reducedMotion()) return
    const amount = binding.value ?? 12
    const frame = el.parentElement ?? el
    gsap.set(el, { scale: 1 + amount / 50 })
    const t = gsap.fromTo(el, { yPercent: -amount / 2 }, {
      yPercent: amount / 2, ease: 'none',
      scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
    })
    remember(el, { kill: () => { t.scrollTrigger?.kill(); t.kill() } })
  },
  unmounted: forget,
}

/** v-split — headings rise line by line from behind a mask. v-split="'now'" plays immediately. */
const split: Directive<HTMLElement, string | undefined> = {
  getSSRProps() {
    return { 'data-split': '' }
  },
  mounted(el, binding) {
    if (reducedMotion()) {
      el.style.visibility = 'visible'
      return
    }
    const immediate = binding.value === 'now'
    const delay = immediate ? 0.15 : 0
    document.fonts.ready.then(() => {
      if (!el.isConnected) return
      const s = SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'split-line',
        autoSplit: true,
        onSplit(self) {
          el.style.visibility = 'visible'
          return gsap.from(self.lines, {
            yPercent: 110, duration: 1.25, ease: 'expo.out', stagger: 0.1, delay,
            scrollTrigger: immediate ? undefined : { trigger: el, start: 'top 88%', once: true },
          })
        },
      })
      remember(el, { kill: () => s.revert() })
    })
  },
  unmounted: forget,
}

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', reveal)
  nuxtApp.vueApp.directive('parallax', parallax)
  nuxtApp.vueApp.directive('split', split)

  if (import.meta.client) {
    gsap.registerPlugin(ScrollTrigger, SplitText)
    gsap.config({ nullTargetWarn: false })
    // New page content changes the document height — re-measure every trigger.
    nuxtApp.hook('page:transition:finish', () => { requestAnimationFrame(() => ScrollTrigger.refresh()) })
    nuxtApp.hook('page:finish', () => { setTimeout(() => ScrollTrigger.refresh(), 60) })
  }
})
