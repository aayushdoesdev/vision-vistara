<script setup>
import FadeUp from '@/components/FadeUp.vue';
</script>

<template>
  <section class="bg-ink text-ivory py-20 md:py-28 relative overflow-hidden">
    <div class="max-w-[1400px] mx-auto px-5 md:px-10 relative">
      <div class="grid lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-7">
          <FadeUp>
            <div class="eyebrow text-amber mb-5">∎ The compounding effect</div>
            <h2 class="display text-3xl md:text-5xl font-light leading-[1.1]">
              A 9-month earlier sell-out on a ₹100 Cr project frees roughly ₹6–9 Cr in capital cost — funding most of your next launch.
            </h2>
          </FadeUp>
        </div>
        <div class="lg:col-span-5 grid grid-cols-2 gap-px bg-ivory/15 border border-ivory/15">
          <FadeUp as="div" class="bg-ink p-6">
            <div class="numeral text-4xl text-amber">₹6Cr</div>
            <div class="eyebrow text-ivory/60 mt-2">At 12% cost of capital</div>
          </FadeUp>
          <FadeUp as="div" :delay="0.08" class="bg-ink p-6">
            <div class="numeral text-4xl text-amber">₹9Cr</div>
            <div class="eyebrow text-ivory/60 mt-2">At 18% cost of capital</div>
          </FadeUp>
          <FadeUp as="div" :delay="0.16" class="bg-ink p-6">
            <div class="numeral text-4xl text-amber">+1</div>
            <div class="eyebrow text-ivory/60 mt-2">Earlier next launch</div>
          </FadeUp>
          <FadeUp as="div" :delay="0.24" class="bg-ink p-6">
            <div class="numeral text-4xl text-amber">3x</div>
            <div class="eyebrow text-ivory/60 mt-2">Compounding over 5 years</div>
          </FadeUp>
        </div>
      </div>
    </div>
  </section>
</template>
