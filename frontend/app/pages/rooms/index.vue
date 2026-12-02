<script setup lang="ts">
import { roomAmenities, rooms } from '~/data/site'

useHead({ title: 'Rooms & Suites' })
useSeoMeta({ description: 'Six room types at HANSA, Uttara — from the 220 sq ft Studio Deluxe to the 900 sq ft Royal Suite with its own living room and kitchen.' })
</script>

<template>
  <div>
    <PageHero
      image="room-royal-suite"
      eyebrow="Rooms & Suites"
      title="Seventy-six rooms. Twelve suites. One good night’s sleep."
      intro="Every room at HANSA is designed for the way people travel now: a bed you sink into, a desk you can actually work at, fast Wi-Fi and a bathroom finished in marble and warm timber."
      :crumbs="[{ label: 'Rooms & Suites' }]"
    />

    <!-- room list: alternating large rows -->
    <section class="py-24 lg:py-36">
      <div class="wrap space-y-28 lg:space-y-40">
        <article v-for="(room, i) in rooms" :key="room.slug" class="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <NuxtLink
            :to="`/rooms/${room.slug}`"
            class="group relative block overflow-hidden lg:col-span-7"
            :class="i % 2 ? 'lg:order-2 lg:col-start-6' : ''"
          >
            <div v-reveal="'clip'" data-reveal="clip" class="aspect-[3/2] overflow-hidden">
              <Pic v-parallax="10" :name="room.image" :alt="room.name" sizes="(min-width: 1024px) 58vw, 100vw" class="transition-transform duration-[1.6s] ease-out-soft group-hover:scale-[1.04]" />
            </div>
          </NuxtLink>
          <div class="lg:col-span-4" :class="i % 2 ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-9'">
            <p v-reveal class="eyebrow mb-5">{{ room.view }}</p>
            <h2 v-split class="text-[38px] lg:text-[46px]">{{ room.name }}</h2>
            <p v-reveal class="mt-5 text-[17px] leading-[1.75]">{{ room.intro }}</p>
            <dl v-reveal class="mt-8 grid grid-cols-3 gap-4 border-y border-stone py-6 text-[13px]">
              <div data-stagger>
                <dt class="uppercase tracking-[0.16em] text-body/70">Size</dt>
                <dd class="mt-1 font-display text-[20px] text-ink">{{ room.size }} sq ft</dd>
              </div>
              <div data-stagger>
                <dt class="uppercase tracking-[0.16em] text-body/70">Bed</dt>
                <dd class="mt-1 font-display text-[20px] text-ink">{{ room.bed.replace(' bed', '').replace('Two single beds', 'Twin') }}</dd>
              </div>
              <div data-stagger>
                <dt class="uppercase tracking-[0.16em] text-body/70">From</dt>
                <dd class="mt-1 font-display text-[20px] text-ink">USD {{ room.rate }}</dd>
              </div>
            </dl>
            <div v-reveal class="mt-8 flex flex-wrap items-center gap-6">
              <NuxtLink :to="`/rooms/${room.slug}`" class="btn btn-dark"><span>View room</span></NuxtLink>
              <NuxtLink :to="{ path: '/book', query: { room: room.slug } }" class="link-arrow"><span>Book</span><span class="line" /></NuxtLink>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- amenities -->
    <section class="bg-sand py-24 lg:py-32">
      <div class="wrap grid gap-14 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <SectionTitle eyebrow="In every room" title="The details, taken care of" />
        </div>
        <ul v-reveal class="grid gap-x-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          <li v-for="a in roomAmenities" :key="a" data-stagger class="flex items-center gap-4 border-b border-stone py-4 text-[16px] text-ink">
            <AppIcon name="check" :size="18" class="text-brass" />{{ a }}
          </li>
        </ul>
      </div>
    </section>

    <CtaBand image="room-royal-living" title="Staying longer? Ask about our suite floor" text="The Royal Suite floor is set aside for business travellers and long-staying guests, with full kitchens and separate living rooms." />
  </div>
</template>
