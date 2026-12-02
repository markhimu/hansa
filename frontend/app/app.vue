<script setup lang="ts">
import { hotel } from '~/data/site'

// Hotel structured data for search engines.
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Hotel',
      name: hotel.fullName,
      url: 'https://hansa.com.bd/',
      image: 'https://hansa.com.bd/images/pool-day.webp',
      telephone: '+880255080501',
      email: hotel.email,
      starRating: { '@type': 'Rating', ratingValue: '4' },
      numberOfRooms: 76,
      address: {
        '@type': 'PostalAddress',
        streetAddress: hotel.address.line1,
        addressLocality: 'Uttara, Dhaka',
        postalCode: '1230',
        addressCountry: 'BD',
      },
      geo: { '@type': 'GeoCoordinates', latitude: hotel.geo.lat, longitude: hotel.geo.lng },
      amenityFeature: ['Rooftop swimming pool', 'Spa', 'Fitness centre', 'Bar', 'Restaurant', 'Free Wi-Fi', 'Airport proximity']
        .map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
      parentOrganization: { '@type': 'Organization', name: hotel.owner },
      sameAs: hotel.social.map((s) => s.href),
    }),
  }],
})
</script>

<template>
  <div>
    <Preloader />
    <SiteHeader />
    <main>
      <NuxtPage />
    </main>
    <SiteFooter />
    <MobileActions />
    <LightboxViewer />
  </div>
</template>
