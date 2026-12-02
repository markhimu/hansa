<script setup lang="ts">
import { hotel } from '~/data/site'

withDefaults(defineProps<{ image?: string; title?: string; text?: string }>(), {
  image: 'pool-night',
  title: 'Your room above the city is waiting',
  text: 'Book direct for our best available rate, or speak to our reservations team any time of day.',
})
</script>

<template>
  <section class="relative overflow-hidden bg-ink py-28 text-white lg:py-40">
    <div class="absolute inset-0 overflow-hidden">
      <Pic v-parallax="18" :name="image" alt="" class="opacity-55" />
    </div>
    <div class="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/30" />
    <div class="wrap relative">
      <div class="max-w-2xl">
        <p v-reveal class="eyebrow mb-6 !text-brass-light">Reservations</p>
        <h2 v-split class="text-[38px] !text-white sm:text-[50px] lg:text-[60px]">{{ title }}</h2>
        <p v-reveal="{ delay: 0.15 }" class="mt-6 text-[17px] text-white/75">{{ text }}</p>
        <div v-reveal="{ delay: 0.25 }" class="mt-10 flex flex-wrap items-center gap-4">
          <NuxtLink to="/book" class="btn btn-brass"><span>Book your stay</span></NuxtLink>
          <a :href="hotel.phones.reservations.href" class="btn btn-line-light"><span>Call {{ hotel.phones.reservations.label }}</span></a>
        </div>
      </div>
    </div>
  </section>
</template>
