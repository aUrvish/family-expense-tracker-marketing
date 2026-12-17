<template>
  <footer class="bg-[#0F1F1A] font-['Inter',system-ui,sans-serif] leading-[normal] text-white">
    <div class="mx-auto box-border max-w-[1200px] px-5 pt-14 pb-10 sm:px-8 sm:pt-16 sm:pb-12 min-[1001px]:px-10 min-[1001px]:pt-[72px]">
      <div class="grid grid-cols-1 gap-10 min-[1001px]:grid-cols-12 min-[1001px]:gap-8">
        <!-- Brand & Support -->
        <div class="min-[1001px]:col-span-5">
          <NuxtLink
            to="/"
            class="inline-flex items-center gap-[10px] text-[26px] font-extrabold tracking-[-0.04em] text-white no-underline"
          >
            <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
              <rect x="3" y="9" width="34" height="26" rx="8" fill="#2C5A4D" />
              <rect x="9" y="4" width="16" height="9" rx="4" fill="#C9553F" />
              <circle cx="29" cy="22" r="3.2" fill="#fff" />
            </svg>
            <span>Kapih</span>
          </NuxtLink>

          <p class="mt-4 max-w-[360px] text-[15px] leading-[1.65] text-white/70">
            The whole family’s money, in one calm place. Track shared household expenses, personal spending, and budgets together.
          </p>

          <div class="mt-6">
            <div class="font-['JetBrains_Mono',monospace] text-[11px] tracking-[0.14em] text-white/50 uppercase">
              Support
            </div>
            <a
              href="mailto:support@kapihexpence.com"
              class="mt-1.5 inline-block text-[15px] font-medium text-[#8FD6B8] no-underline transition-colors hover:text-white"
            >
              support@kapihexpence.com
            </a>
          </div>
        </div>

        <!-- Product Links -->
        <div class="min-[1001px]:col-span-3">
          <h3 class="font-['JetBrains_Mono',monospace] text-[12px] font-medium tracking-[0.14em] text-white/55 uppercase">
            Product
          </h3>
          <ul class="mt-4 space-y-3 text-[15px]">
            <li>
              <NuxtLink to="/" class="text-white/80 no-underline transition-colors hover:text-[#8FD6B8]">
                Home
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/features" class="text-white/80 no-underline transition-colors hover:text-[#8FD6B8]">
                Features
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/pricing" class="text-white/80 no-underline transition-colors hover:text-[#8FD6B8]">
                Pricing
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/docs" class="text-white/80 no-underline transition-colors hover:text-[#8FD6B8]">
                Docs
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/blog" class="text-white/80 no-underline transition-colors hover:text-[#8FD6B8]">
                Blog
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Legal & Compliance -->
        <div class="min-[1001px]:col-span-4">
          <h3 class="font-['JetBrains_Mono',monospace] text-[12px] font-medium tracking-[0.14em] text-white/55 uppercase">
            Legal &amp; Compliance
          </h3>
          <ul class="mt-4 space-y-3 text-[15px]">
            <li>
              <NuxtLink to="/privacy-policy" class="text-white/80 no-underline transition-colors hover:text-[#8FD6B8]">
                Privacy Policy
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/terms-and-conditions" class="text-white/80 no-underline transition-colors hover:text-[#8FD6B8]">
                Terms &amp; Conditions
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/gdpr" class="text-white/80 no-underline transition-colors hover:text-[#8FD6B8]">
                GDPR Compliance
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom Copyright & Back to Top Bar -->
      <div class="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">
        <p class="text-[13px] text-white/55">
          © {{ new Date().getFullYear() }} Kapih Expence tracker. All rights reserved.
        </p>

        <button
          type="button"
          class="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[13px] font-medium text-white/85 transition-colors hover:border-[#8FD6B8] hover:text-[#8FD6B8]"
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
