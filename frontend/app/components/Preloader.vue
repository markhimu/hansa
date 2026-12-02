<script setup lang="ts">
import { gsap } from 'gsap'

// Shown once per browser session, on the first page a guest lands on.
const show = ref(true)
const root = ref<HTMLElement>()
const ready = useState('introDone', () => false)

onMounted(() => {
  const seen = sessionStorage.getItem('hansa-intro')
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (seen || reduce) {
    show.value = false
    ready.value = true
    return
  }
  sessionStorage.setItem('hansa-intro', '1')
  const el = root.value!
  gsap.timeline({ onComplete: () => { show.value = false } })
    .from(el.querySelector('[data-mark]'), { scale: 0.7, opacity: 0, duration: 0.9, ease: 'expo.out' })
    .from(el.querySelectorAll('[data-letter]'), { yPercent: 100, duration: 0.8, ease: 'expo.out', stagger: 0.05 }, '-=0.55')
    .to(el.querySelector('[data-bar]'), { scaleX: 1, duration: 0.8, ease: 'power2.inOut' }, '-=0.5')
    .add(() => { ready.value = true }, '+=0.05')
    .to(el, { yPercent: -100, duration: 1, ease: 'expo.inOut' })
})
</script>

<template>
  <div v-if="show" ref="root" class="fixed inset-0 z-[100] grid place-items-center bg-ink">
    <div class="flex flex-col items-center">
      <img data-mark src="/images/logo-mark.png" alt="" width="72" height="72" class="size-[72px]">
      <p class="mt-6 flex overflow-hidden font-display text-[34px] tracking-[0.4em] text-white" aria-label="HANSA">
        <span v-for="(l, i) in 'HANSA'" :key="i" data-letter class="inline-block">{{ l }}</span>
      </p>
      <span data-bar class="mt-6 block h-px w-40 origin-left scale-x-0 bg-brass" />
    </div>
  </div>
</template>
