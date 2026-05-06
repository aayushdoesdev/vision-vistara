<script setup>
import FadeUp from '@/components/FadeUp.vue';

const services = [
  {
    n: '01', id: 'mandate',
    title: 'Mandate Sales Model',
    meta: 'Exclusive · Outcome-linked',
    body: [
      "We sign one project. We carry one number — units booked. The developer gets a single accountable team, a co-built sell-through plan, and a transparent dashboard that replaces the WhatsApp chaos of a dozen brokers chasing the same buyer.",
      "Mandate is not a marketing retainer with a sales fee bolted on. It's a structural rewrite of how the project is taken to market — exclusive rights, performance commercials, accountability for sell-through speed.",
    ],
    stats: [
      ['Engagement', '9–18 months'],
      ['Commercial', 'Performance-linked'],
      ['Reporting', 'Weekly · Real-time CRM'],
      ['Project size', '50–500 units'],
    ],
  },
  {
    n: '02', id: 'marketing',
    title: 'Project Marketing',
    meta: 'Digital + Offline · 360°',
    body: [
      "Brand identity, positioning narrative, walkthrough films, OOH plan, hoarding strategy, print, radio, performance ads, content, micro-influencer activations. One creative spine running across every channel — so the project doesn't say one thing on a billboard and a different thing on Instagram.",
      "We run the studio in-house. Creative briefs to final films sit on the same floor as media buying. Iteration cycles compress from weeks to days.",
    ],
    stats: [
      ['Channels', '12+ integrated'],
      ['Owned creative', 'In-house studio'],
      ['Attribution', 'Channel-level'],
      ['Languages', 'Hindi · English'],
    ],
  },
  {
    n: '03', id: 'leads',
    title: 'Lead Generation Engine',
    meta: 'Performance · Always-on',
    body: [
      "Meta & Google performance, intent-based search, retargeting, WhatsApp funnels, micro-events, referral loops. Every lead enters a scoring pipeline, gets qualified within four hours, and lands on a closer with full context.",
      "No leakage. No \"the builder's office didn't call back.\" Every lead is tracked from first click to booking — or to the reason it didn't convert.",
    ],
    stats: [
      ['SLA', '< 4 hr first-touch'],
      ['Lead scoring', '7-factor model'],
      ['CPL benchmarking', 'Weekly'],
      ['Reporting', 'Real-time'],
    ],
  },
  {
    n: '04', id: 'cn',
    title: 'Channel Partner Network',
    meta: 'CN model · Curated',
    body: [
      "A vetted network of brokers across Bilaspur, Raipur, Bhilai, Korba, Naya Raipur — onboarded under transparent commercials, equipped with project decks, and tracked on a live leaderboard.",
      "We pay them faster than anyone else in the market. They sell harder for us in return. The leaderboard creates competition. Quarterly top-performers get a meaningful bonus structure.",
    ],
    stats: [
      ['Network', '28+ active CPs'],
      ['Payout cycle', '7-day commitment'],
      ['Coverage', 'CG + adjacent states'],
      ['Onboarding', 'Vetted, NDA'],
    ],
  },
  {
    n: '05', id: 'data',
    title: 'Data & Analytics',
    meta: 'Decisions on numbers',
    body: [
      "A single dashboard the developer's MD can open at 11pm: lead source mix, CPL, qualified-lead-to-site-visit ratio, site-visit-to-booking conversion, channel partner contribution, inventory by tower / floor / unit-type.",
      "Decisions stop being instinct calls. Pricing, channel mix, media reallocation — every move has a number behind it.",
    ],
    stats: [
      ['Tooling', 'CRM + custom dash'],
      ['Cadence', 'Real-time'],
      ['Access', 'Promoter-level'],
      ['Export', 'Weekly PDF'],
    ],
  },
  {
    n: '06', id: 'launch',
    title: 'Launch Campaign Strategy',
    meta: 'Pre-launch to Phase-2',
    body: [
      "The 90 days before a launch decide whether a project sells in 9 months or 19. We run a structured pre-launch — early-bird sign-ups, soft pricing tests, channel partner onboarding, teaser content, expression-of-interest funnel — so opening day already has bookings on the table.",
      "Soft pricing tests, in particular, save more pricing mistakes than they cost. We've watched ASP decisions move ₹400/sq.ft based on the first 60 EOIs.",
    ],
    stats: [
      ['Pre-launch', '90 days'],
      ['EOI target', '2× inventory'],
      ['Day-1 conversion', 'Pre-loaded'],
      ['Pricing tests', '3 cohorts'],
    ],
  },
];
</script>

<template>
  <section class="bg-ink text-ivory py-16 md:py-24 relative overflow-hidden">
    <div
      class="absolute inset-0 opacity-[0.04]"
      style="background-image:linear-gradient(#F5F1EA 1px, transparent 1px); background-size: 1px 80px;"
    ></div>

    <div class="max-w-[1400px] mx-auto px-5 md:px-10 relative">
      <div class="divide-y divide-ivory/15">
        <FadeUp
          v-for="s in services"
          :key="s.n"
          as="article"
          :id="s.id"
          class="grid md:grid-cols-12 gap-6 md:gap-10 py-10 md:py-14 group hover:bg-ivory/[0.02] transition scroll-mt-24"
        >
          <div class="md:col-span-1 numeral text-3xl md:text-5xl text-amber">{{ s.n }}</div>
          <div class="md:col-span-3">
            <h3 class="display text-3xl md:text-4xl font-light">{{ s.title }}</h3>
            <div class="eyebrow text-ivory/50 mt-3">{{ s.meta }}</div>
          </div>
          <div class="md:col-span-5 text-ivory/80 leading-relaxed space-y-3">
            <p v-for="(p, i) in s.body" :key="i">{{ p }}</p>
          </div>
          <div class="md:col-span-3 space-y-2 text-sm text-ivory/70">
            <div v-for="[k, v] in s.stats" :key="k" class="flex justify-between">
              <span>{{ k }}</span><span class="text-ivory">{{ v }}</span>
            </div>
          </div>
        </FadeUp>
      </div>
    </div>
  </section>
</template>
