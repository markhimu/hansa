<script setup lang="ts">
import { gallery } from '~/data/site'

useHead({ title: 'Gallery' })
useSeoMeta({ description: 'Photos of HANSA – A Premium Residence: rooms and suites, the rooftop pool, Goldberg, HANSA Bar, the spa and events.' })

const tags = ['All', ...new Set(gallery.map((g) => g.tag))]
const active = ref('All')
const shown = computed(() => (active.value === 'All' ? gallery : gallery.filter((g) => g.tag === active.value)))
const { open } = useLightbox()
</script>

<template>
  <div>
    <PageHero image="pool-loungers" eyebrow="Gallery" title="A look around HANSA" :crumbs="[{ label: 'Gallery' }]" />

    <section class="py-20 lg:py-28">
      <div class="wrap">
        <div class="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Filter photos">
          <button
            v-for="t in tags"
            :key="t"
            type="button"
            role="tab"
            :aria-selected="active === t"
            class="shrink-0 border px-5 py-2.5 text-[12px] uppercase tracking-[0.18em] transition-colors"
            :class="active === t ? 'border-ink bg-ink text-white' : 'border-stone text-ink hover:border-ink'"
            @click="active = t"
          >
            {{ t }}
          </button>
        </div>

        <TransitionGroup tag="div" name="grid" class="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
          <button
            v-for="(g, i) in shown"
            :key="g.image"
            type="button"
            class="group relative mb-4 block w-full break-inside-avoid overflow-hidden"
            :aria-label="`Open photo: ${g.caption}`"
            @click="open(shown, i)"
          >
            <Pic :name="g.image" :alt="g.caption" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" class="!h-auto transition-transform duration-[1.4s] ease-out-soft group-hover:scale-[1.05]" />
            <span class="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-ink/80 to-transparent p-5 pt-14 text-left text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <span class="block text-[11px] uppercase tracking-[0.2em] text-brass-light">{{ g.tag }}</span>
              <span class="mt-1 block font-display text-[19px]">{{ g.caption }}</span>
            </span>
          </button>
        </TransitionGroup>
      </div>
    </section>
  </div>
</template>

<style scoped>
.grid-enter-active { transition: opacity .6s ease, transform .8s cubic-bezier(.22,1,.36,1); }
.grid-enter-from { opacity: 0; transform: translateY(20px); }
.grid-leave-active { display: none; }
</style>
