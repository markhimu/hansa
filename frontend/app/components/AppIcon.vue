<script setup lang="ts">
// Hand-drawn 24px line icons, 1.4 stroke, so they sit with the thin Jost type.
defineProps<{ name: string; size?: number }>()

const paths: Record<string, string> = {
  arrow: 'M4 12h15M13 6l6 6-6 6',
  'arrow-left': 'M20 12H5M11 6l-6 6 6 6',
  close: 'M6 6l12 12M18 6L6 18',
  plus: 'M12 5v14M5 12h14',
  phone: 'M5 4h3.5l1.7 4.3-2.2 1.4a11 11 0 005.3 5.3l1.4-2.2L19 14.5V18a2 2 0 01-2 2A14 14 0 013 6a2 2 0 012-2z',
  mail: 'M3.5 6.5h17v11h-17zM3.5 7l8.5 6.5L20.5 7',
  pin: 'M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0113 0C18.5 14.8 12 21 12 21zM12 12.3a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
  calendar: 'M4 6.5h16v13H4zM4 10.5h16M8.5 4v4M15.5 4v4',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4.5 20.5c.8-3.6 3.8-5.5 7.5-5.5s6.7 1.9 7.5 5.5',
  size: 'M4 9V4h5M20 15v5h-5M4 4l6.5 6.5M20 20l-6.5-6.5',
  bed: 'M3 18.5V7M3 14h18v4.5M21 14v-2.5a3 3 0 00-3-3h-7V14M6.8 11.6a1.6 1.6 0 100-3.2 1.6 1.6 0 000 3.2z',
  view: 'M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12zM12 15a3 3 0 100-6 3 3 0 000 6z',
  clock: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3.5 2',
  plane: 'M10.5 13.5L4 11l1.5-1.5 7 1 4-4c1-1 2.6-1.3 3.2-.7s.3 2.2-.7 3.2l-4 4 1 7L14.5 21 12 14.5l-3 3v2.5L7.5 21.5l-1-3-3-1L5 16h2.5z',
  wifi: 'M2.5 9a14 14 0 0119 0M5.5 12.2a9.6 9.6 0 0113 0M8.6 15.3a5.2 5.2 0 016.8 0M12 19h.01',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  menu: 'M3 8h18M3 16h12',
  whatsapp: 'M4 20l1.3-4A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4-1zM9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 1a4.5 4.5 0 01-2.4-2.4l1-1-1-2z',
  play: 'M8 5.5v13l10.5-6.5z',
  expand: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
}
</script>

<template>
  <svg
    :width="size ?? 20" :height="size ?? 20" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
  >
    <path :d="paths[name]" />
  </svg>
</template>
