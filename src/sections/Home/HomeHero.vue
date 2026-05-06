<script setup>
import { RouterLink } from 'vue-router';
import FadeUp from '@/components/FadeUp.vue';
</script>

<template>
  <section class="bg-ink text-ivory pt-28 md:pt-36 pb-20 md:pb-32 relative overflow-hidden">
    <div
      class="absolute inset-0 opacity-[0.05]"
      style="background-image:linear-gradient(#F5F1EA 1px, transparent 1px), linear-gradient(90deg, #F5F1EA 1px, transparent 1px); background-size: 80px 80px;"
    ></div>

    <div class="max-w-[1400px] mx-auto px-5 md:px-10 relative">
      <FadeUp>
        <div class="eyebrow text-amber mb-8">∎ 00 — Vision Vistara</div>
      </FadeUp>

      <div class="grid lg:grid-cols-12 gap-8 items-end">
        <div class="lg:col-span-9">
          <FadeUp :delay="0.1">
            <h1 class="display text-4xl sm:text-6xl md:text-7xl lg:text-[96px] leading-[0.95] font-light">
              The growth engine for builders who'd rather
              <span class="italic">sell out than sit still.</span>
            </h1>
          </FadeUp>
        </div>

        <div class="lg:col-span-3 lg:pb-3">
          <FadeUp :delay="0.25">
            <p class="text-ivory/75 text-base leading-relaxed">
              An exclusive sales &amp; marketing mandate for one project at a time —
              built in Bilaspur, run across Chhattisgarh.
            </p>
          </FadeUp>
        </div>
      </div>

      <FadeUp :delay="0.4">
        <div class="mt-14 flex flex-col sm:flex-row gap-4">
          <RouterLink to="/contact" class="btn-primary px-7 py-4 text-sm tracking-wider bg-amber hover:bg-amber2 border-amber">
            Book a Mandate Call →
          </RouterLink>
          <RouterLink to="/services" class="btn-ghost-dark px-7 py-4 text-sm tracking-wider">
            See the operating system
          </RouterLink>
        </div>
      </FadeUp>

      <FadeUp :delay="0.55">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 mt-20 pt-10 border-t border-ivory/15">
          <div>
            <div class="numeral text-3xl md:text-5xl text-ivory">2024</div>
            <div class="eyebrow text-ivory/50 mt-2">Year founded</div>
          </div>
          <div>
            <div class="numeral text-3xl md:text-5xl text-ivory">12<span class="text-amber">+</span></div>
            <div class="eyebrow text-ivory/50 mt-2">Senior practitioners</div>
          </div>
          <div>
            <div class="numeral text-3xl md:text-5xl text-ivory">28<span class="text-amber">+</span></div>
            <div class="eyebrow text-ivory/50 mt-2">Channel partners</div>
          </div>
          <div>
            <div class="numeral text-3xl md:text-5xl text-ivory">100<span class="text-amber">%</span></div>
            <div class="eyebrow text-ivory/50 mt-2">Mandates on performance</div>
          </div>
        </div>
      </FadeUp>
    </div>
  </section>
</template>
