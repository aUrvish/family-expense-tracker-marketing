<template>
  <footer class="bg-[#0F1F1A] font-['Inter',system-ui,sans-serif] leading-[normal] text-white">
    <div class="mx-auto box-border max-w-[1200px] px-5 pt-14 pb-10 sm:px-8 sm:pt-16 sm:pb-12 min-[1001px]:px-10 min-[1001px]:pt-[72px]">
      <div class="grid grid-cols-1 gap-10 min-[1001px]:grid-cols-12 min-[1001px]:gap-8">
        <!-- Brand & Support -->
        <div class="min-[1001px]:col-span-5">
          <NuxtLink
            to="/"
            class="inline-flex items-center gap-2.5 text-white no-underline"
          >
            <img src="/logo.svg" alt="Kapih Expense Tracker logo" class="h-10 w-10 shrink-0 object-contain">
            <span class="flex flex-col leading-[1.05]">
              <span class="text-[24px] font-extrabold tracking-[-0.03em] text-white sm:text-[26px]">Kapih</span>
              <span class="text-[14px] font-semibold tracking-[-0.01em] text-white/70">Expense Tracker</span>
            </span>
          </NuxtLink>

          <p class="mt-4 max-w-[360px] text-[15px] leading-[1.65] text-white/70">
            The whole family’s money, in one calm place. Track shared household expenses, personal spending, and budgets together.
          </p>

          <div class="mt-6">
            <NuxtLink
              to="/#pricing"
              class="inline-flex h-12 items-center gap-[10px] rounded-full bg-[#2C5A4D] pr-[22px] pl-[18px] text-white no-underline transition-colors hover:bg-[#23493E]"
            >
              <svg
                class="h-5 w-5 shrink-0"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.335V3.149c0-.517.224-.998.61-1.335zm11.24 11.243l2.63 2.63-9.95 5.667 7.32-8.297zm3.666-2.088l2.587 1.473c.796.453.796 1.663 0 2.116l-2.587 1.473-2.912-2.531 2.912-2.531zM7.53 2.646l9.95 5.667-2.63 2.63-7.32-8.297z" />
              </svg>
              <span class="flex flex-col text-left leading-[1.1]">
                <span class="text-[10px] font-medium">Get it on</span>
                <span class="text-[15px] font-semibold tracking-[-0.01em]">Google Play</span>
              </span>
            </NuxtLink>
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
              <NuxtLink to="/#pricing" class="text-white/80 no-underline transition-colors hover:text-[#8FD6B8]">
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

        <!-- Legal & Support -->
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

          <div class="mt-7">
            <h3 class="font-['JetBrains_Mono',monospace] text-[12px] font-medium tracking-[0.14em] text-white/55 uppercase">
              Support
            </h3>
            <a
              href="mailto:support@kapihexpence.com"
              class="mt-2 inline-block text-[15px] font-medium text-[#8FD6B8] no-underline transition-colors hover:text-white"
            >
              support@kapihexpence.com
            </a>
          </div>
        </div>
      </div>

      <!-- Bottom Copyright & Back to Top Bar -->
      <div class="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">
        <p class="text-[13px] text-white/55">
          © {{ new Date().getFullYear() }} Kapih Expense Tracker. All rights reserved.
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
