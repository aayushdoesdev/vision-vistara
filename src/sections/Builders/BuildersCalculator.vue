<script setup>
import { ref, computed } from 'vue';
import { RouterLink } from 'vue-router';
import FadeUp from '@/components/FadeUp.vue';

const inv = ref(100);
const months = ref(24);
const cost = ref(12);

const baselineFraction = 0.45;
const minMonths = 8;

const projected = computed(() => Math.max(minMonths, Math.round(months.value * baselineFraction * 10) / 10));
const monthsSaved = computed(() => Math.max(0, Math.round((months.value - projected.value) * 10) / 10));
const capitalSaved = computed(() => {
  const value = (inv.value * (cost.value / 100) * (monthsSaved.value / 12));
  return Math.round(value * 10) / 10;
});
</script>

<template>
  <section class="grain bg-ivory py-20 md:py-32">
    <div class="max-w-[1400px] mx-auto px-5 md:px-10">

      <div class="grid lg:grid-cols-12 gap-10 mb-12">
        <div class="lg:col-span-3">
          <FadeUp>
            <div class="eyebrow text-amber mb-6">∎ Mandate Math</div>
          </FadeUp>
        </div>
        <div class="lg:col-span-9">
          <FadeUp :delay="0.1">
            <h2 class="display text-4xl md:text-6xl font-light leading-[1.05]">
              Run the numbers on <span class="italic">your own project.</span>
            </h2>
            <p class="mt-5 text-ink/70 max-w-2xl">
              A quick-and-dirty estimate of how much capital a faster sell-through frees up.
              We'll send a detailed model after a 30-minute call.
            </p>
          </FadeUp>
        </div>
      </div>

      <FadeUp>
        <div class="grid lg:grid-cols-12 gap-10 items-start border border-ink p-8 md:p-12">
          <form @submit.prevent class="lg:col-span-7 space-y-8">
            <div>
              <label class="eyebrow text-ink/60 block mb-2">Total inventory value (₹ Cr)</label>
              <input v-model.number="inv" type="range" min="20" max="500" class="w-full accent-ink"/>
              <div class="flex justify-between mono text-sm text-ink/60 mt-1">
                <span>₹20 Cr</span><span>₹{{ inv }} Cr</span><span>₹500 Cr</span>
              </div>
            </div>

            <div>
              <label class="eyebrow text-ink/60 block mb-2">Estimated current sell-out (months)</label>
              <input v-model.number="months" type="range" min="9" max="36" class="w-full accent-ink"/>
              <div class="flex justify-between mono text-sm text-ink/60 mt-1">
                <span>9 mo</span><span>{{ months }} mo</span><span>36 mo</span>
              </div>
            </div>

            <div>
              <label class="eyebrow text-ink/60 block mb-2">Cost of capital (% per annum)</label>
              <input v-model.number="cost" type="range" min="8" max="18" step="0.5" class="w-full accent-ink"/>
              <div class="flex justify-between mono text-sm text-ink/60 mt-1">
                <span>8%</span><span>{{ cost }}%</span><span>18%</span>
              </div>
            </div>

            <p class="text-xs text-ink/50 leading-relaxed">
              ∎ Model assumes Vision Vistara mandates close at ~45% of typical baseline timeline (capped at 8 months minimum).
              Actual results vary by project, segment, and market.
            </p>
          </form>

          <div class="lg:col-span-5 bg-ink text-ivory p-8 md:p-10 relative overflow-hidden">
            <div class="absolute -top-10 -right-10 w-48 h-48 arch opacity-60"></div>
            <div class="eyebrow text-amber mb-6 relative">Estimated outcome</div>
            <div class="relative space-y-8">
              <div>
                <div class="numeral text-6xl md:text-7xl text-ivory">{{ monthsSaved }}</div>
                <div class="eyebrow text-ivory/60 mt-2">Months saved on sell-out</div>
              </div>
              <div>
                <div class="numeral text-6xl md:text-7xl text-amber">
                  ₹{{ capitalSaved }}<span class="text-3xl ml-1">Cr</span>
                </div>
                <div class="eyebrow text-ivory/60 mt-2">Capital cost saved &amp; freed</div>
              </div>
            </div>
            <RouterLink to="/contact" class="block btn-ghost-dark px-6 py-4 text-sm tracking-wider text-center mt-10 relative">
              Get the detailed model →
            </RouterLink>
          </div>
        </div>
      </FadeUp>
    </div>
  </section>
</template>
