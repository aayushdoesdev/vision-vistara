<script setup>
import FadeUp from '@/components/FadeUp.vue';

const steps = [
  { n: '01', title: 'Discovery & audit', body: 'Project deep-dive, market positioning, pricing review, sell-through model.', when: 'Week 1–2' },
  { n: '02', title: 'Mandate signing', body: 'Commercials agreed, scope locked, dashboard set up, team allocated.', when: 'Week 3' },
  { n: '03', title: 'Pre-launch build', body: 'Brand & creative, channel partner onboarding, EOI funnel live, micro-events.', when: 'Week 4–13' },
  { n: '04', title: 'Launch & sell-through', body: 'Public launch, performance engine on, weekly reviews, channel leaderboard.', when: 'Month 4–14' },
  { n: '05', title: 'Close-out report', body: 'Final velocity report, channel ranking, learnings, plan for next launch.', when: 'Month 14+' },
];
</script>

<template>
  <section class="bg-ink text-ivory py-20 md:py-28">
    <div class="max-w-[1400px] mx-auto px-5 md:px-10">
      <div class="grid lg:grid-cols-12 gap-10 mb-12">
        <div class="lg:col-span-3">
          <FadeUp>
            <div class="eyebrow text-amber mb-6">∎ The 5-step process</div>
          </FadeUp>
        </div>
        <div class="lg:col-span-9">
          <FadeUp :delay="0.1">
            <h2 class="display text-4xl md:text-6xl font-light leading-[1.05]">
              From signed MoU to last unit booked. <span class="italic">A clear path — no surprises.</span>
            </h2>
          </FadeUp>
        </div>
      </div>

      <div class="grid md:grid-cols-5 gap-px bg-ivory/15 border border-ivory/15">
        <FadeUp
          v-for="(s, i) in steps"
          :key="s.n"
          as="div"
          :delay="i * 0.07"
          class="bg-ink p-7"
        >
          <div class="numeral text-5xl text-amber mb-4">{{ s.n }}</div>
          <h4 class="display text-lg font-medium mb-3">{{ s.title }}</h4>
          <p class="text-sm text-ivory/70 leading-relaxed">{{ s.body }}</p>
          <div class="eyebrow text-ivory/40 mt-4">{{ s.when }}</div>
        </FadeUp>
      </div>
    </div>
  </section>
</template>
