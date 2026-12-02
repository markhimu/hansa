<script setup lang="ts">
import { gsap } from 'gsap'

const root = ref<HTMLElement>()
let ctx: gsap.Context | undefined

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  ctx = gsap.context(() => {
    // The photo opens from a framed window to the full width of the screen.
    gsap.fromTo('[data-frame]',
      { clipPath: 'inset(14% 12% 14% 12%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: root.value, start: 'top 85%', end: 'top 5%', scrub: true } })
    gsap.fromTo('[data-frame] img', { scale: 1.3 }, {
      scale: 1, ease: 'none', scrollTrigger: { trigger: root.value, start: 'top bottom', end: 'bottom top', scrub: true },
    })
  }, root.value)
})
onBeforeUnmount(() => ctx?.revert())

const facts = [
  { k: 'Heated', v: 'Saltwater, all year' },
  { k: '7 am – 10 pm', v: 'Open every day' },
  { k: 'BDT 850', v: 'Day pass, net per person' },
]
</script>

<template>
  <section ref="root" class="relative bg-ivory">
    <div data-frame class="relative min-h-[110svh] overflow-hidden bg-ink">
      <Pic name="pool-night" alt="HANSA rooftop pool lit up at night above Uttara" class="absolute inset-0" />
      <div class="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-ink/10" />

      <div class="wrap absolute inset-x-0 bottom-0 pb-20 text-white lg:pb-28">
        <div class="grid items-end gap-12 lg:grid-cols-2">
          <SectionTitle eyebrow="The Rooftop" title="A pool that hangs over the city" light>
            Our heated saltwater infinity pool sits on the roof behind a wall of glass, with Dhaka spread out below.
            Swim a few laps at sunrise, then warm up in the steam room and sauna. There is a children’s pool too.
          </SectionTitle>
          <div class="lg:justify-self-end">
            <dl v-reveal class="grid grid-cols-3 gap-6 border-t border-white/20 pt-8 lg:w-[480px]">
              <div v-for="f in facts" :key="f.k" data-stagger>
                <dt class="font-display text-[22px] text-white lg:text-[26px]">{{ f.k }}</dt>
                <dd class="mt-2 text-[12px] uppercase tracking-[0.16em] text-white/60">{{ f.v }}</dd>
              </div>
            </dl>
            <NuxtLink v-reveal to="/wellness#pool" class="link-arrow mt-10 !text-white"><span>Pool & memberships</span><span class="line" /></NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
