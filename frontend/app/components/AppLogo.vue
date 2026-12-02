<script setup lang="ts">
withDefaults(defineProps<{ light?: boolean; compact?: boolean }>(), { light: false, compact: false })
</script>

<template>
  <span class="inline-flex items-center gap-3" :class="light ? 'text-white' : 'text-ink'">
    <img src="/images/logo-mark.png" alt="" width="44" height="44" class="shrink-0 transition-all duration-500" :class="compact ? 'size-9' : 'size-11'">
    <span class="flex flex-col leading-none">
      <span class="font-display text-[26px] tracking-[0.32em]">HANSA</span>
      <span
        class="mt-1.5 text-[9.5px] font-medium uppercase tracking-[0.34em] transition-all duration-500"
        :class="[light ? 'text-white/75' : 'text-body/80', compact ? 'h-0 opacity-0 mt-0 overflow-hidden' : 'h-auto opacity-100']"
      >A Premium Residence</span>
    </span>
    <span class="sr-only">HANSA – A Premium Residence, home</span>
  </span>
</template>
