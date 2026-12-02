<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const notFound = computed(() => props.error.statusCode === 404)
useHead({ title: notFound.value ? 'Page not found' : 'Something went wrong' })
</script>

<template>
  <div class="relative grid min-h-svh place-items-center overflow-hidden bg-ink px-6 text-center text-white">
    <img src="/images/pool-night.webp" alt="" class="absolute inset-0 h-full w-full object-cover opacity-30">
    <div class="relative max-w-xl">
      <img src="/images/logo-mark.png" alt="" class="mx-auto size-14">
      <p class="mt-8 text-[12px] uppercase tracking-[0.3em] text-brass-light">{{ error.statusCode }}</p>
      <h1 class="mt-4 text-[40px] !text-white sm:text-[54px]">{{ notFound ? 'This page has checked out' : 'Something went wrong' }}</h1>
      <p class="mt-5 text-white/70">{{ notFound ? 'The page you were looking for has moved or no longer exists.' : 'Please try again in a moment.' }}</p>
      <button type="button" class="btn btn-brass mt-10" @click="clearError({ redirect: '/' })"><span>Back to HANSA</span></button>
    </div>
  </div>
</template>
