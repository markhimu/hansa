<script setup lang="ts">
import { hotel, nearby, offers } from '~/data/site'

useHead({ title: 'HANSA – A Premium Residence | 4-Star Hotel in Uttara, Dhaka', titleTemplate: '%s' })

const rail = ref<HTMLElement>()
function slide(dir: number) {
  const el = rail.value
  if (!el) return
  const card = el.querySelector<HTMLElement>('[data-card]')
  el.scrollBy({ left: dir * ((card?.offsetWidth ?? 400) + 24), behavior: 'smooth' })
}

const wellness = [
  { name: 'HANSA Revitalizing Spa', meta: '14th floor · 11 am – 10 pm', text: 'Aromatherapy, Thai, Swedish and herbal massages, scrubs and facials, with the city below you.', image: 'spa-suite', to: '/wellness#spa' },
  { name: 'Health Club', meta: 'Gym, steam & sauna', text: 'Cardio, free weights and functional kit, with trainers on hand whenever you need them.', image: 'gym-cardio', to: '/wellness#health-club' },
]
</script>

<template>
  <div>
    <HomeHero />
    <HomeIntro />
    <HomeRooms />
    <HomeDining />
    <HomeRooftop />

    <!-- HANSA Bar -->
    <section class="relative overflow-hidden bg-ink py-28 text-white lg:py-40">
      <div class="wrap grid items-center gap-16 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <SectionTitle eyebrow="HANSA Bar" title="When the day is done" light>
            Velvet armchairs, a glowing back bar and bartenders who know their craft. Whisky, gin, champagne,
            classic cocktails and house mocktails — poured for travellers who appreciate a proper drink.
          </SectionTitle>
          <NuxtLink v-reveal to="/dining/hansa-bar" class="btn btn-line-light mt-10"><span>Discover the bar</span></NuxtLink>
        </div>
        <div class="grid grid-cols-3 gap-3 sm:gap-5 lg:col-span-7 lg:col-start-6">
          <div v-reveal class="mt-16 aspect-[3/4] overflow-hidden">
            <Pic v-parallax="16" name="bar-espresso-martini" alt="Espresso martini at HANSA Bar" sizes="22vw" />
          </div>
          <div v-reveal="{ delay: 0.1 }" class="aspect-[3/5] overflow-hidden">
            <Pic v-parallax="10" name="bar-bartender" alt="Bartender preparing drinks" sizes="22vw" class="object-[60%_50%]" />
          </div>
          <div v-reveal="{ delay: 0.2 }" class="mt-28 aspect-[3/4] overflow-hidden">
            <Pic v-parallax="20" name="bar-whisky-sour" alt="Whisky sour with dried orange" sizes="22vw" />
          </div>
        </div>
      </div>
    </section>

    <!-- Wellness -->
    <section class="py-28 lg:py-40">
      <div class="wrap">
        <div class="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionTitle eyebrow="Spa & Wellness" title="Fourteen floors above the noise" />
          <NuxtLink v-reveal to="/wellness" class="link-arrow shrink-0"><span>Spa menu & prices</span><span class="line" /></NuxtLink>
        </div>
        <div class="mt-16 grid gap-12 md:grid-cols-2 lg:gap-10">
          <NuxtLink v-for="(w, i) in wellness" :key="w.name" v-reveal="{ delay: i * 0.12 }" :to="w.to" class="group block" :class="i === 1 && 'md:mt-24'">
            <div class="aspect-[5/4] overflow-hidden">
              <Pic v-parallax="12" :name="w.image" :alt="w.name" sizes="(min-width: 768px) 45vw, 100vw" class="transition-transform duration-[1.6s] ease-out-soft group-hover:scale-[1.04]" />
            </div>
            <p class="mt-7 text-[12px] uppercase tracking-[0.2em] text-brass">{{ w.meta }}</p>
            <h3 class="mt-2 text-[30px] transition-colors group-hover:text-brass">{{ w.name }}</h3>
            <p class="mt-3 max-w-md">{{ w.text }}</p>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Meetings & events -->
    <section class="bg-sand">
      <div class="grid lg:grid-cols-2">
        <div class="relative min-h-[420px] overflow-hidden lg:min-h-[720px]">
          <Pic v-parallax="12" name="banquet-white" alt="Banquet set for a celebration at HANSA" sizes="(min-width: 1024px) 50vw, 100vw" class="absolute inset-0" />
        </div>
        <div class="flex items-center px-5 py-24 sm:px-10 lg:px-20">
          <div class="max-w-xl">
            <SectionTitle eyebrow="Meetings & Events" title="Boardrooms, banquets and birthdays">
              From a confidential board meeting to a family celebration, our events team handles the details —
              menus, set-up, audio-visual and accommodation for out-of-town guests.
            </SectionTitle>
            <dl v-reveal class="mt-12 divide-y divide-stone border-y border-stone">
              <div data-stagger class="flex items-baseline justify-between py-5">
                <dt class="font-display text-[22px] text-ink">Private Dining & Boardroom</dt><dd class="text-[14px] uppercase tracking-[0.14em]">Up to 25</dd>
              </div>
              <div data-stagger class="flex items-baseline justify-between py-5">
                <dt class="font-display text-[22px] text-ink">Goldberg, exclusive use</dt><dd class="text-[14px] uppercase tracking-[0.14em]">80+ guests</dd>
              </div>
              <div data-stagger class="flex items-baseline justify-between py-5">
                <dt class="font-display text-[22px] text-ink">Rooftop receptions</dt><dd class="text-[14px] uppercase tracking-[0.14em]">On request</dd>
              </div>
            </dl>
            <NuxtLink v-reveal to="/meetings-events" class="btn btn-dark mt-10"><span>Plan an event</span></NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Offers -->
    <section class="overflow-hidden py-28 lg:py-40">
      <div class="wrap">
        <div class="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionTitle eyebrow="Offers" title="A little more for less" />
          <div v-reveal class="flex items-center gap-3">
            <button type="button" class="grid size-12 place-items-center rounded-full border border-ink/20 transition hover:border-brass hover:text-brass" aria-label="Previous offers" @click="slide(-1)"><AppIcon name="arrow-left" /></button>
            <button type="button" class="grid size-12 place-items-center rounded-full border border-ink/20 transition hover:border-brass hover:text-brass" aria-label="Next offers" @click="slide(1)"><AppIcon name="arrow" /></button>
            <NuxtLink to="/offers" class="link-arrow ml-5"><span>All offers</span><span class="line" /></NuxtLink>
          </div>
        </div>
      </div>
      <div ref="rail" v-reveal class="no-scrollbar mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-5 pb-4 sm:px-8 lg:px-[max(3rem,calc((100vw-1320px)/2+3rem))]">
        <div v-for="o in offers" :key="o.slug" data-card data-stagger class="w-[82vw] shrink-0 snap-start sm:w-[420px]">
          <OfferCard :offer="o" />
        </div>
      </div>
    </section>

    <!-- Location -->
    <section class="bg-ink py-28 text-white lg:py-40">
      <div class="wrap grid gap-16 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <SectionTitle eyebrow="Location" title="Ten minutes from the runway" light>
            HANSA sits on a quiet road in Sector 9, Uttara — Dhaka’s ready-made-garment business hub — with the
            airport, ICCB and the city’s largest malls all close by.
          </SectionTitle>
          <ul v-reveal class="mt-12 border-t border-white/15">
            <li v-for="n in nearby" :key="n.place" data-stagger class="flex items-baseline justify-between gap-6 border-b border-white/15 py-4">
              <span class="text-white/80">{{ n.place }}</span>
              <span class="shrink-0 font-display text-[20px] text-brass-light">{{ n.time }}</span>
            </li>
          </ul>
          <p class="mt-4 text-[12px] text-white/40">Approximate drive times outside peak hours.</p>
        </div>
        <div class="lg:col-span-6 lg:col-start-7">
          <div v-reveal="'clip'" data-reveal="clip" class="relative h-full min-h-[420px] overflow-hidden bg-navy">
            <iframe
              :src="hotel.mapEmbed"
              title="Map showing HANSA in Uttara, Dhaka"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              class="absolute inset-0 h-full w-full grayscale-[85%] invert-[92%] hue-rotate-180 contrast-[0.9]"
            />
            <div class="absolute bottom-0 left-0 m-5 bg-ivory p-6 text-ink shadow-xl">
              <p class="font-display text-[20px]">HANSA</p>
              <p class="mt-1 text-[14px] text-body">{{ hotel.address.line1 }}<br>{{ hotel.address.line2 }}</p>
              <a :href="hotel.mapUrl" target="_blank" rel="noopener" class="link-arrow mt-4 !text-[12px]"><span>Get directions</span><span class="line" /></a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Recognition & reviews -->
    <section class="py-28 lg:py-36">
      <div class="wrap grid items-center gap-16 lg:grid-cols-12">
        <div class="lg:col-span-6">
          <div v-reveal class="aspect-[3/2] overflow-hidden">
            <Pic v-parallax="10" name="award-sata" alt="HANSA team on stage at the 10th South Asian Travel Awards" sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
        </div>
        <div class="lg:col-span-5 lg:col-start-8">
          <SectionTitle eyebrow="Recognition" title="Trusted by travellers, noticed by the industry" />
          <ul v-reveal class="mt-10 space-y-6">
            <li data-stagger class="flex gap-5">
              <span class="mt-1 font-display text-[22px] text-brass">—</span>
              <p><span class="text-ink">South Asian Travel Awards.</span> Nominated for Leading Boutique Hotel and Leading F&B Hotel, and recognised at the 10th SATA ceremony.</p>
            </li>
            <li data-stagger class="flex gap-5">
              <span class="mt-1 font-display text-[22px] text-brass">—</span>
              <p><span class="text-ink">Tripadvisor Certificate of Excellence.</span> Awarded on the strength of our guests’ reviews.</p>
            </li>
          </ul>
          <div v-reveal class="mt-12 flex flex-wrap items-center gap-8 border-t border-stone pt-10">
            <a :href="hotel.listings[0]!.href" target="_blank" rel="noopener" class="group flex items-center gap-4">
              <img src="/images/qr-tripadvisor.png" alt="QR code for HANSA on Tripadvisor" width="72" height="72" class="size-[72px] border border-stone bg-white p-1">
              <span class="text-[13px] uppercase tracking-[0.16em] text-ink group-hover:text-brass">Review us on<br>Tripadvisor</span>
            </a>
            <span class="flex items-center gap-4">
              <img src="/images/qr-google.png" alt="QR code to review HANSA on Google" width="72" height="72" class="size-[72px] border border-stone bg-white p-1 [image-rendering:pixelated]">
              <span class="text-[13px] uppercase tracking-[0.16em] text-ink">Review us on<br>Google</span>
            </span>
          </div>
        </div>
      </div>
    </section>

    <CtaBand />
  </div>
</template>
