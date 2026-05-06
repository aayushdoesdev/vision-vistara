<script setup>
import { RouterLink } from 'vue-router';
const year = new Date().getFullYear();
</script>

<template>
  <footer class="bg-ink2 text-ivory border-t border-ivory/10 pt-16 pb-8">
    <div class="max-w-[1400px] mx-auto px-5 md:px-10">

      <div class="grid md:grid-cols-12 gap-10 mb-16">

        <div class="md:col-span-5">
          <div class="flex items-center gap-3 mb-5">
            <div class="w-8 h-8 bg-ivory grid place-items-center">
              <div class="w-3 h-3 border border-ink rotate-45"></div>
            </div>
            <div class="display text-2xl font-medium">Vision Vistara</div>
          </div>

          <p class="display text-2xl md:text-3xl font-light leading-snug max-w-md">
            The Growth Engine for Real Estate Developers — built in Bilaspur, run across Chhattisgarh.
          </p>

          <div class="flex gap-3 mt-8">
            <a href="#" class="w-10 h-10 border border-ivory/20 grid place-items-center hover:border-amber hover:text-amber transition" aria-label="LinkedIn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
            <a href="#" class="w-10 h-10 border border-ivory/20 grid place-items-center hover:border-amber hover:text-amber transition" aria-label="Instagram">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
            <a href="#" class="w-10 h-10 border border-ivory/20 grid place-items-center hover:border-amber hover:text-amber transition" aria-label="WhatsApp">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
            </a>
          </div>
        </div>

        <div class="md:col-span-2">
          <div class="eyebrow text-ivory/50 mb-4">Explore</div>
          <ul class="space-y-2 text-sm">
            <li><RouterLink to="/about" class="hover:text-amber">About</RouterLink></li>
            <li><RouterLink to="/services" class="hover:text-amber">Services</RouterLink></li>
            <li><RouterLink to="/projects" class="hover:text-amber">Projects</RouterLink></li>
            <li><RouterLink to="/builders" class="hover:text-amber">For Builders</RouterLink></li>
            <li><RouterLink to="/contact" class="hover:text-amber">Contact</RouterLink></li>
          </ul>
        </div>

        <div class="md:col-span-2">
          <div class="eyebrow text-ivory/50 mb-4">Mandate</div>
          <ul class="space-y-2 text-sm">
            <li><RouterLink to="/services#mandate" class="hover:text-amber">Mandate Sales</RouterLink></li>
            <li><RouterLink to="/services#marketing" class="hover:text-amber">Project Marketing</RouterLink></li>
            <li><RouterLink to="/services#leads" class="hover:text-amber">Lead Engine</RouterLink></li>
            <li><RouterLink to="/services#cn" class="hover:text-amber">Channel Network</RouterLink></li>
            <li><RouterLink to="/services#data" class="hover:text-amber">Data &amp; Analytics</RouterLink></li>
          </ul>
        </div>

        <div class="md:col-span-3">
          <div class="eyebrow text-ivory/50 mb-4">Office</div>
          <p class="text-sm text-ivory/75 leading-relaxed">
            Vyapar Vihar Road,<br />
            Bilaspur, Chhattisgarh — 495001<br />
            <a class="hover:text-amber" href="mailto:hello@visionvistara.com">hello@visionvistara.com</a>
          </p>
        </div>
      </div>

      <div class="border-t border-ivory/10 pt-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs text-ivory/50">
        <div>© {{ year }} Vision Vistara. All rights reserved.</div>
        <div class="flex gap-6">
          <a href="#" class="hover:text-amber">Privacy</a>
          <a href="#" class="hover:text-amber">Terms</a>
          <a href="#" class="hover:text-amber">RERA Disclosures</a>
        </div>
      </div>
    </div>
  </footer>
</template>
