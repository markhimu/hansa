<script setup lang="ts">
import { hotel } from '~/data/site'

const menuOpen = useState('menuOpen', () => false)
const scrolled = ref(false)
const hidden = ref(false)
let lastY = 0

function onScroll() {
  const y = window.scrollY
  scrolled.value = y > 40
  hidden.value = y > 500 && y > lastY && !menuOpen.value
  lastY = y
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

const route = useRoute()
watch(() => route.fullPath, () => { menuOpen.value = false })

const light = computed(() => !scrolled.value || menuOpen.value)
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-[background-color,transform,box-shadow,color] duration-500 ease-out-soft"
    :class="[
      hidden ? '-translate-y-full' : 'translate-y-0',
      scrolled && !menuOpen ? 'bg-ivory/95 shadow-[0_1px_0_rgba(14,26,47,.08)] backdrop-blur-md' : 'bg-transparent',
    ]"
  >
    <div
      v-if="!scrolled && !menuOpen"
      class="pointer-events-none absolute inset-0 -z-10 h-40 bg-gradient-to-b from-ink/60 to-transparent"
    />
    <div class="wrap flex items-center justify-between transition-[height] duration-500" :class="scrolled ? 'h-[72px]' : 'h-[92px]'">
      <!-- left -->
      <div class="flex flex-1 items-center gap-8">
        <button
          type="button"
          class="group flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.2em]"
          :class="light ? 'text-white' : 'text-ink'"
          :aria-expanded="menuOpen"
          aria-controls="site-menu"
          @click="menuOpen = !menuOpen"
        >
          <span class="relative block h-3 w-7">
            <span class="absolute left-0 top-0 h-px w-7 bg-current transition-transform duration-500" :class="menuOpen && 'translate-y-[5px] rotate-45'" />
            <span class="absolute bottom-0 left-0 h-px bg-current transition-all duration-500" :class="menuOpen ? 'w-7 -translate-y-[6px] -rotate-45' : 'w-[18px] group-hover:w-7'" />
          </span>
          <span class="hidden sm:inline">{{ menuOpen ? 'Close' : 'Menu' }}</span>
        </button>
        <nav class="hidden items-center gap-7 text-[13px] tracking-[0.06em] xl:flex" :class="light ? 'text-white/90' : 'text-ink'">
          <NuxtLink to="/rooms" class="hover:text-brass">Rooms & Suites</NuxtLink>
          <NuxtLink to="/dining" class="hover:text-brass">Dining</NuxtLink>
          <NuxtLink to="/wellness" class="hover:text-brass">Spa & Pool</NuxtLink>
        </nav>
      </div>

      <!-- centre -->
      <NuxtLink to="/" class="shrink-0" aria-label="HANSA – A Premium Residence">
        <AppLogo :light="light" :compact="scrolled && !menuOpen" />
      </NuxtLink>

      <!-- right -->
      <div class="flex flex-1 items-center justify-end gap-6">
        <a :href="hotel.phones.reservations.href" class="hidden items-center gap-2 text-[13px] tracking-[0.06em] lg:flex" :class="light ? 'text-white/90' : 'text-ink'">
          <AppIcon name="phone" :size="16" />
          {{ hotel.phones.reservations.label }}
        </a>
        <NuxtLink to="/book" class="btn btn-brass !px-5 !py-3 sm:!px-7">
          <span>Book<span class="hidden sm:inline"> your stay</span></span>
        </NuxtLink>
      </div>
    </div>
  </header>

  <MenuOverlay />
</template>
