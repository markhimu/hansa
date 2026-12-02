<script setup lang="ts">
import { gsap } from 'gsap'
import { hotel, nav } from '~/data/site'

const open = useState('menuOpen', () => false)
const panel = ref<HTMLElement>()
const active = ref(nav[0]!.image)
let tl: gsap.core.Timeline | null = null

onMounted(() => {
  const el = panel.value!
  tl = gsap.timeline({ paused: true })
    .set(el, { visibility: 'visible' })
    .fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'expo.inOut' })
    .from(el.querySelectorAll('[data-menu-link]'), { yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.045 }, '-=0.35')
    .from(el.querySelectorAll('[data-menu-fade]'), { opacity: 0, y: 16, duration: 0.8, ease: 'expo.out', stagger: 0.08 }, '-=0.8')
})

watch(open, (v) => {
  document.documentElement.style.overflow = v ? 'hidden' : ''
  if (!tl) return
  if (v) tl.timeScale(1).play()
  else tl.timeScale(1.6).reverse()
})

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') open.value = false
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <div
    id="site-menu"
    ref="panel"
    class="invisible fixed inset-0 z-40 overflow-y-auto bg-ink text-white"
    style="clip-path: inset(0 0 100% 0)"
    :aria-hidden="!open"
  >
    <div class="wrap grid min-h-full grid-cols-1 gap-12 pb-12 pt-32 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:pt-36">
      <nav aria-label="Main">
        <ul class="space-y-1 sm:space-y-2">
          <li v-for="item in nav" :key="item.to" class="overflow-hidden">
            <NuxtLink
              :to="item.to"
              data-menu-link
              class="group inline-flex items-baseline gap-4 py-1 font-display text-[34px] leading-tight text-white/85 transition-colors hover:text-white sm:text-[44px] lg:text-[52px]"
              @mouseenter="active = item.image"
              @focus="active = item.image"
            >
              <span class="block h-px w-0 self-center bg-brass transition-all duration-500 ease-out-soft group-hover:w-10" />
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="flex flex-col gap-10">
        <div data-menu-fade class="relative hidden aspect-[4/3] overflow-hidden lg:block">
          <TransitionGroup name="menu-img">
            <Pic v-for="item in nav.filter((n) => n.image === active)" :key="item.image" :name="item.image" alt="" sizes="40vw" class="absolute inset-0" />
          </TransitionGroup>
        </div>
        <div data-menu-fade class="grid gap-8 text-[15px] text-white/70 sm:grid-cols-2">
          <div>
            <p class="mb-3 text-[11px] uppercase tracking-[0.28em] text-brass-light">Find us</p>
            <p>{{ hotel.address.line1 }}<br>{{ hotel.address.line2 }}</p>
            <a :href="hotel.mapUrl" target="_blank" rel="noopener" class="mt-3 inline-block border-b border-white/30 pb-0.5 text-white hover:border-brass">Get directions</a>
          </div>
          <div>
            <p class="mb-3 text-[11px] uppercase tracking-[0.28em] text-brass-light">Reservations</p>
            <a :href="hotel.phones.reservations.href" class="block text-white hover:text-brass-light">{{ hotel.phones.reservations.label }}</a>
            <a :href="`mailto:${hotel.reservationEmail}`" class="block hover:text-white">{{ hotel.reservationEmail }}</a>
            <div class="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[13px]">
              <a v-for="s in hotel.social.slice(0, 4)" :key="s.name" :href="s.href" target="_blank" rel="noopener" class="hover:text-white">{{ s.name }}</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.menu-img-enter-active,
.menu-img-leave-active {
  transition: opacity 0.7s ease, transform 1.2s cubic-bezier(0.22, 1, 0.36, 1);
}
.menu-img-enter-from {
  opacity: 0;
  transform: scale(1.06);
}
.menu-img-leave-to {
  opacity: 0;
}
</style>
