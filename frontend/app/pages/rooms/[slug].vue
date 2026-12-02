<script setup lang="ts">
import { hotel, roomAmenities, rooms } from '~/data/site'

const route = useRoute()
const room = rooms.find((r) => r.slug === route.params.slug)
if (!room) throw createError({ statusCode: 404, statusMessage: 'Room not found', fatal: true })

useHead({ title: room.name })
useSeoMeta({ description: `${room.name} at HANSA, Uttara — ${room.size} sq ft, ${room.bed.toLowerCase()}. ${room.short}` })

const others = rooms.filter((r) => r.slug !== room.slug).slice(0, 3)
const { open } = useLightbox()
const photos = room.gallery.map((image) => ({ image, caption: room.name }))
</script>

<template>
  <div v-if="room">
    <PageHero :image="room.image" eyebrow="Rooms & Suites" :title="room.name" :intro="room.short" :crumbs="[{ label: 'Rooms & Suites', to: '/rooms' }, { label: room.name }]" />

    <section class="py-24 lg:py-32">
      <div class="wrap grid gap-16 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <p v-reveal class="font-display text-[26px] leading-[1.45] text-ink lg:text-[30px]">{{ room.intro }}</p>

          <h2 v-reveal class="mt-16 text-[13px] font-medium uppercase !tracking-[0.24em] !font-sans text-brass">Highlights</h2>
          <ul v-reveal class="mt-6 grid gap-x-10 sm:grid-cols-2">
            <li v-for="h in room.highlights" :key="h" data-stagger class="flex items-center gap-4 border-b border-stone py-4 text-ink">
              <AppIcon name="check" :size="18" class="text-brass" />{{ h }}
            </li>
          </ul>

          <h2 v-reveal class="mt-16 text-[13px] font-medium uppercase !tracking-[0.24em] !font-sans text-brass">Room amenities</h2>
          <ul v-reveal class="mt-6 grid gap-x-10 gap-y-3 text-[15px] sm:grid-cols-2">
            <li v-for="a in roomAmenities" :key="a" data-stagger class="flex items-center gap-3"><span class="size-1 rounded-full bg-brass" />{{ a }}</li>
          </ul>
        </div>

        <!-- booking card -->
        <aside class="lg:col-span-4 lg:col-start-9">
          <div v-reveal class="bg-white p-8 shadow-[0_30px_60px_-40px_rgba(14,26,47,.4)] lg:sticky lg:top-28">
            <p class="text-[12px] uppercase tracking-[0.22em] text-body/70">Rack rate from</p>
            <p class="mt-2 font-display text-[44px] leading-none text-ink">USD {{ room.rate }}<span class="text-[16px] text-body"> / night</span></p>
            <p class="mt-3 text-[14px] text-brass">Book direct for our best available rate.</p>
            <dl class="mt-8 space-y-4 border-t border-stone pt-6 text-[15px]">
              <div class="flex items-center justify-between"><dt class="flex items-center gap-3"><AppIcon name="size" :size="18" class="text-brass" />Size</dt><dd class="text-ink">{{ room.size }} sq ft <span v-if="room.extra" class="block text-right text-[13px] text-body">{{ room.extra }}</span></dd></div>
              <div class="flex items-center justify-between"><dt class="flex items-center gap-3"><AppIcon name="bed" :size="18" class="text-brass" />Bed</dt><dd class="text-ink">{{ room.bed }}</dd></div>
              <div class="flex items-center justify-between"><dt class="flex items-center gap-3"><AppIcon name="user" :size="18" class="text-brass" />Guests</dt><dd class="text-ink">Up to {{ room.guests }}</dd></div>
              <div class="flex items-center justify-between"><dt class="flex items-center gap-3"><AppIcon name="view" :size="18" class="text-brass" />View</dt><dd class="text-ink">{{ room.view }}</dd></div>
              <div class="flex items-center justify-between"><dt class="flex items-center gap-3"><AppIcon name="clock" :size="18" class="text-brass" />Check-in / out</dt><dd class="text-ink">{{ hotel.checkIn }} / {{ hotel.checkOut }}</dd></div>
            </dl>
            <NuxtLink :to="{ path: '/book', query: { room: room.slug } }" class="btn btn-brass mt-8 w-full"><span>Book this room</span></NuxtLink>
            <a :href="hotel.phones.reservations.href" class="mt-4 block text-center text-[14px] text-body hover:text-brass">or call {{ hotel.phones.reservations.label }}</a>
          </div>
        </aside>
      </div>
    </section>

    <!-- gallery -->
    <section class="pb-24 lg:pb-32">
      <div class="wrap">
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          <button
            v-for="(p, i) in photos"
            :key="p.image"
            v-reveal="{ delay: i * 0.08 }"
            type="button"
            class="group relative overflow-hidden"
            :class="i === 0 ? 'aspect-[4/3] sm:col-span-2 lg:row-span-2 lg:aspect-auto' : 'aspect-[4/3]'"
            :aria-label="`Open photo ${i + 1} of ${photos.length}`"
            @click="open(photos, i)"
          >
            <Pic :name="p.image" :alt="room.name" sizes="(min-width: 1024px) 50vw, 100vw" class="transition-transform duration-[1.4s] ease-out-soft group-hover:scale-[1.05]" />
            <span class="absolute bottom-4 right-4 grid size-10 place-items-center rounded-full bg-ivory/90 text-ink opacity-0 transition-opacity group-hover:opacity-100"><AppIcon name="expand" :size="16" /></span>
          </button>
        </div>
      </div>
    </section>

    <section class="bg-sand py-24 lg:py-32">
      <div class="wrap">
        <div class="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionTitle eyebrow="Also at HANSA" title="Other rooms you may like" />
          <NuxtLink to="/rooms" class="link-arrow"><span>All rooms</span><span class="line" /></NuxtLink>
        </div>
        <div class="mt-14 grid gap-10 md:grid-cols-3">
          <div v-for="(r, i) in others" :key="r.slug" v-reveal="{ delay: i * 0.1 }"><RoomCard :room="r" /></div>
        </div>
      </div>
    </section>
  </div>
</template>
