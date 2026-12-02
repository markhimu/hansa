<script setup lang="ts">
withDefaults(defineProps<{
  eyebrow?: string
  title: string
  center?: boolean
  light?: boolean
  as?: 'h1' | 'h2'
}>(), { center: false, light: false, as: 'h2' })
</script>

<template>
  <div :class="center ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'">
    <p v-if="eyebrow" v-reveal class="eyebrow mb-6" :class="[center && 'no-rule', light && '!text-brass-light']">{{ eyebrow }}</p>
    <component
      :is="as"
      v-split
      class="text-[34px] sm:text-[44px] lg:text-[54px]"
      :class="light ? '!text-white' : ''"
    >
      {{ title }}
    </component>
    <div v-if="$slots.default" v-reveal="{ delay: 0.15 }" class="mt-7 text-[17px] leading-[1.75]" :class="[light ? 'text-white/70' : 'text-body', center && 'mx-auto max-w-2xl']">
      <slot />
    </div>
  </div>
</template>
