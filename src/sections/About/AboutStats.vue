<script setup>
import FadeUp from '@/components/FadeUp.vue';

const stats = [
  { v: '2024', label: 'Year founded' },
  { v: '12+', label: 'Senior practitioners on team', accent: '+' },
  { v: '3', label: 'Cities covered — CG core' },
  { v: '100%', label: 'Mandates on performance commercials', accent: '%' },
];
</script>

<template>
  <section class="bg-ink text-ivory py-20 md:py-28">
    <div class="max-w-[1400px] mx-auto px-5 md:px-10">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
        <FadeUp
          v-for="(s, i) in stats"
          :key="s.label"
          as="div"
          :delay="i * 0.08"
        >
          <div class="numeral text-5xl md:text-7xl text-ivory">{{ s.v }}</div>
          <div class="eyebrow text-ivory/50 mt-3">{{ s.label }}</div>
        </FadeUp>
      </div>
    </div>
  </section>
</template>
