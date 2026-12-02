<script setup lang="ts">
import { hotel, rooms } from '~/data/site'

useHead({ title: 'Book your stay' })
useSeoMeta({ description: 'Request a reservation at HANSA – A Premium Residence, Uttara, Dhaka. Book direct for our best available rate.' })

const form = reactive({
  checkIn: '',
  checkOut: '',
  adults: 2,
  children: 0,
  room: rooms[1]!.slug,
  roomsCount: 1,
  name: '',
  email: '',
  phone: '',
  country: '',
  arrival: '',
  airport: false,
  requests: '',
})

const todayIso = ref('')
const route = useRoute()

// The page is prerendered without a query string. On a static host the router
// hydrates as plain "/book" and only then switches to the real URL, so the search
// (dates, guests, room) is applied whenever the query arrives, not just on mount.
function applyQuery(q: Record<string, unknown>) {
  const str = (k: string) => (typeof q[k] === 'string' ? (q[k] as string) : '')
  const isDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v)
  if (isDate(str('in'))) form.checkIn = str('in')
  if (isDate(str('out'))) form.checkOut = str('out')
  if (Number(str('adults'))) form.adults = Math.min(6, Number(str('adults')))
  if (str('children') !== '') form.children = Math.min(4, Number(str('children')) || 0)
  if (rooms.some((r) => r.slug === str('room'))) form.room = str('room')
  normaliseDates()
}

function normaliseDates() {
  if (!todayIso.value) return
  if (!form.checkIn || form.checkIn < todayIso.value) form.checkIn = todayIso.value
  if (!form.checkOut || form.checkOut <= form.checkIn) form.checkOut = addDays(form.checkIn, 1)
}

onMounted(() => {
  todayIso.value = localIso(new Date())
  applyQuery(route.query)
})
watch(() => route.query, (q) => applyQuery(q))
watch(() => form.checkIn, (v) => {
  if (v && form.checkOut <= v) form.checkOut = addDays(v, 1)
})

const room = computed(() => rooms.find((r) => r.slug === form.room)!)
const nights = computed(() => (form.checkIn && form.checkOut ? Math.max(1, nightsBetween(form.checkIn, form.checkOut)) : 1))
const estimate = computed(() => room.value.rate * nights.value * form.roomsCount)

const sent = ref(false)
function send() {
  const body = [
    'Reservation request',
    '',
    `Room: ${room.value.name} × ${form.roomsCount}`,
    `Check-in: ${fmtDate(form.checkIn)}`,
    `Check-out: ${fmtDate(form.checkOut)} (${nights.value} night${nights.value > 1 ? 's' : ''})`,
    `Guests: ${form.adults} adult(s), ${form.children} child(ren)`,
    `Airport pick-up: ${form.airport ? 'Yes, please' : 'No'}`,
    form.arrival ? `Arrival time / flight: ${form.arrival}` : '',
    '',
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    `Phone: ${form.phone}`,
    form.country ? `Country: ${form.country}` : '',
    '',
    form.requests ? `Special requests: ${form.requests}` : '',
  ].filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n')
  window.location.href = mailto(hotel.reservationEmail, `Reservation request — ${room.value.name} — ${fmtDate(form.checkIn)}`, body)
  sent.value = true
}
</script>

<template>
  <div>
    <section class="relative overflow-hidden bg-ink pb-16 pt-40 text-white lg:pb-20 lg:pt-48">
      <div class="absolute inset-0"><Pic name="room-executive-deluxe" alt="" eager class="opacity-30" /></div>
      <div class="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/50" />
      <div class="wrap relative">
        <p class="eyebrow mb-5 !text-brass-light">Reservations</p>
        <h1 v-split="'now'" class="text-[44px] !text-white sm:text-[60px]">Book your stay</h1>
        <p class="mt-5 max-w-xl text-white/75">Send us your dates and our reservations team will confirm availability and your best rate — usually within the hour.</p>
      </div>
    </section>

    <section class="py-16 lg:py-24">
      <form class="wrap grid gap-12 lg:grid-cols-12" @submit.prevent="send">
        <div class="space-y-16 lg:col-span-7">
          <!-- 1. stay -->
          <fieldset>
            <legend class="flex items-center gap-4 font-display text-[28px] text-ink"><span class="grid size-9 place-items-center rounded-full border border-brass font-sans text-[14px] text-brass">1</span>Your stay</legend>
            <div class="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              <label><span class="field-label">Check in</span><input v-model="form.checkIn" type="date" :min="todayIso" required class="field cursor-pointer"></label>
              <label><span class="field-label">Check out</span><input v-model="form.checkOut" type="date" :min="form.checkIn ? addDays(form.checkIn, 1) : ''" required class="field cursor-pointer"></label>
              <label><span class="field-label">Adults</span><select v-model.number="form.adults" class="field cursor-pointer"><option v-for="n in 6" :key="n" :value="n">{{ n }}</option></select></label>
              <label><span class="field-label">Children</span><select v-model.number="form.children" class="field cursor-pointer"><option v-for="n in 5" :key="n" :value="n - 1">{{ n - 1 }}</option></select></label>
            </div>
          </fieldset>

          <!-- 2. room -->
          <fieldset>
            <legend class="flex items-center gap-4 font-display text-[28px] text-ink"><span class="grid size-9 place-items-center rounded-full border border-brass font-sans text-[14px] text-brass">2</span>Choose a room</legend>
            <div class="mt-8 grid gap-4 sm:grid-cols-2">
              <label
                v-for="r in rooms"
                :key="r.slug"
                class="group flex cursor-pointer gap-4 border bg-white p-3 transition-colors"
                :class="form.room === r.slug ? 'border-brass ring-1 ring-brass' : 'border-stone hover:border-ink/40'"
              >
                <input v-model="form.room" type="radio" name="room" :value="r.slug" class="sr-only">
                <span class="block aspect-square w-24 shrink-0 overflow-hidden"><Pic :name="r.image" :alt="r.name" sizes="96px" /></span>
                <span class="flex flex-col justify-center">
                  <span class="font-display text-[20px] text-ink">{{ r.name }}</span>
                  <span class="mt-1 text-[13px]">{{ r.size }} sq ft · {{ r.bed }}</span>
                  <span class="mt-1 text-[13px] text-brass">From USD {{ r.rate }}</span>
                </span>
              </label>
            </div>
            <label class="mt-7 block max-w-[200px]"><span class="field-label">Number of rooms</span><select v-model.number="form.roomsCount" class="field cursor-pointer"><option v-for="n in 5" :key="n" :value="n">{{ n }}</option></select></label>
          </fieldset>

          <!-- 3. guest -->
          <fieldset>
            <legend class="flex items-center gap-4 font-display text-[28px] text-ink"><span class="grid size-9 place-items-center rounded-full border border-brass font-sans text-[14px] text-brass">3</span>Guest details</legend>
            <div class="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              <label class="sm:col-span-2"><span class="field-label">Full name</span><input v-model="form.name" required class="field" autocomplete="name"></label>
              <label><span class="field-label">Email</span><input v-model="form.email" type="email" required class="field" autocomplete="email"></label>
              <label><span class="field-label">Phone / WhatsApp</span><input v-model="form.phone" type="tel" required class="field" autocomplete="tel"></label>
              <label><span class="field-label">Country</span><input v-model="form.country" class="field" autocomplete="country-name"></label>
              <label><span class="field-label">Arrival time or flight no.</span><input v-model="form.arrival" class="field"></label>
              <label class="flex cursor-pointer items-center gap-3 sm:col-span-2">
                <input v-model="form.airport" type="checkbox" class="size-5 accent-[#a98552]">
                <span class="text-ink">I’d like an airport pick-up <span class="text-body/70">(charges apply)</span></span>
              </label>
              <label class="sm:col-span-2"><span class="field-label">Special requests</span><textarea v-model="form.requests" rows="3" class="field resize-none" placeholder="High floor, extra pillows, celebration…" /></label>
            </div>
          </fieldset>
        </div>

        <!-- summary -->
        <aside class="lg:col-span-4 lg:col-start-9">
          <div class="bg-white shadow-[0_30px_60px_-40px_rgba(14,26,47,.4)] lg:sticky lg:top-28">
            <div class="aspect-[16/10] overflow-hidden">
              <Transition name="fade" mode="out-in"><Pic :key="room.slug" :name="room.image" :alt="room.name" sizes="(min-width: 1024px) 30vw, 100vw" /></Transition>
            </div>
            <div class="p-8">
              <p class="text-[12px] uppercase tracking-[0.22em] text-brass">Your stay</p>
              <p class="mt-2 font-display text-[28px] text-ink">{{ room.name }}<span v-if="form.roomsCount > 1" class="text-body"> × {{ form.roomsCount }}</span></p>
              <dl class="mt-6 space-y-3 border-t border-stone pt-6 text-[15px]">
                <div class="flex justify-between"><dt>Check in</dt><dd class="text-ink">{{ fmtDate(form.checkIn) }}</dd></div>
                <div class="flex justify-between"><dt>Check out</dt><dd class="text-ink">{{ fmtDate(form.checkOut) }}</dd></div>
                <div class="flex justify-between"><dt>Nights</dt><dd class="text-ink">{{ nights }}</dd></div>
                <div class="flex justify-between"><dt>Guests</dt><dd class="text-ink">{{ form.adults }} adult{{ form.adults > 1 ? 's' : '' }}<template v-if="form.children">, {{ form.children }} child{{ form.children > 1 ? 'ren' : '' }}</template></dd></div>
              </dl>
              <div class="mt-6 flex items-baseline justify-between border-t border-stone pt-6">
                <span class="text-[13px] uppercase tracking-[0.16em]">Rack rate</span>
                <span class="font-display text-[30px] text-ink">USD {{ estimate.toLocaleString() }}</span>
              </div>
              <p class="mt-2 text-[13px] text-brass">Guide price only. Direct bookings get our best available rate.</p>
              <button type="submit" class="btn btn-brass mt-8 w-full"><span>Send booking request</span></button>
              <p v-if="sent" class="mt-4 text-[14px] text-ink">Thank you. Please send the email that just opened — we’ll reply to confirm.</p>
              <p class="mt-5 text-center text-[14px]">Or call <a :href="hotel.phones.reservations.href" class="text-ink underline decoration-brass underline-offset-4">{{ hotel.phones.reservations.label }}</a></p>
              <p class="mt-6 border-t border-stone pt-5 text-[13px] text-body/70">Check-in from {{ hotel.checkIn }}, check-out by {{ hotel.checkOut }}. Rates in USD, subject to service charge and government tax.</p>
            </div>
          </div>
        </aside>
      </form>
    </section>
  </div>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity .4s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
