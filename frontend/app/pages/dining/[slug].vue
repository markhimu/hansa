<script setup lang="ts">
import { hotel, venues } from '~/data/site'

const route = useRoute()
const venue = venues.find((v) => v.slug === route.params.slug)
if (!venue) throw createError({ statusCode: 404, statusMessage: 'Venue not found', fatal: true })

useHead({ title: venue.name })
useSeoMeta({ description: `${venue.name} at HANSA, Uttara — ${venue.short}` })

const others = venues.filter((v) => v.slug !== venue.slug)
const { open } = useLightbox()
const photos = venue.gallery.map((image) => ({ image, caption: venue.name }))
const isBar = venue.slug === 'hansa-bar'
</script>

<template>
  <div v-if="venue">
    <PageHero :image="venue.image" :eyebrow="venue.type" :title="venue.name" :intro="venue.short" :crumbs="[{ label: 'Dining', to: '/dining' }, { label: venue.name }]" />

    <section class="py-24 lg:py-32" :class="isBar && 'bg-ink text-white/75'">
      <div class="wrap grid gap-16 lg:grid-cols-12">
        <div class="prose-hotel lg:col-span-7">
          <p v-for="(p, i) in venue.body" :key="i" v-reveal="{ delay: i * 0.1 }" :class="i === 0 ? ['font-display text-[26px] leading-[1.45] lg:text-[30px]', isBar ? 'text-white' : 'text-ink'] : 'text-[17px] leading-[1.8]'">{{ p }}</p>
        </div>
        <aside class="lg:col-span-4 lg:col-start-9">
          <div v-reveal class="border-t pt-8" :class="isBar ? 'border-white/15' : 'border-stone'">
            <p class="text-[12px] uppercase tracking-[0.22em] text-brass">Good to know</p>
            <dl class="mt-6 space-y-4 text-[15px]">
              <div class="flex justify-between gap-6"><dt>Where</dt><dd :class="isBar ? 'text-white' : 'text-ink'">{{ venue.location }}</dd></div>
              <div v-for="h in venue.hours" :key="h.label" class="flex justify-between gap-6"><dt>{{ h.label }}</dt><dd class="text-right" :class="isBar ? 'text-white' : 'text-ink'">{{ h.value }}</dd></div>
              <div v-if="venue.capacity" class="flex justify-between gap-6"><dt>Capacity</dt><dd :class="isBar ? 'text-white' : 'text-ink'">{{ venue.capacity }}</dd></div>
            </dl>
            <a v-if="venue.phone" :href="venue.phone.href" class="btn btn-brass mt-8 w-full"><span>Reserve · {{ venue.phone.label }}</span></a>
            <a :href="hotel.whatsapp" target="_blank" rel="noopener" class="mt-4 block text-center text-[14px] hover:text-brass">or message us on WhatsApp</a>
          </div>
        </aside>
      </div>

      <!-- gallery -->
      <div v-if="photos.length > 1" class="wrap mt-20 lg:mt-28">
        <div class="columns-2 gap-4 lg:columns-3 [&>*]:mb-4">
          <button
            v-for="(p, i) in photos"
            :key="p.image"
            v-reveal="{ delay: (i % 3) * 0.08 }"
            type="button"
            class="group relative block w-full overflow-hidden"
            :aria-label="`Open photo ${i + 1}`"
            @click="open(photos, i)"
          >
            <Pic :name="p.image" :alt="venue.name" sizes="(min-width: 1024px) 33vw, 50vw" class="!h-auto transition-transform duration-[1.4s] ease-out-soft group-hover:scale-[1.05]" />
          </button>
        </div>
      </div>
    </section>

    <section class="bg-sand py-24 lg:py-32">
      <div class="wrap">
        <SectionTitle eyebrow="More at HANSA" title="Elsewhere in the hotel" />
        <div class="mt-14 grid gap-10 md:grid-cols-3">
          <NuxtLink v-for="(v, i) in others" :key="v.slug" v-reveal="{ delay: i * 0.1 }" :to="`/dining/${v.slug}`" class="group block">
            <div class="aspect-[4/3] overflow-hidden"><Pic :name="v.image" :alt="v.name" sizes="(min-width: 768px) 33vw, 100vw" class="transition-transform duration-[1.6s] ease-out-soft group-hover:scale-[1.05]" /></div>
            <p class="mt-6 text-[12px] uppercase tracking-[0.2em] text-brass">{{ v.type }}</p>
            <h3 class="mt-1 text-[26px] group-hover:text-brass">{{ v.name }}</h3>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
