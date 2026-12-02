<script setup lang="ts">
import manifest from '~/data/images.json'

const props = withDefaults(defineProps<{
  name: string
  alt: string
  sizes?: string
  eager?: boolean
}>(), { sizes: '100vw', eager: false })

const dims = computed(() => (manifest as Record<string, { w: number; h: number }>)[props.name] ?? { w: 1600, h: 1067 })
const srcset = computed(() => `/images/${props.name}-sm.webp 760w, /images/${props.name}.webp ${dims.value.w}w`)
</script>

<template>
  <img
    :src="`/images/${name}.webp`"
    :srcset="srcset"
    :sizes="sizes"
    :width="dims.w"
    :height="dims.h"
    :alt="alt"
    :loading="eager ? 'eager' : 'lazy'"
    :fetchpriority="eager ? 'high' : undefined"
    decoding="async"
    class="h-full w-full object-cover"
  >
</template>
