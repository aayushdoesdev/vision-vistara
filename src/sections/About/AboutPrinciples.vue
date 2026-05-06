<script setup>
import FadeUp from '@/components/FadeUp.vue';

const principles = [
  { n: '01', title: 'Outcomes over activity', body: "We don't bill by the number of campaigns we run. We bill by units booked." },
  { n: '02', title: 'One mandate at a time, per micro-market', body: "No conflicts of interest. Your competitor isn't on our roster." },
  { n: '03', title: 'Data before debate', body: 'Every weekly review opens with the dashboard. Opinions follow numbers.' },
  { n: '04', title: 'Channel partners first', body: 'We pay CPs in 7 days. They sell us first because we treat them best.' },
  { n: '05', title: 'Transparent commercials', body: 'No hidden retainers. No padded media. The MoU fits on two pages.' },
  { n: '06', title: 'Senior team, not junior reps', body: 'Your account is run by people who have closed inventory before.' },
];
</script>

<template>
  <section class="grain bg-ivory py-20 md:py-32">
    <div class="max-w-[1400px] mx-auto px-5 md:px-10">
      <div class="grid lg:grid-cols-12 gap-10 mb-12">
        <div class="lg:col-span-3">
          <FadeUp>
            <div class="eyebrow text-amber mb-6">∎ How we work</div>
          </FadeUp>
        </div>
        <div class="lg:col-span-9">
          <FadeUp :delay="0.1">
            <h2 class="display text-4xl md:text-6xl font-light leading-[1.05]">
              Six principles. <span class="italic">No exceptions.</span>
            </h2>
          </FadeUp>
        </div>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-ink/15 border border-ink/15">
        <FadeUp
          v-for="(p, i) in principles"
          :key="p.n"
          as="div"
          :delay="(i % 3) * 0.08"
          class="bg-ivory p-8"
        >
          <div class="numeral text-4xl text-amber mb-4">{{ p.n }}</div>
          <h4 class="display text-lg font-medium mb-2">{{ p.title }}</h4>
          <p class="text-sm text-ink/70 leading-relaxed">{{ p.body }}</p>
        </FadeUp>
      </div>
    </div>
  </section>
</template>
