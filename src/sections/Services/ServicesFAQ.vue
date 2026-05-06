<script setup>
import { ref } from 'vue';
import { RouterLink } from 'vue-router';
import FadeUp from '@/components/FadeUp.vue';

const faqs = [
  {
    q: 'How is mandate different from giving the project to a brokerage?',
    a: 'A brokerage sells units alongside ten other projects in their pipeline. We sell only yours, exclusively, with a single accountable team, a contractual sell-through target, and performance-linked commercials. Brokerage is sourcing. Mandate is ownership.',
  },
  {
    q: 'What size of project does the model work for?',
    a: 'Our sweet spot is 50–500 units, or ₹40 Cr–₹400 Cr in inventory value. Smaller projects we evaluate on a case-by-case basis — the unit economics need to work for both sides.',
  },
  {
    q: 'Do we keep our in-house sales team?',
    a: 'Often, yes. We work alongside an in-house team — they know your product better than anyone. We bring the funnel, the channel network, and the operating system. The in-house closer becomes more productive, not redundant.',
  },
  {
    q: 'How are commercials structured?',
    a: 'A small fixed retainer to cover operating costs, plus a performance fee linked to bookings — typically a percentage on every unit booked, with a kicker on early sell-through. Marketing spend is separate and pre-approved monthly. Two-page MoU. No surprises.',
  },
  {
    q: 'When can we start?',
    a: 'Two weeks from signed MoU. The first 14 days are spent on discovery and dashboard setup. By Week 3, the funnel is live.',
  },
];

const open = ref(0);
const toggle = (i) => { open.value = open.value === i ? -1 : i; };
</script>

<template>
  <section class="grain bg-ivory py-20 md:py-32">
    <div class="max-w-[1400px] mx-auto px-5 md:px-10">

      <div class="grid lg:grid-cols-12 gap-10 mb-12">
        <div class="lg:col-span-3">
          <FadeUp>
            <div class="eyebrow text-amber mb-6">∎ Common questions</div>
          </FadeUp>
        </div>
        <div class="lg:col-span-9">
          <FadeUp :delay="0.1">
            <h2 class="display text-4xl md:text-6xl font-light leading-[1.05]">
              Things builders ask <span class="italic">before they sign.</span>
            </h2>
          </FadeUp>
        </div>
      </div>

      <div class="border-t border-ink/15">
        <FadeUp
          v-for="(item, i) in faqs"
          :key="i"
          as="div"
          :delay="i * 0.05"
          class="border-b border-ink/15"
        >
          <button
            @click="toggle(i)"
            class="w-full flex items-center justify-between py-6 text-left"
          >
            <span class="display text-xl md:text-2xl font-light pr-4">{{ item.q }}</span>
            <span class="text-2xl text-amber mono select-none">{{ open === i ? '−' : '+' }}</span>
          </button>
          <div v-show="open === i" class="pb-6 pr-12 text-ink/75 leading-relaxed">
            {{ item.a }}
          </div>
        </FadeUp>
      </div>

      <FadeUp>
        <div class="mt-12 text-center">
          <RouterLink to="/contact" class="btn-primary px-7 py-4 text-sm tracking-wider">
            Have a different question? Talk to us →
          </RouterLink>
        </div>
      </FadeUp>
    </div>
  </section>
</template>
