<script setup>
import { RouterLink } from 'vue-router';
import FadeUp from '@/components/FadeUp.vue';
</script>

<template>
  <section class="grain bg-ivory py-20 md:py-32">
    <div class="max-w-[1400px] mx-auto px-5 md:px-10">
      <FadeUp>
        <div class="bg-ink text-ivory p-10 md:p-16 grid lg:grid-cols-12 gap-10 items-center relative overflow-hidden">
          <div class="absolute -top-20 -right-20 w-96 h-96 arch opacity-50"></div>
          <div class="lg:col-span-8 relative">
            <div class="eyebrow text-amber mb-5">∎ Ready to talk?</div>
            <h2 class="display text-3xl md:text-5xl font-light leading-[1.1]">
              We take a maximum of <span class="italic">three new mandates per quarter.</span>
            </h2>
            <p class="mt-5 text-ivory/70 max-w-2xl">
              If you're launching in the next 90 days — call us first. NDA-first conversation.
              Same-day response.
            </p>
          </div>
          <div class="lg:col-span-4 flex flex-col gap-3 relative">
            <RouterLink to="/contact" class="btn-ghost-dark px-7 py-4 text-sm tracking-wider text-center">
              Book Mandate Call →
            </RouterLink>
            <RouterLink to="/builders" class="text-ivory/70 hover:text-amber text-center text-sm eyebrow">
              See the math →
            </RouterLink>
          </div>
        </div>
      </FadeUp>
    </div>
  </section>
</template>
