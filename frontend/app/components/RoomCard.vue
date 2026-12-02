<script setup lang="ts">
import type { Room } from '~/data/site'

defineProps<{ room: Room; sizes?: string }>()
</script>

<template>
  <NuxtLink :to="`/rooms/${room.slug}`" class="group block">
    <div class="relative aspect-[4/5] overflow-hidden bg-sand">
      <Pic :name="room.image" :alt="room.name" :sizes="sizes ?? '(min-width: 1024px) 33vw, 85vw'" class="transition-transform duration-[1.6s] ease-out-soft group-hover:scale-[1.06]" />
      <div class="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-80" />
      <span class="absolute left-5 top-5 bg-ivory/95 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-ink">{{ room.size }} sq ft</span>
      <span class="absolute bottom-5 right-5 grid size-12 place-items-center rounded-full border border-white/50 text-white transition-all duration-500 group-hover:border-brass group-hover:bg-brass">
        <AppIcon name="arrow" :size="18" />
      </span>
    </div>
    <div class="pt-6">
      <h3 class="text-[26px] transition-colors group-hover:text-brass">{{ room.name }}</h3>
      <p class="mt-2 text-[15px] text-body">{{ room.short }}</p>
      <div class="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] uppercase tracking-[0.14em] text-body/80">
        <span>{{ room.bed }}</span>
        <span class="h-3 w-px bg-stone" />
        <span>From <span class="text-ink">USD {{ room.rate }}</span></span>
      </div>
    </div>
  </NuxtLink>
</template>
