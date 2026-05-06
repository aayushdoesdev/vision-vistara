<script setup>
import { RouterLink } from 'vue-router';
import FadeUp from '@/components/FadeUp.vue';

const cards = [
  {
    eyebrow: 'For Builders',
    title: 'Launching in 90 days?',
    body: 'Talk to us first. We take on three new mandates per quarter.',
    cta: '→ Builder case',
    to: '/builders',
  },
  {
    eyebrow: 'For Investors',
    title: 'Curated CG inventory.',
    body: 'RERA-clean projects across Bilaspur, Raipur, Naya Raipur. One desk, one shortlist.',
    cta: '→ Get the shortlist',
    to: '/contact',
  },
  {
    eyebrow: 'For Channel Partners',
    title: 'Join the network.',
    body: 'Vetted CPs only. Mandate inventory, transparent commercials, 7-day payouts.',
    cta: '→ Apply to join',
    to: '/contact',
  },
];
</script>

<template>
  <section class="grain bg-ivory py-16 md:py-24">
    <div class="max-w-[1400px] mx-auto px-5 md:px-10">
      <div class="grid md:grid-cols-3 gap-px bg-ink/15 border border-ink/15">
        <FadeUp
          v-for="(c, i) in cards"
          :key="c.title"
          as="div"
          :delay="i * 0.08"
          class="bg-ivory p-8"
        >
          <div class="eyebrow text-amber mb-4">{{ c.eyebrow }}</div>
          <h4 class="display text-2xl font-light mb-3">{{ c.title }}</h4>
          <p class="text-sm text-ink/70 mb-5">{{ c.body }}</p>
          <RouterLink :to="c.to" class="text-sm eyebrow text-ink hover:text-amber transition">
            {{ c.cta }}
          </RouterLink>
        </FadeUp>
      </div>
    </div>
  </section>
</template>
