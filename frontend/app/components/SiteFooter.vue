<script setup lang="ts">
import { hotel } from '~/data/site'

const email = ref('')
const done = ref(false)
// No backend yet: hand the sign-up to the guest's mail app, addressed to the hotel.
function subscribe() {
  if (!email.value) return
  window.location.href = mailto(hotel.email, 'Newsletter sign-up', `Please add ${email.value} to the HANSA mailing list.`)
  done.value = true
}

const explore = [
  { label: 'Rooms & Suites', to: '/rooms' },
  { label: 'Dining', to: '/dining' },
  { label: 'HANSA Bar', to: '/dining/hansa-bar' },
  { label: 'Spa & Wellness', to: '/wellness' },
  { label: 'Meetings & Events', to: '/meetings-events' },
]
const more = [
  { label: 'Offers', to: '/offers' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About HANSA', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'Book your stay', to: '/book' },
]
const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-ink pb-24 text-white/65 lg:pb-0">
    <div class="wrap grid gap-14 border-b border-white/10 py-20 lg:grid-cols-[1.3fr_1fr_1fr_1.4fr] lg:gap-10">
      <div>
        <AppLogo light />
        <p class="mt-8 max-w-xs text-[15px] leading-relaxed">
          {{ hotel.address.line1 }}<br>{{ hotel.address.line2 }}<br>{{ hotel.address.country }}
        </p>
        <a :href="hotel.mapUrl" target="_blank" rel="noopener" class="link-arrow mt-6 !text-white">
          <span>Directions</span><span class="line" />
        </a>
      </div>

      <div>
        <p class="mb-5 text-[11px] uppercase tracking-[0.28em] text-brass-light">Explore</p>
        <ul class="space-y-2.5 text-[15px]">
          <li v-for="l in explore" :key="l.to"><NuxtLink :to="l.to" class="hover:text-white">{{ l.label }}</NuxtLink></li>
        </ul>
      </div>

      <div>
        <p class="mb-5 text-[11px] uppercase tracking-[0.28em] text-brass-light">HANSA</p>
        <ul class="space-y-2.5 text-[15px]">
          <li v-for="l in more" :key="l.to"><NuxtLink :to="l.to" class="hover:text-white">{{ l.label }}</NuxtLink></li>
        </ul>
      </div>

      <div>
        <p class="mb-5 text-[11px] uppercase tracking-[0.28em] text-brass-light">Contact</p>
        <ul class="space-y-2 text-[15px]">
          <li><span class="text-white/45">Hotel</span> &nbsp;<a :href="hotel.phones.hotline.href" class="text-white hover:text-brass-light">{{ hotel.phones.hotline.label }}</a></li>
          <li><span class="text-white/45">Reservations</span> &nbsp;<a :href="hotel.phones.reservations.href" class="text-white hover:text-brass-light">{{ hotel.phones.reservations.label }}</a></li>
          <li><a :href="`mailto:${hotel.email}`" class="text-white hover:text-brass-light">{{ hotel.email }}</a></li>
        </ul>

        <form class="mt-9" @submit.prevent="subscribe">
          <label for="news-email" class="mb-3 block text-[11px] uppercase tracking-[0.28em] text-brass-light">Offers & news by email</label>
          <div class="flex border-b border-white/25 focus-within:border-brass">
            <input id="news-email" v-model="email" type="email" required placeholder="Your email address" class="min-w-0 flex-1 bg-transparent py-3 text-white placeholder:text-white/40 focus:outline-none">
            <button type="submit" class="px-2 text-white hover:text-brass-light" aria-label="Subscribe"><AppIcon name="arrow" /></button>
          </div>
          <p v-if="done" class="mt-3 text-[13px] text-brass-light">Thank you — please send the email that just opened.</p>
        </form>
      </div>
    </div>

    <div class="wrap flex flex-col gap-6 py-8 text-[13px] lg:flex-row lg:items-center lg:justify-between">
      <p>
        © {{ year }} HANSA – A Premium Residence. A property of {{ hotel.owner }},
        owner of The Westin Dhaka and Sheraton Dhaka.
      </p>
      <ul class="flex flex-wrap gap-x-6 gap-y-2">
        <li v-for="s in hotel.social" :key="s.name">
          <a :href="s.href" target="_blank" rel="noopener" class="hover:text-white">{{ s.name }}</a>
        </li>
      </ul>
    </div>
  </footer>
</template>
