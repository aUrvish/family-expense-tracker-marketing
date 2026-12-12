<template>
  <footer class="mt-12 border-t border-black/8 bg-white">
    <div class="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 gap-10 md:grid-cols-12">
        <!-- Brand & Support -->
        <div class="md:col-span-5">
          <NuxtLink to="/" class="inline-flex items-center gap-2.5 text-ink">
            <img src="/logo.svg" alt="Kapih Expence tracker logo" class="h-9 w-9 shrink-0 object-contain">
            <span class="text-base font-bold tracking-tight">Kapih Expence tracker</span>
          </NuxtLink>

          <p class="mt-3 max-w-sm text-sm leading-relaxed text-ink-muted">
            The whole family’s money, in one calm place. Track shared household expenses, personal spending, and budgets together.
          </p>

          <div class="mt-4 flex items-center gap-2 text-sm">
            <span class="font-semibold text-ink">Support:</span>
            <a
              href="mailto:support@kapihexpence.com"
              class="font-medium text-forest underline decoration-forest/30 underline-offset-4 transition-colors hover:text-forest-hover"
            >
              support@kapihexpence.com
            </a>
          </div>

          <!-- TODO: Re-enable the Google Play download button when the app is ready. -->
          <!-- <div class="mt-5">
            <NuxtLink
              to="/#pricing"
              class="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-forest-hover sm:text-sm"
            >
              <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.335V3.149c0-.517.224-.998.61-1.335zm11.24 11.243l2.63 2.63-9.95 5.667 7.32-8.297zm3.666-2.088l2.587 1.473c.796.453.796 1.663 0 2.116l-2.587 1.473-2.912-2.531 2.912-2.531zM7.53 2.646l9.95 5.667-2.63 2.63-7.32-8.297z" />
              </svg>
              <span>Get it on Google Play</span>
            </NuxtLink>
          </div> -->
        </div>

        <!-- Product Links -->
        <div class="md:col-span-3">
          <h3 class="text-xs font-bold uppercase tracking-wider text-ink">Product</h3>
          <ul class="mt-3.5 space-y-2.5 text-sm text-ink-muted">
            <li><NuxtLink to="/" class="transition-colors hover:text-ink">Home</NuxtLink></li>
            <li><NuxtLink to="/features" class="transition-colors hover:text-ink">Features</NuxtLink></li>
            <li><NuxtLink to="/#pricing" class="transition-colors hover:text-ink">Pricing</NuxtLink></li>
            <!-- TODO: Re-enable Docs and Blog links when those pages are ready. -->
            <!-- <li><NuxtLink to="/docs" class="transition-colors hover:text-ink">Docs</NuxtLink></li> -->
            <!-- <li><NuxtLink to="/blog" class="transition-colors hover:text-ink">Blog</NuxtLink></li> -->
          </ul>
        </div>

        <!-- Legal Pages -->
        <div class="md:col-span-4">
          <h3 class="text-xs font-bold uppercase tracking-wider text-ink">Legal &amp; Compliance</h3>
          <ul class="mt-3.5 space-y-2.5 text-sm text-ink-muted">
            <li>
              <NuxtLink to="/privacy-policy" class="transition-colors hover:text-ink">
                Privacy Policy
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/terms-and-conditions" class="transition-colors hover:text-ink">
                Terms &amp; Conditions
              </NuxtLink>
            </li>
            <!-- TODO: Re-enable the GDPR link when the compliance page is ready. -->
            <!-- <li>
              <NuxtLink to="/gdpr" class="transition-colors hover:text-ink">
                GDPR Compliance
              </NuxtLink>
            </li> -->
          </ul>
        </div>
      </div>

      <!-- Bottom Copyright & Back to Top Bar -->
      <div class="mt-10 flex flex-col items-center justify-between gap-3 border-t border-black/5 pt-6 sm:flex-row">
        <p class="text-xs text-ink-muted">
          © {{ new Date().getFullYear() }} Kapih Expence tracker. All rights reserved.
        </p>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 text-xs font-semibold text-forest transition-colors hover:text-forest-hover"
          @click="scrollToTop"
        >
          <span>Back to top</span>
          <span aria-hidden="true">↑</span>
        </button>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>
