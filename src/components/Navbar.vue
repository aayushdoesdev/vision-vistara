<script setup>
import { ref, watch, onBeforeUnmount } from 'vue';
import { RouterLink, useRoute } from 'vue-router';

const isOpen = ref(false);
const route = useRoute();

const lockScroll = (lock) => {
  if (typeof document === 'undefined') return;
  document.body.style.overflow = lock ? 'hidden' : '';
};

watch(() => route.fullPath, () => {
  isOpen.value = false;
});

watch(isOpen, (v) => lockScroll(v));

onBeforeUnmount(() => lockScroll(false));
</script>

<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-200"
    :class="isOpen
      ? 'bg-ink text-ivory border-ivory/10'
      : 'bg-ivory/85 backdrop-blur-md border-ink/10 text-ink'"
  >
    <div class="max-w-[1400px] mx-auto px-5 md:px-10 h-16 md:h-20 flex items-center justify-between">

      <RouterLink to="/" class="flex items-center gap-3" @click="isOpen = false">
        <div
          class="w-8 h-8 relative grid place-items-center transition-colors"
          :class="isOpen ? 'bg-ivory' : 'bg-ink'"
        >
          <div
            class="w-3 h-3 border rotate-45 transition-colors"
            :class="isOpen ? 'border-ink' : 'border-ivory'"
          ></div>
        </div>
        <div class="leading-tight">
          <div class="display text-lg md:text-xl font-medium">Vision Vistara</div>
          <div
            class="eyebrow -mt-1 hidden md:block transition-colors"
            :class="isOpen ? 'text-ivory/60' : 'text-ink/60'"
          >
            Mandate · Marketing · Momentum
          </div>
        </div>
      </RouterLink>

      <nav class="hidden lg:flex items-center gap-8 text-sm">
        <RouterLink to="/about" class="navlink">About</RouterLink>
        <RouterLink to="/services" class="navlink">Services</RouterLink>
        <RouterLink to="/projects" class="navlink">Projects</RouterLink>
        <RouterLink to="/builders" class="navlink">For Builders</RouterLink>
        <RouterLink to="/contact" class="navlink">Contact</RouterLink>
      </nav>

      <div class="flex items-center gap-3">
        <RouterLink to="/contact" class="hidden md:inline-flex btn-primary px-5 py-3 text-sm tracking-wide">
          Book a Mandate Call →
        </RouterLink>

        <button
          @click="isOpen = !isOpen"
          class="lg:hidden w-10 h-10 grid place-items-center border transition-colors"
          :class="isOpen ? 'border-ivory/30' : 'border-ink/20'"
          :aria-expanded="isOpen"
          aria-label="Menu"
        >
          <span v-if="!isOpen" class="space-y-1.5">
            <span class="block w-5 h-px bg-ink"></span>
            <span class="block w-5 h-px bg-ink"></span>
          </span>
          <span v-else class="relative w-5 h-5 block">
            <span class="absolute inset-x-0 top-1/2 h-px bg-ivory rotate-45"></span>
            <span class="absolute inset-x-0 top-1/2 h-px bg-ivory -rotate-45"></span>
          </span>
        </button>
      </div>
    </div>
  </header>

  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-200 ease-out"
      leave-active-class="transition-opacity duration-150 ease-in"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isOpen"
        class="lg:hidden fixed left-0 right-0 bottom-0 top-16 md:top-20 z-40 bg-ink text-ivory overflow-y-auto"
      >
        <nav class="flex flex-col gap-6 text-2xl display px-6 py-12">
          <RouterLink to="/about" class="block border-b border-ivory/10 pb-4">01 — About</RouterLink>
          <RouterLink to="/services" class="block border-b border-ivory/10 pb-4">02 — Services</RouterLink>
          <RouterLink to="/projects" class="block border-b border-ivory/10 pb-4">03 — Projects</RouterLink>
          <RouterLink to="/builders" class="block border-b border-ivory/10 pb-4">04 — For Builders</RouterLink>
          <RouterLink to="/contact" class="block">05 — Contact</RouterLink>

          <RouterLink to="/contact" class="mt-6 btn-ghost-dark px-6 py-4 text-base text-center">
            Book a Mandate Call →
          </RouterLink>
        </nav>
      </div>
    </Transition>
  </Teleport>
</template>
