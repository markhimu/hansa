<script setup lang="ts">
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'

const slides = [
  { image: 'pool-day', label: 'The rooftop pool' },
  { image: 'room-studio-deluxe', label: 'Studio Deluxe' },
  { image: 'bar-lounge', label: 'HANSA Bar' },
  { image: 'pool-night', label: 'The roof after dark' },
]
const DURATION = 7

const root = ref<HTMLElement>()
const title = ref<HTMLElement>()
const current = ref(0)
const ready = useState('introDone', () => false)
let timer: ReturnType<typeof setTimeout> | undefined
let ctx: gsap.Context | undefined

function go(i: number) {
  current.value = (i + slides.length) % slides.length
  clearTimeout(timer)
  timer = setTimeout(() => go(current.value + 1), DURATION * 1000)
}

function intro() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ctx = gsap.context(() => {
    if (reduce) {
      gsap.set('[data-hero-in]', { opacity: 1, y: 0 })
      gsap.set(title.value!, { visibility: 'visible' })
      return
    }
    const split = SplitText.create(title.value!, { type: 'lines', mask: 'lines', linesClass: 'split-line' })
    gsap.timeline({ delay: 0.1 })
      .set(title.value!, { visibility: 'visible' })
      .from(split.lines, { yPercent: 115, duration: 1.5, ease: 'expo.out', stagger: 0.12 })
      .fromTo('[data-hero-in]', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: 0.1 }, '-=1.1')

    // Content drifts up and fades as the guest scrolls into the page.
    gsap.to('[data-hero-content]', {
      yPercent: -18, opacity: 0.2, ease: 'none',
      scrollTrigger: { trigger: root.value, start: 'top top', end: 'bottom top', scrub: true },
    })
  }, root.value)
  go(0)
}

onMounted(() => {
  document.fonts.ready.then(() => {
    if (ready.value) intro()
    else {
      const stop = watch(ready, (v) => {
        if (v) { stop(); intro() }
      })
    }
  })
})
onBeforeUnmount(() => {
  clearTimeout(timer)
  ctx?.revert()
})
</script>

<template>
  <section ref="root" class="relative flex min-h-svh flex-col overflow-hidden bg-ink text-white">
    <!-- slides -->
    <div class="absolute inset-0">
      <div
        v-for="(s, i) in slides"
        :key="s.image"
        class="absolute inset-0 transition-opacity duration-[1600ms] ease-in-out"
        :class="i === current ? 'z-[1] opacity-100' : 'z-0 opacity-0'"
      >
        <Pic :name="s.image" :alt="s.label" :eager="i === 0" class="hero-kenburns" :class="i === current && 'is-active'" />
      </div>
      <div class="absolute inset-0 z-[2] bg-gradient-to-b from-ink/55 via-ink/20 to-ink/80" />
      <div class="absolute inset-0 z-[2] bg-gradient-to-r from-ink/65 via-ink/25 to-transparent" />
    </div>

    <!-- copy -->
    <div data-hero-content class="wrap relative z-10 flex flex-1 flex-col justify-center pb-10 pt-36">
      <p data-hero-in class="eyebrow mb-7 !text-brass-light in-[.js]:opacity-0">Uttara · Dhaka · Bangladesh</p>
      <h1 ref="title" class="in-[.js]:invisible max-w-4xl text-[52px] leading-[1.02] !text-white sm:text-[76px] lg:text-[104px]">
        Rise above<br>the city
      </h1>
      <p data-hero-in class="mt-8 max-w-xl text-[17px] leading-relaxed text-white/80 in-[.js]:opacity-0 lg:text-[19px]">
        Seventy-six rooms and suites, a rooftop infinity pool and a spa on the fourteenth floor —
        ten minutes from Hazrat Shahjalal International Airport.
      </p>
      <div data-hero-in class="mt-10 flex flex-wrap gap-4 in-[.js]:opacity-0">
        <NuxtLink to="/rooms" class="btn btn-line-light"><span>Explore rooms & suites</span></NuxtLink>
      </div>
    </div>

    <!-- slide index -->
    <div data-hero-in class="wrap relative z-10 hidden in-[.js]:opacity-0 lg:block">
      <div class="grid grid-cols-4 gap-6 pb-8">
        <button
          v-for="(s, i) in slides"
          :key="s.image"
          type="button"
          class="group text-left"
          :aria-label="`Show ${s.label}`"
          :aria-current="i === current"
          @click="go(i)"
        >
          <span class="relative block h-px w-full bg-white/25">
            <span
              class="absolute inset-y-0 left-0 bg-brass-light"
              :class="i === current ? 'hero-progress' : 'w-0'"
              :style="{ animationDuration: `${DURATION}s` }"
            />
          </span>
          <span class="mt-3 block text-[12px] uppercase tracking-[0.22em] transition-colors" :class="i === current ? 'text-white' : 'text-white/50 group-hover:text-white/80'">
            0{{ i + 1 }} &nbsp; {{ s.label }}
          </span>
        </button>
      </div>
    </div>

    <!-- booking -->
    <div data-hero-in class="relative z-10 hidden in-[.js]:opacity-0 md:block">
      <div class="wrap pb-6 lg:pb-10">
        <BookingBar />
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-kenburns {
  transform: scale(1.12);
  transition: transform 9s cubic-bezier(0.25, 0.1, 0.25, 1);
}
.hero-kenburns.is-active {
  transform: scale(1);
}
.hero-progress {
  animation-name: hero-progress;
  animation-timing-function: linear;
  animation-fill-mode: forwards;
}
@keyframes hero-progress {
  from { width: 0; }
  to { width: 100%; }
}
@media (prefers-reduced-motion: reduce) {
  .hero-kenburns { transform: none; }
}
</style>
