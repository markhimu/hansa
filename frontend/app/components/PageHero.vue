<script setup lang="ts">
import { gsap } from 'gsap'

const props = withDefaults(defineProps<{
  image: string
  eyebrow?: string
  title: string
  intro?: string
  crumbs?: { label: string; to?: string }[]
  tall?: boolean
}>(), { tall: false })

const root = ref<HTMLElement>()
const img = ref<HTMLElement>()
let ctx: gsap.Context | undefined

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  ctx = gsap.context(() => {
    gsap.fromTo(img.value!, { scale: 1.18 }, { scale: 1.04, duration: 2.4, ease: 'expo.out' })
    gsap.to(img.value!, {
      yPercent: 14, ease: 'none',
      scrollTrigger: { trigger: root.value, start: 'top top', end: 'bottom top', scrub: true },
    })
    gsap.from('[data-hero-fade]', { opacity: 0, y: 20, duration: 1.2, ease: 'expo.out', stagger: 0.1, delay: 0.35 })
  }, root.value)
})
onBeforeUnmount(() => ctx?.revert())

const crumbList = computed(() => [{ label: 'Home', to: '/' }, ...(props.crumbs ?? [])])
</script>

<template>
  <section ref="root" class="relative flex items-end overflow-hidden bg-ink" :class="tall ? 'min-h-[92svh]' : 'min-h-[72svh] lg:min-h-[78svh]'">
    <div ref="img" class="absolute inset-0 will-change-transform">
      <Pic :name="image" :alt="title" eager />
    </div>
    <div class="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-ink/40" />

    <div class="wrap relative pb-16 pt-40 text-white lg:pb-24">
      <nav aria-label="Breadcrumb" data-hero-fade class="mb-8 text-[12px] uppercase tracking-[0.22em] text-white/60">
        <template v-for="(c, i) in crumbList" :key="c.label">
          <NuxtLink v-if="c.to" :to="c.to" class="hover:text-white">{{ c.label }}</NuxtLink>
          <span v-else class="text-white/85">{{ c.label }}</span>
          <span v-if="i < crumbList.length - 1" class="mx-3 text-brass-light">/</span>
        </template>
      </nav>
      <p v-if="eyebrow" data-hero-fade class="eyebrow mb-5 !text-brass-light">{{ eyebrow }}</p>
      <h1 v-split="'now'" class="max-w-4xl text-[44px] !text-white sm:text-[60px] lg:text-[80px]">{{ title }}</h1>
      <p v-if="intro" data-hero-fade class="mt-7 max-w-2xl text-[17px] leading-relaxed text-white/80 lg:text-[19px]">{{ intro }}</p>
      <slot />
    </div>
  </section>
</template>
