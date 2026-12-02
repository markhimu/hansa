<script setup lang="ts">
const props = withDefaults(defineProps<{ dark?: boolean; room?: string }>(), { dark: false, room: '' })

// Dates are filled in on the client so a prerendered page never shows a stale "today".
const checkIn = ref('')
const checkOut = ref('')
const adults = ref(2)
const children = ref(0)
const todayIso = ref('')
const minOut = computed(() => (checkIn.value ? addDays(checkIn.value, 1) : ''))

onMounted(() => {
  todayIso.value = localIso(new Date())
  checkIn.value = todayIso.value
  checkOut.value = addDays(todayIso.value, 1)
})

watch(checkIn, (v) => {
  if (v && checkOut.value <= v) checkOut.value = addDays(v, 1)
})

const nights = computed(() => (checkIn.value && checkOut.value ? Math.max(1, nightsBetween(checkIn.value, checkOut.value)) : 1))

function openPicker(e: Event) {
  try { (e.target as HTMLInputElement).showPicker?.() } catch {}
}

function search() {
  navigateTo({ path: '/book', query: { in: checkIn.value, out: checkOut.value, adults: adults.value, children: children.value, ...(props.room ? { room: props.room } : {}) } })
}
</script>

<template>
  <form
    class="grid grid-cols-2 md:grid-cols-[1fr_1fr_0.8fr_0.8fr_auto]"
    :class="dark ? 'bg-white text-ink shadow-[0_30px_60px_-30px_rgba(14,26,47,.35)]' : 'border border-white/20 bg-ink/35 text-white backdrop-blur-xl'"
    @submit.prevent="search"
  >
    <label class="relative cursor-pointer px-5 py-4 md:px-6" :class="dark ? 'border-b border-r border-stone md:border-b-0' : 'border-b border-r border-white/15 md:border-b-0'">
      <span class="block text-[10.5px] uppercase tracking-[0.24em]" :class="dark ? 'text-body/70' : 'text-white/65'">Check in</span>
      <span class="mt-1 block font-display text-[19px]">{{ fmtDate(checkIn) }}</span>
      <input v-model="checkIn" type="date" :min="todayIso" required class="absolute inset-0 cursor-pointer opacity-0" @click="openPicker" aria-label="Check-in date">
    </label>
    <label class="relative cursor-pointer px-5 py-4 md:px-6" :class="dark ? 'border-b border-stone md:border-b-0 md:border-r' : 'border-b border-white/15 md:border-b-0 md:border-r'">
      <span class="block text-[10.5px] uppercase tracking-[0.24em]" :class="dark ? 'text-body/70' : 'text-white/65'">Check out · {{ nights }} night{{ nights > 1 ? 's' : '' }}</span>
      <span class="mt-1 block font-display text-[19px]">{{ fmtDate(checkOut) }}</span>
      <input v-model="checkOut" type="date" :min="minOut" required class="absolute inset-0 cursor-pointer opacity-0" @click="openPicker" aria-label="Check-out date">
    </label>
    <label class="px-5 py-4 md:px-6" :class="dark ? 'border-r border-stone' : 'border-r border-white/15'">
      <span class="block text-[10.5px] uppercase tracking-[0.24em]" :class="dark ? 'text-body/70' : 'text-white/65'">Adults</span>
      <select v-model.number="adults" class="mt-1 w-full cursor-pointer appearance-none bg-transparent font-display text-[19px] focus:outline-none" aria-label="Adults">
        <option v-for="n in 4" :key="n" :value="n" class="text-ink">{{ n }}</option>
      </select>
    </label>
    <label class="px-5 py-4 md:px-6" :class="dark ? 'md:border-r md:border-stone' : 'md:border-r md:border-white/15'">
      <span class="block text-[10.5px] uppercase tracking-[0.24em]" :class="dark ? 'text-body/70' : 'text-white/65'">Children</span>
      <select v-model.number="children" class="mt-1 w-full cursor-pointer appearance-none bg-transparent font-display text-[19px] focus:outline-none" aria-label="Children">
        <option v-for="n in 4" :key="n" :value="n - 1" class="text-ink">{{ n - 1 }}</option>
      </select>
    </label>
    <button type="submit" class="btn btn-brass col-span-2 !py-5 md:col-span-1 md:!px-9">
      <span>Check availability</span>
    </button>
  </form>
</template>
