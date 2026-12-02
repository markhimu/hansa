<script setup lang="ts">
import { gsap } from 'gsap'
import { rooms } from '~/data/site'

const section = ref<HTMLElement>()
const track = ref<HTMLElement>()
const progress = ref<HTMLElement>()
let mm: gsap.MatchMedia | undefined

onMounted(() => {
  mm = gsap.matchMedia()
  // Desktop only: pin the section and slide the cards sideways as the guest scrolls down.
  mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    const distance = () => track.value!.scrollWidth - window.innerWidth + 48
    gsap.to(track.value!, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: section.value,
        start: 'top top',
        end: () => `+=${distance()}`,
        scrub: 0.8,
        pin: true,
        invalidateOnRefresh: true,
        onUpdate: (st) => gsap.set(progress.value!, { scaleX: st.progress }),
      },
    })
  })
})
onBeforeUnmount(() => mm?.revert())
</script>

<template>
  <section ref="section" class="overflow-hidden bg-sand lg:flex lg:h-svh lg:items-center">
    <div class="w-full py-24 lg:py-0">
      <div ref="track" class="flex flex-col gap-14 lg:w-max lg:flex-row lg:items-center lg:gap-10 lg:pl-[max(3rem,calc((100vw-1320px)/2+3rem))]">
        <div class="wrap lg:w-[400px] lg:shrink-0 lg:px-0">
          <SectionTitle eyebrow="Rooms & Suites" title="Seventy-six rooms, each a place to land">
            Herringbone timber, crisp white linen and windows that frame the city. Every room comes with a 49" TV,
            fast Wi-Fi, a proper desk and a bathroom you will want to linger in.
          </SectionTitle>
          <div class="mt-10 flex items-center gap-8">
            <NuxtLink to="/rooms" class="btn btn-dark"><span>View all rooms</span></NuxtLink>
          </div>
          <div class="mt-14 hidden h-px w-full bg-stone lg:block">
            <div ref="progress" class="h-px origin-left scale-x-0 bg-brass" />
          </div>
        </div>

        <div class="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 sm:px-8 lg:gap-10 lg:overflow-visible lg:px-0 lg:pr-12">
          <div
            v-for="room in rooms"
            :key="room.slug"
            class="w-[80vw] shrink-0 snap-start sm:w-[46vw] lg:w-[min(30vw,400px)]"
          >
            <RoomCard :room="room" sizes="(min-width: 1024px) 30vw, 80vw" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
