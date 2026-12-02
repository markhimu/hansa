<script setup lang="ts">
import { hotel, venues } from '~/data/site'

useHead({ title: 'Dining' })
useSeoMeta({ description: 'Goldberg all-day dining, The H Café, HANSA Bar and the rooftop Poolside Café & Bar at HANSA, Uttara.' })
</script>

<template>
  <div>
    <PageHero
      image="goldberg"
      eyebrow="Dining & Drinks"
      title="Breakfast to nightcap, all under one roof"
      intro="International buffets, a 24-hour café, a proper bar and candlelit dinners by the rooftop pool — open to hotel guests and to the city."
      :crumbs="[{ label: 'Dining' }]"
    />

    <section class="py-24 lg:py-36">
      <div class="wrap space-y-28 lg:space-y-40">
        <article v-for="(v, i) in venues" :id="v.slug" :key="v.slug" class="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <NuxtLink :to="`/dining/${v.slug}`" class="group block lg:col-span-6" :class="i % 2 ? 'lg:order-2 lg:col-start-7' : ''">
            <div v-reveal="'clip'" data-reveal="clip" class="aspect-[5/4] overflow-hidden">
              <Pic v-parallax="12" :name="v.image" :alt="v.name" sizes="(min-width: 1024px) 50vw, 100vw" class="transition-transform duration-[1.6s] ease-out-soft group-hover:scale-[1.04]" />
            </div>
          </NuxtLink>
          <div class="lg:col-span-5" :class="i % 2 ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-8'">
            <p v-reveal class="eyebrow mb-5">{{ v.type }} · {{ v.location }}</p>
            <h2 v-split class="text-[40px] lg:text-[52px]">{{ v.name }}</h2>
            <p v-reveal class="mt-6 text-[17px] leading-[1.75]">{{ v.body[0] }}</p>
            <dl v-reveal class="mt-8 border-t border-stone">
              <div v-for="h in v.hours" :key="h.label" data-stagger class="flex justify-between gap-6 border-b border-stone py-3.5 text-[15px]">
                <dt class="text-body/80">{{ h.label }}</dt><dd class="text-right text-ink">{{ h.value }}</dd>
              </div>
              <div v-if="v.capacity" data-stagger class="flex justify-between gap-6 border-b border-stone py-3.5 text-[15px]">
                <dt class="text-body/80">Capacity</dt><dd class="text-ink">{{ v.capacity }}</dd>
              </div>
            </dl>
            <div v-reveal class="mt-8 flex flex-wrap items-center gap-6">
              <NuxtLink :to="`/dining/${v.slug}`" class="btn btn-dark"><span>Discover {{ v.name }}</span></NuxtLink>
              <a v-if="v.phone" :href="v.phone.href" class="link-arrow"><span>Reserve a table</span><span class="line" /></a>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- Private dining -->
    <section class="relative overflow-hidden bg-ink py-28 text-white lg:py-36">
      <div class="wrap grid items-center gap-14 lg:grid-cols-2">
        <SectionTitle eyebrow="Private Dining Room" title="A table for twenty-five, and a bar of your own" light>
          Our Private Dining Room seats up to 25 guests and comes with its own bar and cocktail station —
          ideal for client dinners, family celebrations and team gatherings.
          <span class="mt-8 block"><NuxtLink to="/meetings-events" class="btn btn-line-light"><span>Enquire about private dining</span></NuxtLink></span>
        </SectionTitle>
        <div v-reveal="'clip'" data-reveal="clip" class="aspect-[16/10] overflow-hidden">
          <Pic v-parallax="12" name="boardroom" alt="HANSA private dining room" sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
      </div>
    </section>

    <section class="py-20">
      <div class="wrap flex flex-col items-start justify-between gap-6 border-y border-stone py-10 lg:flex-row lg:items-center">
        <p class="font-display text-[26px] text-ink">Table reservations & celebration cakes</p>
        <div class="flex flex-wrap gap-4">
          <a :href="hotel.phones.dining.href" class="btn btn-dark"><span>Call {{ hotel.phones.dining.label }}</span></a>
          <a :href="hotel.whatsapp" target="_blank" rel="noopener" class="btn btn-line"><span>WhatsApp us</span></a>
        </div>
      </div>
    </section>
  </div>
</template>
