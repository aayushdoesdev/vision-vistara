<script setup>
import FadeUp from '@/components/FadeUp.vue';
</script>

<template>
  <section class="bg-ink text-ivory py-20 md:py-32">
    <div class="max-w-[1400px] mx-auto px-5 md:px-10">
      <div class="grid lg:grid-cols-12 gap-12 items-center">
        <div class="lg:col-span-5">
          <FadeUp>
            <div class="aspect-[4/5] arch w-full grid place-items-center">
              <div class="eyebrow text-amber/80">Founder Portrait</div>
            </div>
          </FadeUp>
        </div>

        <div class="lg:col-span-7">
          <FadeUp :delay="0.1">
            <div class="eyebrow text-amber mb-6">∎ The founding story</div>
            <h2 class="display text-3xl md:text-5xl font-light leading-[1.1] mb-8">
              Vision Vistara started in <span class="italic">a builder's site office,</span> not a boardroom.
            </h2>
          </FadeUp>

          <div class="space-y-5 text-ivory/80 leading-relaxed">
            <FadeUp :delay="0.2">
              <p>The founder spent a decade across CRM, performance marketing, and channel sales — first with national real estate firms, later building inventory clearing playbooks for builders in Mumbai and Pune. Through every engagement, the same pattern emerged: the developers with the best products were not the ones selling fastest. The ones selling fastest had simply built a better operating system around their sales floor.</p>
            </FadeUp>
            <FadeUp :delay="0.3">
              <p>That insight came home — literally — to Bilaspur. Chhattisgarh's market was growing fast, but the operating model lagged years behind. Forty different brokers chasing the same buyer. Hoardings without lead capture. Marketing spend with no attribution. Promoters running the sales floor instead of running the company.</p>
            </FadeUp>
            <FadeUp :delay="0.4">
              <p>Vision Vistara was founded to import the playbook home — adapted for Tier-2 ground reality, run by a team that understood both the Mumbai operating standard and the Bilaspur buyer.</p>
            </FadeUp>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
