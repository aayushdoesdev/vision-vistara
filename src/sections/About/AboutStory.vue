<script setup>
import FadeUp from '@/components/FadeUp.vue';
</script>

<template>
  <section class="grain bg-ivory py-20 md:py-32">
    <div class="max-w-[1400px] mx-auto px-5 md:px-10">

      <div class="grid lg:grid-cols-12 gap-12 mb-24">
        <div class="lg:col-span-7 space-y-6 text-base md:text-lg leading-relaxed text-ink/80">
          <FadeUp>
            <p>
              Vision Vistara was built on a simple, uncomfortable observation: in Chhattisgarh, builders are excellent at building.
              They are average at selling. The state is launching townships, malls, premium residential, mixed-use — but the sales engine
              behind most of these projects is a patchwork of in-house teams, scattered brokers, and bolt-on agencies.
              Inventory clears slowly. Capital stays locked. Next launches get delayed.
            </p>
          </FadeUp>
          <FadeUp :delay="0.1">
            <p>
              We exist to fix that gap with one operating model — the
              <em class="display italic text-ink">mandate</em>. We take exclusive sales and marketing rights for a project. We own the funnel
              from launch strategy to last unit booked. We bring tech, data, channel depth, and a small senior team that treats the developer's
              P&amp;L as our own.
            </p>
          </FadeUp>
          <FadeUp :delay="0.2">
            <p>
              We are not a brokerage. We are not a creative agency. We are the growth engine that real estate developers in Tier-2 India have been
              hiring out of Mumbai and Bengaluru — finally, headquartered here.
            </p>
          </FadeUp>
        </div>

        <div class="lg:col-span-5">
          <FadeUp :delay="0.15">
            <div class="bg-ink text-ivory p-8 md:p-10 relative overflow-hidden">
              <div class="absolute top-0 right-0 w-24 h-24 arch opacity-60"></div>
              <div class="eyebrow text-amber mb-8 relative">Founder Note</div>
              <p class="display text-2xl md:text-3xl font-light leading-snug mb-8 relative">
                "I spent a decade watching great projects sell at half the speed they deserved.
                The buyers existed. The product was right. The selling system was broken."
              </p>
              <div class="flex items-center gap-4 pt-6 border-t border-ivory/15 relative">
                <div class="w-12 h-12 rounded-full arch grid place-items-center">
                  <span class="display text-amber text-xl">V</span>
                </div>
                <div>
                  <div class="text-ivory font-medium">Founder &amp; Managing Partner</div>
                  <div class="eyebrow text-ivory/50 mt-1">Vision Vistara · Bilaspur</div>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>

      <div class="grid md:grid-cols-3 gap-px bg-ink/15 border border-ink/15">
        <FadeUp as="div" class="bg-ivory p-8 md:p-10">
          <div class="eyebrow text-amber mb-6">Mission</div>
          <h3 class="display text-2xl md:text-3xl font-light leading-snug">
            To make sell-through speed the most important number in every developer's quarterly review.
          </h3>
        </FadeUp>
        <FadeUp as="div" :delay="0.1" class="bg-ivory p-8 md:p-10">
          <div class="eyebrow text-amber mb-6">Vision</div>
          <h3 class="display text-2xl md:text-3xl font-light leading-snug">
            To become Central India's category-defining sales &amp; marketing mandate firm — by 2030, the default partner from Bilaspur to Indore.
          </h3>
        </FadeUp>
        <FadeUp as="div" :delay="0.2" class="bg-ivory p-8 md:p-10">
          <div class="eyebrow text-amber mb-6">Why we exist</div>
          <h3 class="display text-2xl md:text-3xl font-light leading-snug">
            Because Tier-2 India deserves the same operating rigour Tier-1 builders take for granted.
          </h3>
        </FadeUp>
      </div>
    </div>
  </section>
</template>
