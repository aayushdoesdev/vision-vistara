<script setup>
import FadeUp from '@/components/FadeUp.vue';
</script>

<template>
  <section class="bg-ink text-ivory py-20 md:py-32">
    <div class="max-w-[1400px] mx-auto px-5 md:px-10">
      <div class="grid lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-5">
          <FadeUp>
            <div class="aspect-square arch w-full grid place-items-center">
              <span class="display text-amber/70 text-2xl">Case Study</span>
            </div>
          </FadeUp>
        </div>

        <div class="lg:col-span-7">
          <FadeUp :delay="0.1">
            <div class="eyebrow text-amber mb-5">∎ Featured Case Study · Sai Maya Heights</div>
            <h2 class="display text-3xl md:text-5xl font-light leading-[1.1] mb-8">
              A 120-unit premium tower. <span class="italic">11 months to sell-out.</span>
            </h2>
          </FadeUp>

          <div class="space-y-5 text-ivory/80 leading-relaxed">
            <FadeUp :delay="0.2"><p>The developer had launched 6 months prior and was sitting at 22% inventory cleared. The product was right. The pricing was right. The selling system was the bottleneck. Vision Vistara took mandate in Month 7.</p></FadeUp>
            <FadeUp :delay="0.3"><p>We rebuilt the funnel: replaced the broker spaghetti with a 14-CP curated network paid in 7 days, ran a pricing test that pushed ASP up 4% on top floors, rebuilt creative around lifestyle + connectivity rather than amenities, and launched a 60-day site-visit-incentive campaign.</p></FadeUp>
            <FadeUp :delay="0.4"><p>By Month 11, the tower was sold out. The developer ran the same playbook on Phase 2.</p></FadeUp>
          </div>

          <FadeUp :delay="0.45">
            <div class="grid grid-cols-3 gap-6 mt-10 pt-8 border-t border-ivory/15">
              <div><div class="numeral text-3xl text-amber">+78%</div><div class="eyebrow text-ivory/50 mt-2">Sell-through<br/>delta</div></div>
              <div><div class="numeral text-3xl text-amber">11M</div><div class="eyebrow text-ivory/50 mt-2">From mandate<br/>to last unit</div></div>
              <div><div class="numeral text-3xl text-amber">₹118Cr</div><div class="eyebrow text-ivory/50 mt-2">Booked<br/>value</div></div>
            </div>
          </FadeUp>
        </div>
      </div>
    </div>
  </section>
</template>
