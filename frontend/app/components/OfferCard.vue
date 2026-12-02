<script setup lang="ts">
import type { Offer } from '~/data/site'

defineProps<{ offer: Offer }>()
</script>

<template>
  <NuxtLink :to="`/offers#${offer.slug}`" class="group flex h-full flex-col bg-white">
    <div class="relative aspect-[3/2] overflow-hidden">
      <Pic :name="offer.image" :alt="offer.title" sizes="(min-width: 1024px) 30vw, 85vw" class="transition-transform duration-[1.6s] ease-out-soft group-hover:scale-[1.06]" />
      <span class="absolute left-5 top-5 bg-ink px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-white">{{ offer.tag }}</span>
    </div>
    <div class="flex flex-1 flex-col p-7">
      <h3 class="text-[24px]">{{ offer.title }}</h3>
      <p class="mt-3 flex-1 text-[15px]">{{ offer.summary }}</p>
      <p v-if="offer.price" class="mt-4 font-display text-[18px] text-brass">{{ offer.price }}</p>
      <span class="link-arrow mt-6"><span>Discover</span><span class="line" /></span>
    </div>
  </NuxtLink>
</template>
