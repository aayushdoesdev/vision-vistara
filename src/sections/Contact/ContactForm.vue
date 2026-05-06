<script setup>
import { reactive, ref } from 'vue';
import FadeUp from '@/components/FadeUp.vue';

const form = reactive({
  name: '',
  company: '',
  email: '',
  phone: '',
  type: 'Builder / Developer',
  message: '',
});

const sent = ref(false);

const submit = () => {
  sent.value = true;
  setTimeout(() => { sent.value = false; }, 4000);
  Object.assign(form, { name: '', company: '', email: '', phone: '', type: 'Builder / Developer', message: '' });
};
</script>

<template>
  <section class="bg-ink text-ivory py-16 md:py-28 relative overflow-hidden">
    <div
      class="absolute inset-0 opacity-[0.04]"
      style="background-image:linear-gradient(#F5F1EA 1px, transparent 1px), linear-gradient(90deg, #F5F1EA 1px, transparent 1px); background-size: 80px 80px;"
    ></div>

    <div class="max-w-[1400px] mx-auto px-5 md:px-10 relative">
      <div class="grid lg:grid-cols-12 gap-12">

        <FadeUp as="form" @submit.prevent="submit" class="lg:col-span-7 space-y-6">
          <div class="grid md:grid-cols-2 gap-6">
            <div>
              <label class="eyebrow text-ivory/50 block mb-1">Your name</label>
              <input v-model="form.name" type="text" required placeholder="Full name" class="field field-dark"/>
            </div>
            <div>
              <label class="eyebrow text-ivory/50 block mb-1">Company / Project</label>
              <input v-model="form.company" type="text" placeholder="Builder firm or project name" class="field field-dark"/>
            </div>
          </div>
          <div class="grid md:grid-cols-2 gap-6">
            <div>
              <label class="eyebrow text-ivory/50 block mb-1">Email</label>
              <input v-model="form.email" type="email" required placeholder="you@firm.com" class="field field-dark"/>
            </div>
            <div>
              <label class="eyebrow text-ivory/50 block mb-1">Phone</label>
              <input v-model="form.phone" type="tel" required placeholder="+91" class="field field-dark"/>
            </div>
          </div>
          <div>
            <label class="eyebrow text-ivory/50 block mb-1">I am a…</label>
            <select v-model="form.type" class="field field-dark bg-ink">
              <option>Builder / Developer</option>
              <option>Investor</option>
              <option>Channel Partner / Broker</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label class="eyebrow text-ivory/50 block mb-1">What are we solving?</label>
            <textarea v-model="form.message" rows="4" placeholder="Project size, location, current sales position, timeline" class="field field-dark"></textarea>
          </div>

          <div class="pt-4 flex flex-col sm:flex-row sm:items-center gap-4">
            <button type="submit" class="btn-ghost-dark px-8 py-4 text-sm tracking-wider">
              Request a Mandate Conversation →
            </button>
            <span v-if="sent" class="text-amber text-sm">Thank you. Our team will be in touch within 24 hours.</span>
            <span v-else class="text-ivory/50 text-sm">We respond within 24 hours.</span>
          </div>
        </FadeUp>

        <FadeUp as="aside" :delay="0.15" class="lg:col-span-5 space-y-12">
          <div>
            <div class="eyebrow text-amber mb-4">Headquarters</div>
            <h3 class="display text-2xl md:text-3xl font-light mb-3">Bilaspur, Chhattisgarh</h3>
            <p class="text-ivory/70 leading-relaxed">
              Vision Vistara — Mandate Office <br/>
              Vyapar Vihar Road, Bilaspur <br/>
              Chhattisgarh — 495001
            </p>
          </div>

          <div>
            <div class="eyebrow text-amber mb-4">Branch</div>
            <h3 class="display text-2xl md:text-3xl font-light mb-3">Raipur</h3>
            <p class="text-ivory/70 leading-relaxed">
              Shankar Nagar, Raipur <br/>
              Chhattisgarh — 492007
            </p>
          </div>

          <div class="border-t border-ivory/15 pt-8 space-y-2">
            <div class="flex justify-between"><span class="eyebrow text-ivory/50">Email</span><a class="hover:text-amber" href="mailto:hello@visionvistara.com">hello@visionvistara.com</a></div>
            <div class="flex justify-between"><span class="eyebrow text-ivory/50">Builders</span><a class="hover:text-amber" href="mailto:mandate@visionvistara.com">mandate@visionvistara.com</a></div>
            <div class="flex justify-between"><span class="eyebrow text-ivory/50">Phone</span><a class="hover:text-amber" href="tel:+91">+91 · on request</a></div>
            <div class="flex justify-between"><span class="eyebrow text-ivory/50">Hours</span><span>Mon–Sat · 10:00–19:00</span></div>
          </div>

          <a href="#" class="block bg-amber text-ink p-7 hover:bg-amber2 hover:text-ivory transition">
            <div class="eyebrow mb-3">Builder Hotline</div>
            <div class="display text-2xl font-medium">If you're launching in the next 90 days — call us first.</div>
            <div class="mt-3 text-sm">→ Same-day response. NDA-first conversation.</div>
          </a>
        </FadeUp>
      </div>
    </div>
  </section>
</template>
