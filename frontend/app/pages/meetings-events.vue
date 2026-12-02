<script setup lang="ts">
import { hotel } from '~/data/site'

useHead({ title: 'Meetings & Events' })
useSeoMeta({ description: 'Boardroom, private dining, banquets and celebrations at HANSA, Uttara — minutes from the airport and ICCB.' })

const spaces = [
  { name: 'Boardroom & Private Dining', image: 'boardroom', capacity: 'Up to 25 seated', text: 'A quiet, daylight-filled room for board meetings, interviews and client dinners, with its own bar and cocktail station.', setups: ['Boardroom', 'Private dinner', 'Cocktail'] },
  { name: 'Banquet', image: 'banquet-gold', capacity: 'Round tables, on request', text: 'Dressed tables, chair covers and fresh flowers for wedding receptions, anniversaries and corporate dinners.', setups: ['Banquet', 'Gala dinner', 'Reception'] },
  { name: 'Goldberg, exclusive use', image: 'banquet-white', capacity: '80+ guests', text: 'Take over our first-floor restaurant for a buffet lunch, a product launch or a family celebration.', setups: ['Buffet', 'Banquet', 'Cocktail'] },
]

const services = ['Set menus and buffets by our chefs', 'Projector, screen and sound', 'High-speed Wi-Fi', 'Room blocks for out-of-town guests', 'Airport transfers on request', 'Celebration cakes from The H Café']

const form = reactive({ name: '', company: '', phone: '', email: '', type: 'Meeting', date: '', guests: '', notes: '' })
function send() {
  const body = [
    `Name: ${form.name}`, `Company: ${form.company}`, `Phone: ${form.phone}`, `Email: ${form.email}`,
    `Event type: ${form.type}`, `Date: ${form.date}`, `Guests: ${form.guests}`, '', form.notes,
  ].join('\n')
  window.location.href = mailto(hotel.email, `Event enquiry — ${form.type} — ${form.date}`, body)
}
</script>

<template>
  <div>
    <PageHero
      image="banquet-white"
      eyebrow="Meetings & Events"
      title="Meet, celebrate and stay over"
      intro="Function rooms with city views, an events team who sweat the details, and seventy-six rooms upstairs for your guests — all ten minutes from the airport and fifteen from ICCB."
      :crumbs="[{ label: 'Meetings & Events' }]"
    />

    <section class="py-24 lg:py-36">
      <div class="wrap">
        <SectionTitle eyebrow="Our spaces" title="Rooms for every occasion" />
        <div class="mt-16 grid gap-14 lg:grid-cols-3 lg:gap-8">
          <article v-for="(s, i) in spaces" :key="s.name" v-reveal="{ delay: i * 0.1 }">
            <div class="aspect-[4/3] overflow-hidden"><Pic v-parallax="10" :name="s.image" :alt="s.name" sizes="(min-width: 1024px) 33vw, 100vw" /></div>
            <p class="mt-7 text-[12px] uppercase tracking-[0.2em] text-brass">{{ s.capacity }}</p>
            <h3 class="mt-2 text-[28px]">{{ s.name }}</h3>
            <p class="mt-3">{{ s.text }}</p>
            <p class="mt-5 flex flex-wrap gap-2">
              <span v-for="t in s.setups" :key="t" class="border border-stone px-3 py-1 text-[12px] uppercase tracking-[0.14em] text-ink">{{ t }}</span>
            </p>
          </article>
        </div>
      </div>
    </section>

    <section class="bg-sand py-24 lg:py-32">
      <div class="wrap grid gap-16 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <SectionTitle eyebrow="Plan with us" title="Tell us what you have in mind">
            Share a few details and our events team will come back to you with availability, menus and a quote.
          </SectionTitle>
          <ul v-reveal class="mt-10 space-y-3">
            <li v-for="s in services" :key="s" data-stagger class="flex items-center gap-4 text-ink"><AppIcon name="check" :size="18" class="text-brass" />{{ s }}</li>
          </ul>
          <p v-reveal class="mt-10 text-[15px]">Prefer to talk? Call <a :href="hotel.phones.hotline.href" class="text-ink underline decoration-brass underline-offset-4">{{ hotel.phones.hotline.label }}</a></p>
        </div>

        <form v-reveal class="grid gap-x-8 gap-y-7 bg-white p-8 sm:grid-cols-2 sm:p-12 lg:col-span-6 lg:col-start-7" @submit.prevent="send">
          <label class="sm:col-span-1"><span class="field-label">Your name</span><input v-model="form.name" required class="field" autocomplete="name"></label>
          <label><span class="field-label">Company</span><input v-model="form.company" class="field" autocomplete="organization"></label>
          <label><span class="field-label">Phone</span><input v-model="form.phone" type="tel" required class="field" autocomplete="tel"></label>
          <label><span class="field-label">Email</span><input v-model="form.email" type="email" required class="field" autocomplete="email"></label>
          <label>
            <span class="field-label">Type of event</span>
            <select v-model="form.type" class="field cursor-pointer">
              <option>Meeting</option><option>Conference</option><option>Private dinner</option><option>Wedding / reception</option><option>Birthday / anniversary</option><option>Other</option>
            </select>
          </label>
          <label><span class="field-label">Date</span><input v-model="form.date" type="date" class="field"></label>
          <label class="sm:col-span-2"><span class="field-label">Number of guests</span><input v-model="form.guests" inputmode="numeric" class="field"></label>
          <label class="sm:col-span-2"><span class="field-label">Anything else we should know?</span><textarea v-model="form.notes" rows="3" class="field resize-none" /></label>
          <div class="sm:col-span-2">
            <button type="submit" class="btn btn-brass w-full sm:w-auto"><span>Send enquiry</span></button>
            <p class="mt-4 text-[13px] text-body/70">Your email app will open with the details filled in, addressed to {{ hotel.email }}.</p>
          </div>
        </form>
      </div>
    </section>

    <CtaBand image="banquet-gold" title="Bringing guests from out of town?" text="Ask about group rates on rooms when you book your event — your guests stay steps from the venue." />
  </div>
</template>
