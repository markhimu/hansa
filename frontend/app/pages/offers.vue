<script setup lang="ts">
import { hotel, offers } from '~/data/site'

useHead({ title: 'Offers' })
useSeoMeta({ description: 'Current offers at HANSA, Uttara — book-direct room rates, weekend breakfast with pool access, rooftop pool day passes and spa happy hour.' })
</script>

<template>
  <div>
    <PageHero
      image="pool-day"
      eyebrow="Offers"
      title="Offers & packages"
      intro="Room rates, weekend breakfasts, spa hours and pool passes — a few good reasons to visit, whether you are staying the night or just the afternoon."
      :crumbs="[{ label: 'Offers' }]"
    />

    <section class="py-24 lg:py-36">
      <div class="wrap space-y-6">
        <article
          v-for="(o, i) in offers"
          :id="o.slug"
          :key="o.slug"
          v-reveal
          class="grid scroll-mt-28 overflow-hidden bg-white lg:grid-cols-2"
        >
          <div class="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[440px]" :class="{ 'lg:order-2': i % 2 === 1 }">
            <Pic v-parallax="10" :name="o.image" :alt="o.title" sizes="(min-width: 1024px) 50vw, 100vw" class="absolute inset-0" />
          </div>
          <div class="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
            <p class="eyebrow mb-5">{{ o.tag }}</p>
            <h2 class="text-[34px] lg:text-[42px]">{{ o.title }}</h2>
            <p class="mt-4 text-[17px]">{{ o.summary }}</p>
            <p v-if="o.price" class="mt-5 font-display text-[24px] text-brass">{{ o.price }}</p>
            <ul class="mt-7 space-y-2.5 border-t border-stone pt-7">
              <li v-for="d in o.details" :key="d" class="flex items-center gap-3 text-[15px] text-ink"><AppIcon name="check" :size="16" class="text-brass" />{{ d }}</li>
            </ul>
            <div class="mt-9 flex flex-wrap gap-4">
              <NuxtLink v-if="o.tag === 'Stay'" to="/book" class="btn btn-dark"><span>Book now</span></NuxtLink>
              <a v-else :href="o.tag === 'Spa' ? hotel.phones.spa.href : hotel.phones.frontDesk.href" class="btn btn-dark"><span>Call to book</span></a>
              <a :href="hotel.whatsapp" target="_blank" rel="noopener" class="btn btn-line"><span>WhatsApp</span></a>
            </div>
          </div>
        </article>
        <p class="pt-6 text-[13px] text-body/70">All offers are subject to availability and may change without notice. Prices marked ++ are subject to service charge and government tax.</p>
      </div>
    </section>
  </div>
</template>
