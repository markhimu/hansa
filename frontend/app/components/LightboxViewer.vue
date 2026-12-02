<script setup lang="ts">
const { items, index, close, step } = useLightbox()
const current = computed(() => items.value[index.value])
const isOpen = computed(() => index.value > -1)

function onKey(e: KeyboardEvent) {
  if (!isOpen.value) return
  if (e.key === 'Escape') close()
  if (e.key === 'ArrowRight') step(1)
  if (e.key === 'ArrowLeft') step(-1)
}
let touchX = 0
const onTouchStart = (e: TouchEvent) => { touchX = e.touches[0]!.clientX }
const onTouchEnd = (e: TouchEvent) => {
  const dx = e.changedTouches[0]!.clientX - touchX
  if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1)
}

watch(isOpen, (v) => { document.documentElement.style.overflow = v ? 'hidden' : '' })
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <Transition name="lb">
    <div
      v-if="isOpen && current"
      class="fixed inset-0 z-[90] flex flex-col bg-ink/97 text-white"
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      @touchstart.passive="onTouchStart"
      @touchend.passive="onTouchEnd"
    >
      <div class="flex items-center justify-between px-5 py-5 sm:px-8">
        <p class="text-[13px] uppercase tracking-[0.22em] text-white/60">{{ index + 1 }} / {{ items.length }}</p>
        <button type="button" class="grid size-11 place-items-center rounded-full border border-white/25 hover:border-brass hover:text-brass-light" aria-label="Close" @click="close">
          <AppIcon name="close" />
        </button>
      </div>
      <div class="relative flex flex-1 items-center justify-center px-4 sm:px-24" @click.self="close">
        <Transition name="lb-img" mode="out-in">
          <img :key="current.image" :src="`/images/${current.image}.webp`" :alt="current.caption ?? ''" class="max-h-[78svh] w-auto max-w-full object-contain shadow-2xl">
        </Transition>
        <button type="button" class="absolute left-3 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full border border-white/25 hover:border-brass sm:grid lg:left-8" aria-label="Previous photo" @click="step(-1)">
          <AppIcon name="arrow-left" />
        </button>
        <button type="button" class="absolute right-3 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full border border-white/25 hover:border-brass sm:grid lg:right-8" aria-label="Next photo" @click="step(1)">
          <AppIcon name="arrow" />
        </button>
      </div>
      <p class="px-5 py-6 text-center font-display text-[19px] text-white/85">{{ current.caption }}</p>
    </div>
  </Transition>
</template>

<style scoped>
.lb-enter-active, .lb-leave-active { transition: opacity .45s ease; }
.lb-enter-from, .lb-leave-to { opacity: 0; }
.lb-img-enter-active, .lb-img-leave-active { transition: opacity .35s ease, transform .6s cubic-bezier(.22,1,.36,1); }
.lb-img-enter-from { opacity: 0; transform: scale(.97); }
.lb-img-leave-to { opacity: 0; }
</style>
