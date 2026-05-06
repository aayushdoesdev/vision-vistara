<script setup>
import { RouterLink } from 'vue-router';
import FadeUp from '@/components/FadeUp.vue';

const items = [
  { n: '01', title: 'Mandate Sales Model', meta: 'Exclusive · Outcome-linked', hash: 'mandate' },
  { n: '02', title: 'Project Marketing', meta: 'Digital + Offline · 360°', hash: 'marketing' },
  { n: '03', title: 'Lead Generation Engine', meta: 'Performance · Always-on', hash: 'leads' },
  { n: '04', title: 'Channel Partner Network', meta: 'Curated · 28+ CPs', hash: 'cn' },
  { n: '05', title: 'Data & Analytics', meta: 'Decision-first', hash: 'data' },
  { n: '06', title: 'Launch Campaign Strategy', meta: 'Pre-launch → Phase-2', hash: 'launch' },
];
</script>

<template>
  <section class="bg-ink text-ivory py-20 md:py-28 relative overflow-hidden">
    <div
      class="absolute inset-0 opacity-[0.04]"
      style="background-image:linear-gradient(#F5F1EA 1px, transparent 1px); background-size: 1px 80px;"
    ></div>

    <div class="max-w-[1400px] mx-auto px-5 md:px-10 relative">
      <div class="grid lg:grid-cols-12 gap-10 mb-12">
        <div class="lg:col-span-3">
          <FadeUp>
            <div class="eyebrow text-amber mb-6">∎ The operating system</div>
          </FadeUp>
        </div>
        <div class="lg:col-span-9">
          <FadeUp :delay="0.1">
            <h2 class="display text-4xl md:text-6xl font-light leading-[1.05]">
              Six parts. <span class="italic">One sell-through plan.</span>
            </h2>
          </FadeUp>
        </div>
      </div>

      <div class="divide-y divide-ivory/15">
        <FadeUp
          v-for="(s, i) in items"
          :key="s.n"
          as="article"
          :delay="i * 0.05"
          class="grid md:grid-cols-12 gap-6 md:gap-10 py-8 md:py-10 group hover:bg-ivory/[0.02] transition"
        >
          <div class="md:col-span-1 numeral text-3xl md:text-5xl text-amber">{{ s.n }}</div>
          <div class="md:col-span-5">
            <h3 class="display text-2xl md:text-3xl font-light">{{ s.title }}</h3>
            <div class="eyebrow text-ivory/50 mt-3">{{ s.meta }}</div>
          </div>
          <div class="md:col-span-6 flex md:justify-end items-center">
            <RouterLink
              :to="`/services#${s.hash}`"
              class="eyebrow text-ivory hover:text-amber transition"
            >
              → Read more
            </RouterLink>
          </div>
        </FadeUp>
      </div>
    </div>
  </section>
</template>
