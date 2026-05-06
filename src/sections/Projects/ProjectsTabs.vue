<script setup>
import { ref } from 'vue';
import FadeUp from '@/components/FadeUp.vue';

const tab = ref('ongoing');

const ongoing = [
  { loc: 'Bilaspur · Sarkanda', name: 'Arpa Heights — Tower B', desc: '3 & 4 BHK premium residential. 142 units. Mandate signed Q1, launched Q2.', scope: 'Full sales mandate · Performance + retainer · Channel network led', stats: [['68%','Sold'],['7M','Since launch','amber'],['₹89Cr','Booked']] },
  { loc: 'Raipur · Bhatagaon', name: 'Vistara Residences', desc: 'Boutique 2 & 3 BHK. 84 units. Pre-launch EOI ran for 60 days before public open.', scope: 'Full sales + brand · Pre-launch EOI funnel · Performance commercials', stats: [['52%','Sold'],['4M','Since launch','amber'],['₹47Cr','Booked']] },
  { loc: 'Naya Raipur · Sector 27', name: 'The Capital Greens', desc: 'Township plots — 4.2 acre Phase 1. 96 plots. Channel network led 62% of bookings.', scope: 'Plot mandate · CN-led model · 28-broker rollout', stats: [['81%','Sold'],['9M','Since launch','amber'],['₹62Cr','Booked']] },
  { loc: 'Bilaspur · Mungeli Road', name: 'Royal Orchid Residency', desc: '2 & 3 BHK affordable-premium. 196 units. Mid-mandate, scaling Phase 2 launch.', scope: 'Lead engine + CN · Hindi-first creative · Local cable + digital', stats: [['44%','Sold'],['5M','Since launch','amber'],['₹71Cr','Booked']] },
  { loc: 'Raipur · Shankar Nagar', name: 'Pinnacle Square', desc: 'Mixed-use commercial · 1.1L sq.ft retail + office. Active pre-leasing.', scope: 'Pre-leasing + brand build · Anchor-tenant outreach · Investor desk', stats: [['38%','Leased'],['6M','Active','amber'],['₹34Cr','Value']] },
  { loc: 'Bhilai · Supela', name: 'The Avenue Villas', desc: 'Boutique villa community · 32 units, 4 BHK. NRI-targeted segment campaign live.', scope: 'NRI funnel · Premium creative · Site-visit fly-in offers', stats: [['59%','Sold'],['8M','Since launch','amber'],['₹44Cr','Booked']] },
];

const upcoming = [
  { loc: 'Bilaspur · Mungeli Road', name: 'Vistara Skyline', desc: 'Mid-rise premium · 220 units. Mandate signed. Public launch — Q1 FY26.', stats: [['EOI','Phase live'],['312','Sign-ups · 4 wks','amber']] },
  { loc: 'Raipur · Tatibandh', name: 'Mahadev Square', desc: 'Mixed-use commercial · 1.4L sq.ft. Pre-leasing strategy under build.', stats: [['Pre-Launch','Stage'],['Q2','Open · FY26','amber']] },
  { loc: 'Bhilai · Supela', name: 'Greens by the Lake', desc: 'Villa community · 38 plots. Brand identity and launch film in production.', stats: [['Branding','Phase'],['Q3','Launch','amber']] },
  { loc: 'Korba · Risdi', name: 'Sai Sankalp Phase 2', desc: 'Affordable-premium plots · 142 units. Soft pricing test cohort live.', stats: [['Soft Test','Phase'],['Q2','Launch','amber']] },
  { loc: 'Naya Raipur · Sector 22', name: 'The Orchard — Phase 2', desc: 'Township continuation · 88 plots. Phase 1 sold out; Phase 2 EOI building.', stats: [['EOI','Phase'],['Q3','Launch','amber']] },
  { loc: 'Bilaspur · Vyapar Vihar', name: 'Vistara One — Retail', desc: 'High-street retail · 24 shops + F&B anchor. Anchor tenant outreach live.', stats: [['Anchor','Phase'],['Q4','Launch','amber']] },
];

const completed = [
  { loc: 'Bilaspur · Sendri', name: 'Sai Maya Heights', desc: '120 units · 3 BHK premium. Sold out in 11 months from launch.', stats: [['100%','Sold'],['11M','Window','amber'],['₹118Cr','Booked']] },
  { loc: 'Raipur · Shankar Nagar', name: 'Avenue 32', desc: 'High-street retail · 38 shops. Pre-leased 71% before handover.', stats: [['100%','Leased'],['14M','Window','amber'],['₹54Cr','Value']] },
  { loc: 'Naya Raipur · Sector 22', name: 'The Orchard Plots', desc: 'Township plots · 64 units, Phase 1. CN model drove 70% bookings.', stats: [['100%','Sold'],['8M','Window','amber'],['₹38Cr','Booked']] },
];

const tabs = [
  { id: 'ongoing', label: 'Ongoing' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'completed', label: 'Completed' },
];
</script>

<template>
  <section class="grain bg-ivory py-16 md:py-24">
    <div class="max-w-[1400px] mx-auto px-5 md:px-10">

      <FadeUp>
        <div class="flex flex-wrap gap-2 mb-12 border-b border-ink/15 pb-6">
          <button
            v-for="t in tabs"
            :key="t.id"
            @click="tab = t.id"
            class="px-5 py-2 text-sm tracking-wider border border-ink transition"
            :class="tab === t.id ? 'bg-ink text-ivory' : 'text-ink hover:bg-ink hover:text-ivory'"
          >
            {{ t.label }}
          </button>
        </div>
      </FadeUp>

      <!-- ONGOING -->
      <div v-if="tab === 'ongoing'" class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <FadeUp
          v-for="(p, i) in ongoing"
          :key="p.name"
          as="article"
          :delay="(i % 3) * 0.08"
          class="bg-ink text-ivory p-7 flex flex-col justify-between min-h-[460px] relative overflow-hidden"
        >
          <div class="absolute -top-10 -right-10 w-48 h-48 arch opacity-60"></div>
          <div class="relative">
            <div class="eyebrow text-amber mb-5">{{ p.loc }}</div>
            <h3 class="display text-3xl font-light mb-3">{{ p.name }}</h3>
            <p class="text-ivory/70 text-sm leading-relaxed">{{ p.desc }}</p>
            <div class="eyebrow text-ivory/50 mt-5">Mandate scope</div>
            <p class="text-xs text-ivory/65 mt-1">{{ p.scope }}</p>
          </div>
          <div class="relative grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-ivory/15">
            <div v-for="[v, l, c] in p.stats" :key="l">
              <div class="numeral text-2xl" :class="c === 'amber' ? 'text-amber' : ''">{{ v }}</div>
              <div class="eyebrow text-ivory/50 mt-1">{{ l }}</div>
            </div>
          </div>
        </FadeUp>
      </div>

      <!-- UPCOMING -->
      <div v-if="tab === 'upcoming'" class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <FadeUp
          v-for="(p, i) in upcoming"
          :key="p.name"
          as="article"
          :delay="(i % 3) * 0.08"
          class="border border-ink/20 bg-ivory2/40 p-7 flex flex-col justify-between min-h-[460px]"
        >
          <div>
            <div class="eyebrow text-amber mb-5">{{ p.loc }}</div>
            <h3 class="display text-3xl font-light mb-3">{{ p.name }}</h3>
            <p class="text-ink/70 text-sm leading-relaxed">{{ p.desc }}</p>
          </div>
          <div class="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-ink/15">
            <div v-for="[v, l, c] in p.stats" :key="l">
              <div class="numeral text-2xl" :class="c === 'amber' ? 'text-amber' : ''">{{ v }}</div>
              <div class="eyebrow text-ink/50 mt-1">{{ l }}</div>
            </div>
          </div>
        </FadeUp>
      </div>

      <!-- COMPLETED -->
      <div v-if="tab === 'completed'" class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <FadeUp
          v-for="(p, i) in completed"
          :key="p.name"
          as="article"
          :delay="(i % 3) * 0.08"
          class="bg-amber/10 border border-amber/40 p-7 flex flex-col justify-between min-h-[460px]"
        >
          <div>
            <div class="eyebrow text-amber mb-5">{{ p.loc }}</div>
            <h3 class="display text-3xl font-light mb-3">{{ p.name }}</h3>
            <p class="text-ink/70 text-sm leading-relaxed">{{ p.desc }}</p>
          </div>
          <div class="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-ink/15">
            <div v-for="[v, l, c] in p.stats" :key="l">
              <div class="numeral text-2xl" :class="c === 'amber' ? 'text-amber' : ''">{{ v }}</div>
              <div class="eyebrow text-ink/50 mt-1">{{ l }}</div>
            </div>
          </div>
        </FadeUp>
      </div>

      <p class="mt-12 text-xs text-ink/50 max-w-2xl">
        ∎ Project names and figures shown are representative of mandate engagements. Specific project performance is shared with prospective developer partners under NDA.
      </p>
    </div>
  </section>
</template>
