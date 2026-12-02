<script setup lang="ts">
import { hotel } from '~/data/site'
</script>

<template>
  <!-- Phone: fixed bottom bar. Desktop: a single WhatsApp button. -->
  <div class="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-white/10 bg-ink/95 pb-[env(safe-area-inset-bottom)] text-white backdrop-blur lg:hidden">
    <a :href="hotel.phones.reservations.href" class="flex flex-col items-center gap-1 py-3 text-[11px] uppercase tracking-[0.16em]">
      <AppIcon name="phone" :size="18" /> Call
    </a>
    <a :href="hotel.whatsapp" target="_blank" rel="noopener" class="flex flex-col items-center gap-1 border-x border-white/10 py-3 text-[11px] uppercase tracking-[0.16em]">
      <AppIcon name="whatsapp" :size="18" /> WhatsApp
    </a>
    <NuxtLink to="/book" class="flex flex-col items-center gap-1 bg-brass py-3 text-[11px] uppercase tracking-[0.16em]">
      <AppIcon name="calendar" :size="18" /> Book
    </NuxtLink>
  </div>

  <a
    :href="hotel.whatsapp"
    target="_blank"
    rel="noopener"
    class="group fixed bottom-7 right-7 z-30 hidden items-center gap-3 rounded-full bg-white py-2.5 pl-2.5 pr-5 text-[13px] text-ink shadow-[0_10px_40px_-10px_rgba(14,26,47,.45)] transition-transform duration-500 hover:-translate-y-1 lg:flex"
  >
    <span class="grid size-9 place-items-center rounded-full bg-[#1fa855] text-white"><AppIcon name="whatsapp" :size="18" /></span>
    Chat with us
  </a>
</template>
