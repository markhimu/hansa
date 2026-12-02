<script setup lang="ts">
import { hotel, stats } from '~/data/site'

useHead({ title: 'About HANSA' })
useSeoMeta({ description: 'HANSA – A Premium Residence is owned by Unique Hotel & Resorts PLC, owner of The Westin Dhaka and Sheraton Dhaka, and is Bangladesh’s first premium residence.' })

const pillars = [
  { title: 'International standards', text: 'Run by the team behind The Westin Dhaka and Sheraton Dhaka, with service and safety on par with the country’s international hotels.', image: 'room-desk' },
  { title: 'Made for business', text: 'In the heart of Uttara’s RMG hub, close to Gazipur, Savar EPZ, Narsingdi, Purbachal and the corporate houses of north Dhaka.', image: 'boardroom' },
  { title: 'Safe and secure', text: 'Airport-style baggage screening and trained security staff at the entrance, around the clock.', image: 'security' },
]
</script>

<template>
  <div>
    <PageHero
      image="building"
      eyebrow="About HANSA"
      title="Bangladesh’s first premium residence"
      intro="HANSA opened to bring international hotel service to Uttara — and to give travellers arriving at Dhaka a calm, well-run place to stay, ten minutes from the runway."
      :crumbs="[{ label: 'About' }]"
    />

    <section class="py-24 lg:py-36">
      <div class="wrap grid gap-16 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <SectionTitle eyebrow="Our story" title="From the owners of The Westin and Sheraton Dhaka" />
        </div>
        <div class="prose-hotel text-[17px] leading-[1.8] lg:col-span-6 lg:col-start-7">
          <p v-reveal>
            HANSA – A Premium Residence is owned by {{ hotel.owner }}, Bangladesh’s leading hospitality management
            company and the owner of The Westin Dhaka and Sheraton Dhaka, with more than twenty years in the industry.
          </p>
          <p v-reveal>
            We were the first premium residence in the country to offer every service at the level of an international
            hotel: 76 contemporary rooms including 12 suites, two restaurants, a 24-hour café, a bar, a gymnasium,
            a fourteenth-floor spa and a heated rooftop pool.
          </p>
          <p v-reveal>
            Uttara is Dhaka’s growing garment-trade hub, and HANSA is placed right in it — less than ten minutes from
            Hazrat Shahjalal International Airport, fifteen from International Convention City Bashundhara, and close to
            Jamuna Future Park and the new town of Purbachal. Be it business or pleasure, we aim to set the benchmark
            for quality accommodation in Bangladesh.
          </p>
        </div>
      </div>

      <div class="wrap mt-24">
        <dl v-reveal class="grid grid-cols-2 gap-10 border-y border-stone py-12 lg:grid-cols-4">
          <div v-for="s in stats" :key="s.label" data-stagger>
            <dd class="font-display text-[52px] leading-none text-ink"><span v-if="s.prefix" class="text-brass">{{ s.prefix }}</span>{{ s.value }}<span v-if="s.suffix" class="align-top text-[24px]">{{ s.suffix }}</span></dd>
            <dt class="mt-3 text-[13px] uppercase tracking-[0.16em]">{{ s.label }}</dt>
          </div>
        </dl>
      </div>
    </section>

    <section class="bg-sand py-24 lg:py-32">
      <div class="wrap">
        <SectionTitle eyebrow="What sets us apart" title="Why guests choose HANSA" />
        <div class="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          <article v-for="(p, i) in pillars" :key="p.title" v-reveal="{ delay: i * 0.1 }">
            <div class="aspect-[4/3] overflow-hidden"><Pic v-parallax="10" :name="p.image" :alt="p.title" sizes="(min-width: 768px) 33vw, 100vw" /></div>
            <h3 class="mt-7 text-[26px]">{{ p.title }}</h3>
            <p class="mt-3">{{ p.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="py-24 lg:py-36">
      <div class="wrap grid items-center gap-14 lg:grid-cols-12">
        <div class="lg:col-span-6">
          <div v-reveal="'clip'" data-reveal="clip" class="aspect-[3/2] overflow-hidden">
            <Pic v-parallax="10" name="award-sata" alt="HANSA at the 10th South Asian Travel Awards" sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
        </div>
        <div class="lg:col-span-5 lg:col-start-8">
          <SectionTitle eyebrow="Recognition" title="Awards & nominations">
            HANSA has been nominated at the South Asian Travel Awards for Leading Boutique Hotel and Leading F&B Hotel,
            and was recognised at the 10th SATA ceremony. Our guests’ reviews also earned us a Tripadvisor Certificate of Excellence.
          </SectionTitle>
        </div>
      </div>
    </section>

    <section id="privilege" class="relative overflow-hidden bg-ink py-28 text-white lg:py-36">
      <div class="absolute inset-0"><Pic v-parallax="14" name="bar-lounge-wide" alt="" class="opacity-35" /></div>
      <div class="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
      <div class="wrap relative">
        <SectionTitle eyebrow="Privilege Membership" title="Belong to HANSA" light>
          Our Privilege Membership card gives members special benefits in every outlet — Goldberg, The H Café,
          HANSA Bar, the spa and the rooftop pool. Ask at reception or call us to join.
          <span class="mt-8 flex flex-wrap gap-4">
            <a :href="hotel.phones.frontDesk.href" class="btn btn-brass"><span>Call {{ hotel.phones.frontDesk.label }}</span></a>
            <NuxtLink to="/contact" class="btn btn-line-light"><span>Contact us</span></NuxtLink>
          </span>
        </SectionTitle>
      </div>
    </section>
  </div>
</template>
