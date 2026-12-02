<script setup lang="ts">
import { venues } from '~/data/site'

const active = ref(0)
</script>

<template>
  <section class="py-28 lg:py-40">
    <div class="wrap grid gap-14 lg:grid-cols-12 lg:gap-10">
      <div class="lg:col-span-5">
        <SectionTitle eyebrow="Dining & Drinks" title="Four places to eat, drink and linger">
          From a 24-hour café in the lobby to candlelit dinners on the roof, our chefs and bar team — trained
          with The Westin Dhaka — cook and pour for guests and the city alike.
        </SectionTitle>

        <ul v-reveal class="mt-14 border-t border-stone">
          <li v-for="(v, i) in venues" :key="v.slug" data-stagger class="border-b border-stone">
            <NuxtLink
              :to="`/dining/${v.slug}`"
              class="group flex items-center justify-between gap-6 py-6"
              @mouseenter="active = i"
              @focus="active = i"
            >
              <span>
                <span class="block text-[12px] uppercase tracking-[0.2em] text-brass">{{ v.type }}</span>
                <span class="mt-1.5 block font-display text-[28px] transition-colors lg:text-[32px]" :class="active === i ? 'text-ink' : 'text-ink/45'">{{ v.name }}</span>
              </span>
              <span class="hidden text-right text-[13px] text-body/80 sm:block">
                {{ v.hours[0]?.value }}<br><span class="text-body/55">{{ v.location }}</span>
              </span>
              <AppIcon name="arrow" class="shrink-0 transition-all duration-500" :class="active === i ? 'translate-x-0 text-brass opacity-100' : '-translate-x-3 opacity-0'" />
            </NuxtLink>
          </li>
        </ul>
      </div>

      <div class="relative lg:col-span-6 lg:col-start-7">
        <div v-reveal="'clip'" data-reveal="clip" class="relative aspect-[4/5] overflow-hidden bg-sand lg:sticky lg:top-28">
          <div
            v-for="(v, i) in venues"
            :key="v.slug"
            class="absolute inset-0 transition-[opacity,transform] duration-[1100ms] ease-out-soft"
            :class="active === i ? 'scale-100 opacity-100' : 'scale-[1.06] opacity-0'"
          >
            <Pic :name="v.image" :alt="v.name" sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
          <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-8 pt-24 text-white">
            <p class="max-w-sm text-[16px] text-white/85">{{ venues[active]?.short }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
