<script setup lang="ts">
import { hotel, spaTreatments } from '~/data/site'

useHead({ title: 'Spa & Wellness' })
useSeoMeta({ description: 'HANSA Revitalizing Spa on the 14th floor, a heated saltwater rooftop infinity pool and a fully equipped health club in Uttara, Dhaka.' })

const tab = ref(0)
const gym = ['gym-treadmills', 'gym-dumbbells', 'gym-functional']
</script>

<template>
  <div>
    <PageHero
      image="pool-lap"
      eyebrow="Spa & Wellness"
      title="Slow down, fourteen floors up"
      intro="A spa that looks out over the city, a heated saltwater pool on the roof and a health club with trainers on hand — for hotel guests, members and day visitors."
      :crumbs="[{ label: 'Spa & Wellness' }]"
    />

    <!-- quick nav -->
    <nav class="sticky top-0 z-20 border-b border-stone bg-ivory/95 backdrop-blur" aria-label="On this page">
      <div class="wrap no-scrollbar flex gap-8 overflow-x-auto py-4 text-[13px] uppercase tracking-[0.18em]">
        <a href="#spa" class="shrink-0 hover:text-brass">The Spa</a>
        <a href="#treatments" class="shrink-0 hover:text-brass">Treatments</a>
        <a href="#pool" class="shrink-0 hover:text-brass">Rooftop Pool</a>
        <a href="#health-club" class="shrink-0 hover:text-brass">Health Club</a>
        <a href="#lessons" class="shrink-0 hover:text-brass">Swimming Lessons</a>
      </div>
    </nav>

    <!-- Spa -->
    <section id="spa" class="scroll-mt-32 py-24 lg:py-36">
      <div class="wrap grid items-center gap-14 lg:grid-cols-12">
        <div class="relative lg:col-span-6">
          <div v-reveal="'clip'" data-reveal="clip" class="aspect-[4/5] overflow-hidden">
            <Pic v-parallax="12" name="spa-suite" alt="Treatment room at HANSA Revitalizing Spa" sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
        </div>
        <div class="lg:col-span-5 lg:col-start-8">
          <SectionTitle eyebrow="HANSA Revitalizing Spa" title="Leave the outside world at the door">
            Towering high above Dhaka, our fourteenth-floor spa is bathed in natural light, with sweeping views
            while our therapists ease away the pressures of the day. Choose from aromatherapy, Thai, Swedish
            and herbal massages, body scrubs, facials and steam.
          </SectionTitle>
          <dl v-reveal class="mt-10 grid grid-cols-2 gap-6 border-t border-stone pt-8">
            <div data-stagger><dt class="text-[12px] uppercase tracking-[0.18em] text-body/70">Open daily</dt><dd class="mt-1 font-display text-[24px] text-ink">11 am – 10 pm</dd></div>
            <div data-stagger><dt class="text-[12px] uppercase tracking-[0.18em] text-body/70">Happy hour</dt><dd class="mt-1 font-display text-[24px] text-ink">30% off, 11 – 3</dd></div>
          </dl>
          <div v-reveal class="mt-10 flex flex-wrap gap-4">
            <a :href="hotel.phones.spa.href" class="btn btn-dark"><span>Book · {{ hotel.phones.spa.label }}</span></a>
            <a :href="`mailto:${hotel.reservationEmail}?subject=Spa%20booking`" class="btn btn-line"><span>Email the spa</span></a>
          </div>
        </div>
      </div>
    </section>

    <!-- Treatments -->
    <section id="treatments" class="scroll-mt-32 bg-sand py-24 lg:py-32">
      <div class="wrap">
        <SectionTitle eyebrow="Spa menu" title="Treatments & prices" center>
          All prices are in Bangladeshi taka and subject to 12.5% service charge and government tax.
        </SectionTitle>

        <div v-reveal class="mt-14 flex justify-center gap-2 overflow-x-auto" role="tablist">
          <button
            v-for="(g, i) in spaTreatments"
            :key="g.group"
            type="button"
            role="tab"
            :aria-selected="tab === i"
            class="shrink-0 border px-6 py-3 text-[12px] uppercase tracking-[0.18em] transition-colors"
            :class="tab === i ? 'border-ink bg-ink text-white' : 'border-stone text-ink hover:border-ink'"
            @click="tab = i"
          >
            {{ g.group }}
          </button>
        </div>

        <Transition name="fade-swap" mode="out-in">
          <ul :key="tab" class="mx-auto mt-12 max-w-4xl" role="tabpanel">
            <li v-for="t in spaTreatments[tab]!.items" :key="t.name" class="grid gap-3 border-b border-stone py-7 md:grid-cols-[1fr_auto] md:gap-10">
              <div>
                <h3 class="text-[24px]">{{ t.name }}</h3>
                <p class="mt-1.5 text-[15px]">{{ t.note }}</p>
              </div>
              <ul class="flex flex-wrap gap-x-6 gap-y-1 text-[14px] text-ink md:flex-col md:items-end md:gap-1">
                <li v-for="p in t.prices" :key="p" class="whitespace-nowrap">{{ p.split(' · ')[0] }} <span class="ml-2 font-display text-[18px] text-brass">BDT {{ p.split(' · ')[1] }}++</span></li>
              </ul>
            </li>
          </ul>
        </Transition>
        <p class="mx-auto mt-8 max-w-4xl text-[13px] text-body/70">
          Guests must be 16 or older to use the spa. Please store valuables in your room or the lockers provided.
          Prices may change without notice — our spa team will confirm when you book.
        </p>
      </div>
    </section>

    <!-- Pool -->
    <section id="pool" class="scroll-mt-32 relative overflow-hidden bg-ink py-28 text-white lg:py-40">
      <div class="absolute inset-0"><Pic v-parallax="16" name="pool-day" alt="" class="opacity-40" /></div>
      <div class="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30" />
      <div class="wrap relative grid gap-14 lg:grid-cols-2">
        <SectionTitle eyebrow="Rooftop Pool" title="Heated, saltwater and right on the edge" light>
          HANSA’s hanging infinity lap pool sits on the roof behind a glass wall, with the city laid out below.
          There is a separate children’s pool, plus steam and sauna rooms to warm up after your swim.
        </SectionTitle>
        <div class="lg:pt-24">
          <dl v-reveal class="divide-y divide-white/15 border-y border-white/15">
            <div data-stagger class="flex justify-between gap-6 py-5"><dt class="text-white/70">Day pass</dt><dd class="font-display text-[22px]">BDT 850 net</dd></div>
            <div data-stagger class="flex justify-between gap-6 py-5"><dt class="text-white/70">Hours</dt><dd class="font-display text-[22px]">7 am – 10 pm daily</dd></div>
            <div data-stagger class="flex justify-between gap-6 py-5"><dt class="text-white/70">Per visit</dt><dd class="font-display text-[22px]">Up to 2 hours</dd></div>
            <div data-stagger class="flex justify-between gap-6 py-5"><dt class="text-white/70">Memberships</dt><dd class="font-display text-[22px]">Monthly or yearly</dd></div>
          </dl>
          <a v-reveal :href="hotel.phones.frontDesk.href" class="btn btn-brass mt-10"><span>Ask about membership</span></a>
        </div>
      </div>
    </section>

    <!-- Health club -->
    <section id="health-club" class="scroll-mt-32 py-24 lg:py-36">
      <div class="wrap">
        <div class="grid gap-10 lg:grid-cols-12">
          <div class="lg:col-span-5">
            <SectionTitle eyebrow="Health Club" title="Keep your routine on the road">
              Treadmills, cross-trainers, bikes, a full rack of dumbbells and a functional training area — with
              trainers by your side whenever you want a push. Steam and sauna are next door.
            </SectionTitle>
          </div>
        </div>
        <div class="mt-14 grid gap-4 md:grid-cols-3">
          <div v-for="(g, i) in gym" :key="g" v-reveal="{ delay: i * 0.1 }" class="aspect-[4/3] overflow-hidden" :class="i === 1 && 'md:translate-y-12'">
            <Pic v-parallax="10" :name="g" alt="HANSA health club" sizes="(min-width: 768px) 33vw, 100vw" />
          </div>
        </div>
      </div>
    </section>

    <!-- Swimming lessons -->
    <section id="lessons" class="scroll-mt-32 pb-24 pt-12 lg:pb-36">
      <div class="wrap">
        <div v-reveal class="grid items-center gap-10 bg-white p-8 sm:p-12 lg:grid-cols-[1fr_auto] lg:p-16">
          <div>
            <p class="eyebrow mb-4">For children aged 6 – 12</p>
            <h2 class="text-[34px] lg:text-[42px]">Swimming lessons on the roof</h2>
            <p class="mt-4 max-w-2xl">Small groups, three days a week for a month — plus four bonus sessions — in our heated rooftop pool with a qualified instructor.</p>
          </div>
          <div class="lg:text-right">
            <p class="font-display text-[34px] text-brass">BDT 12,000++</p>
            <a :href="hotel.phones.frontDesk.href" class="btn btn-dark mt-5"><span>Enrol · {{ hotel.phones.frontDesk.label }}</span></a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.fade-swap-enter-active, .fade-swap-leave-active { transition: opacity .35s ease, transform .5s cubic-bezier(.22,1,.36,1); }
.fade-swap-enter-from { opacity: 0; transform: translateY(12px); }
.fade-swap-leave-to { opacity: 0; }
</style>
