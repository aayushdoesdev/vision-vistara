<script setup>
import FadeUp from '@/components/FadeUp.vue';

const oldWay = [
  'Multiple brokers chasing the same buyer',
  'No accountability for sell-through speed',
  'In-house team carries fixed monthly cost',
  'Marketing spend with no attribution',
  'Promoter ends up running the sales floor',
  'Capital locked in unsold inventory for 18–36 months',
];

const newWay = [
  'One exclusive partner. One accountable team.',
  'One number that matters: sell-through speed.',
  'Variable cost — performance-linked.',
  'Channel-level attribution on every rupee spent.',
  'Promoter focuses on building the next project.',
  'Capital free 9–14 months sooner. Compounding wins.',
];
</script>

<template>
  <section class="grain bg-ivory py-20 md:py-28">
    <div class="max-w-[1400px] mx-auto px-5 md:px-10">

      <div class="grid lg:grid-cols-12 gap-10 mb-16">
        <div class="lg:col-span-3">
          <FadeUp>
            <div class="eyebrow text-amber mb-6">∎ The two ways to sell a project</div>
          </FadeUp>
        </div>
        <div class="lg:col-span-9">
          <FadeUp :delay="0.1">
            <h2 class="display text-4xl md:text-6xl font-light leading-[1.05]">
              One leaves capital locked. <span class="italic">The other frees your next launch.</span>
            </h2>
          </FadeUp>
        </div>
      </div>

      <div class="grid md:grid-cols-2 gap-px bg-ink/15 border border-ink/15">
        <FadeUp as="div" class="bg-ivory2/50 p-8 md:p-10">
          <div class="eyebrow text-ink/50 mb-5">The old way</div>
          <h3 class="display text-3xl font-light mb-6">Traditional brokerage</h3>
          <ul class="space-y-3 text-ink/75">
            <li v-for="i in oldWay" :key="i" class="flex gap-3">
              <span class="text-ink/40 mono">—</span>{{ i }}
            </li>
          </ul>
        </FadeUp>
        <FadeUp as="div" :delay="0.15" class="bg-ink text-ivory p-8 md:p-10 relative overflow-hidden">
          <div class="absolute -top-10 -right-10 w-48 h-48 arch opacity-50"></div>
          <div class="eyebrow text-amber mb-5 relative">The Vision Vistara way</div>
          <h3 class="display text-3xl font-light mb-6 relative">Mandate model</h3>
          <ul class="space-y-3 text-ivory/85 relative">
            <li v-for="i in newWay" :key="i" class="flex gap-3">
              <span class="text-amber mono">+</span>{{ i }}
            </li>
          </ul>
        </FadeUp>
      </div>
    </div>
  </section>
</template>
