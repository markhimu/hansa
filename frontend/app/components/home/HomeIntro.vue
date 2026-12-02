<script setup lang="ts">
import { gsap } from 'gsap'
import { stats } from '~/data/site'

const root = ref<HTMLElement>()
let ctx: gsap.Context | undefined

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  ctx = gsap.context(() => {
    // Count the numbers up once.
    gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
      const end = Number(el.dataset.count)
      const o = { v: 0 }
      gsap.to(o, {
        v: end, duration: 2, ease: 'power3.out',
        onUpdate: () => { el.textContent = String(Math.round(o.v)) },
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      })
    })
  }, root.value)
})
onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section ref="root" class="relative overflow-hidden py-28 lg:py-40">
    <div class="wrap">
      <p v-reveal class="eyebrow mb-10 lg:mb-14">Welcome to HANSA</p>

      <div class="grid items-start gap-14 lg:grid-cols-12 lg:gap-8">
        <div class="relative lg:col-span-7">
          <div v-reveal="'clip'" data-reveal="clip" class="relative aspect-[4/3] overflow-hidden lg:aspect-[4/5]">
            <Pic v-parallax="14" name="building-sky" alt="The HANSA tower in Uttara" sizes="(min-width: 1024px) 55vw, 100vw" />
          </div>
          <div v-reveal="{ delay: 0.2 }" class="absolute -bottom-12 right-4 hidden w-[42%] overflow-hidden border-[10px] border-ivory sm:block lg:-right-16">
            <div class="aspect-[3/4] overflow-hidden">
              <Pic v-parallax="10" name="bath-amenities" alt="HANSA bathroom amenities" sizes="25vw" />
            </div>
          </div>
        </div>

        <div class="lg:col-span-4 lg:col-start-9">
          <p v-reveal class="font-display text-[24px] leading-[1.4] text-ink lg:text-[26px]">
            HANSA is Bangladesh’s first premium residence — a hotel in Uttara run to the same standards as its
            sister hotels, The Westin and Sheraton Dhaka.
          </p>
          <p v-reveal class="mt-6 text-[17px] leading-[1.8]">
            Quiet rooms, honest service and a rooftop that feels a world away from the traffic below.
          </p>
          <p v-reveal class="mt-4 text-[17px] leading-[1.8]">
            Owned by Unique Hotel & Resorts PLC, with more than twenty years in hospitality, HANSA brings
            international service to Dhaka’s fastest-growing business district. Whether you are here for the
            garment trade, a conference at ICCB or a long weekend, everything is close — and everything is taken care of.
          </p>
          <NuxtLink v-reveal="{ delay: 0.1 }" to="/about" class="link-arrow mt-8"><span>Our story</span><span class="line" /></NuxtLink>

          <dl v-reveal class="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-stone pt-10">
            <div v-for="s in stats" :key="s.label" data-stagger>
              <dt class="sr-only">{{ s.label }}</dt>
              <dd class="font-display text-[46px] leading-none text-ink">
                <span v-if="s.prefix" class="text-brass">{{ s.prefix }}</span><span :data-count="s.value">{{ s.value }}</span><span v-if="s.suffix" class="text-[24px] align-top">{{ s.suffix }}</span>
              </dd>
              <dd class="mt-3 text-[13px] uppercase tracking-[0.16em] text-body/80">{{ s.label }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </section>
</template>
