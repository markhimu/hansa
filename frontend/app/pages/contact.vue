<script setup lang="ts">
import { hotel } from '~/data/site'

useHead({ title: 'Contact' })
useSeoMeta({ description: 'Contact HANSA – A Premium Residence, House 3 & 5, Road 10/A, Sector 9, Uttara, Dhaka 1230. Reservations, dining, spa and events.' })

const lines = [
  { name: 'Hotel', ...hotel.phones.hotline },
  { name: 'Front desk', ...hotel.phones.frontDesk },
  { name: 'Room reservations', ...hotel.phones.reservations },
  { name: 'Restaurants & bar', ...hotel.phones.dining },
  { name: 'Spa', ...hotel.phones.spa },
]

const form = reactive({ name: '', phone: '', email: '', topic: 'General enquiry', message: '' })
function send() {
  const body = `${form.message}\n\n— ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}`
  window.location.href = mailto(hotel.email, `${form.topic} — ${form.name}`, body)
}
</script>

<template>
  <div>
    <PageHero image="room-royal-living" eyebrow="Contact" title="We’re here, day and night" intro="Our front desk is open 24 hours. Call, write or message us on WhatsApp — or simply drop in for a coffee at The H Café." :crumbs="[{ label: 'Contact' }]" />

    <section class="py-24 lg:py-32">
      <div class="wrap grid gap-16 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <p v-reveal class="eyebrow mb-6">Address</p>
          <p v-reveal class="font-display text-[28px] leading-snug text-ink">{{ hotel.fullName }}<br>{{ hotel.address.line1 }}<br>{{ hotel.address.line2 }}</p>
          <a v-reveal :href="hotel.mapUrl" target="_blank" rel="noopener" class="link-arrow mt-6"><span>Get directions</span><span class="line" /></a>

          <p v-reveal class="eyebrow mb-4 mt-14">Telephone</p>
          <dl v-reveal class="border-t border-stone">
            <div v-for="l in lines" :key="l.name" data-stagger class="flex items-baseline justify-between gap-6 border-b border-stone py-4">
              <dt class="text-[15px]">{{ l.name }}</dt>
              <dd><a :href="l.href" class="whitespace-nowrap text-ink hover:text-brass">{{ l.label }}</a></dd>
            </div>
          </dl>

          <p v-reveal class="eyebrow mb-4 mt-14">Email</p>
          <p v-reveal class="space-y-1">
            <a :href="`mailto:${hotel.email}`" class="block text-[18px] text-ink hover:text-brass">{{ hotel.email }}</a>
            <a :href="`mailto:${hotel.reservationEmail}`" class="block text-[18px] text-ink hover:text-brass">{{ hotel.reservationEmail }}</a>
          </p>
          <a v-reveal :href="hotel.whatsapp" target="_blank" rel="noopener" class="btn btn-dark mt-10"><span>Message us on WhatsApp</span></a>
        </div>

        <form v-reveal class="grid content-start gap-x-8 gap-y-7 bg-white p-8 sm:grid-cols-2 sm:p-12 lg:col-span-6 lg:col-start-7" @submit.prevent="send">
          <h2 class="text-[32px] sm:col-span-2">Send us a message</h2>
          <label><span class="field-label">Name</span><input v-model="form.name" required class="field" autocomplete="name"></label>
          <label><span class="field-label">Phone</span><input v-model="form.phone" type="tel" required class="field" autocomplete="tel"></label>
          <label class="sm:col-span-2"><span class="field-label">Email</span><input v-model="form.email" type="email" required class="field" autocomplete="email"></label>
          <label class="sm:col-span-2">
            <span class="field-label">About</span>
            <select v-model="form.topic" class="field cursor-pointer">
              <option>General enquiry</option><option>Room reservation</option><option>Dining</option><option>Spa & pool</option><option>Meetings & events</option><option>Privilege membership</option><option>Feedback</option>
            </select>
          </label>
          <label class="sm:col-span-2"><span class="field-label">Message</span><textarea v-model="form.message" rows="5" required class="field resize-none" /></label>
          <div class="sm:col-span-2">
            <button type="submit" class="btn btn-brass"><span>Send message</span></button>
            <p class="mt-4 text-[13px] text-body/70">This opens your email app with your message ready to send.</p>
          </div>
        </form>
      </div>
    </section>

    <section class="relative h-[60svh] min-h-[420px] bg-navy">
      <iframe :src="hotel.mapEmbed" title="Map showing HANSA in Uttara, Dhaka" loading="lazy" referrerpolicy="no-referrer-when-downgrade" class="absolute inset-0 h-full w-full grayscale-[60%]" />
    </section>
  </div>
</template>
