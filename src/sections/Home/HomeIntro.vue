<script setup>
import FadeUp from '@/components/FadeUp.vue';
</script>

<template>
  <section class="grain bg-ivory py-20 md:py-32">
    <div class="max-w-[1400px] mx-auto px-5 md:px-10">
      <div class="grid lg:grid-cols-12 gap-10 mb-12">
        <div class="lg:col-span-3">
          <FadeUp>
            <div class="eyebrow text-amber mb-6">∎ Why we exist</div>
          </FadeUp>
        </div>
        <div class="lg:col-span-9">
          <FadeUp :delay="0.1">
            <h2 class="display text-4xl md:text-6xl font-light leading-[1.05]">
              Tier-2 builders deserve the same operating rigour
              <span class="italic">Tier-1 firms take for granted.</span>
            </h2>
          </FadeUp>
        </div>
      </div>

      <div class="grid md:grid-cols-3 gap-px bg-ink/15 border border-ink/15 mt-16">
        <FadeUp as="div" class="bg-ivory p-8 md:p-10">
          <div class="numeral text-4xl text-amber mb-5">01</div>
          <h3 class="display text-2xl font-light mb-3 leading-snug">One project. One team. One number.</h3>
          <p class="text-sm text-ink/70 leading-relaxed">Exclusive mandate. Performance commercials. Sell-through speed is the only KPI we report against.</p>
        </FadeUp>
        <FadeUp as="div" :delay="0.1" class="bg-ivory p-8 md:p-10">
          <div class="numeral text-4xl text-amber mb-5">02</div>
          <h3 class="display text-2xl font-light mb-3 leading-snug">In-house creative + media + sales floor.</h3>
          <p class="text-sm text-ink/70 leading-relaxed">Brief-to-billboard sits on the same floor as the closer dialing the buyer. Iteration in days, not weeks.</p>
        </FadeUp>
        <FadeUp as="div" :delay="0.2" class="bg-ivory p-8 md:p-10">
          <div class="numeral text-4xl text-amber mb-5">03</div>
          <h3 class="display text-2xl font-light mb-3 leading-snug">Dashboard the MD opens at 11pm.</h3>
          <p class="text-sm text-ink/70 leading-relaxed">Lead source mix, CPL, qualified-to-visit ratio, channel partner contribution — all on one screen, real-time.</p>
        </FadeUp>
      </div>
    </div>
  </section>
</template>
