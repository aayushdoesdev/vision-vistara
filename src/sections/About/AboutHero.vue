<script setup>
import FadeUp from '@/components/FadeUp.vue';
</script>

<template>
  <section class="bg-ink text-ivory pt-28 md:pt-36 pb-16 md:pb-24 relative overflow-hidden">
    <div
      class="absolute inset-0 opacity-[0.05]"
      style="background-image:linear-gradient(#F5F1EA 1px, transparent 1px), linear-gradient(90deg, #F5F1EA 1px, transparent 1px); background-size: 80px 80px;"
    ></div>

    <div class="max-w-[1400px] mx-auto px-5 md:px-10 relative">
      <FadeUp>
        <div class="eyebrow text-amber mb-8">∎ 01 — About</div>
      </FadeUp>

      <div class="grid lg:grid-cols-12 gap-8 items-end">
        <div class="lg:col-span-9">
          <FadeUp :delay="0.1">
            <h1 class="display text-4xl sm:text-6xl md:text-7xl lg:text-[88px] leading-[0.95] font-light">
              Built for builders who are
              <span class="italic">tired of selling the way it's always been sold.</span>
            </h1>
          </FadeUp>
        </div>

        <div class="lg:col-span-3 lg:pb-3">
          <FadeUp :delay="0.25">
            <p class="text-ivory/75 text-base leading-relaxed">
              A small senior team running a Tier-1 operating system,
              headquartered where it's actually needed.
            </p>
          </FadeUp>
        </div>
      </div>
    </div>
  </section>
</template>
