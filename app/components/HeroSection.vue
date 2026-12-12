<template>
  <section class="overflow-hidden py-12 sm:py-16 lg:py-20">
    <div class="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
      <!-- Left Copy -->
      <div class="lg:col-span-6">
        <!-- Top Pill -->
        <div class="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-forest shadow-2xs">
          <span class="h-2 w-2 rounded-full bg-[#2C7A5B]" aria-hidden="true" />
          <span>Household &amp; Personal Money Tracker</span>
        </div>

        <h1 class="mt-5 max-w-xl text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.35rem]">
          The whole family’s money, in one calm place.
        </h1>

        <p class="mt-5 max-w-lg text-base leading-relaxed text-ink-muted sm:text-lg">
          Track shared household spending and your own, set budgets by category and see who spent what.
        </p>

        <!-- CTA Buttons -->
        <div class="mt-7 flex flex-wrap items-center gap-3.5">
          <!-- TODO: Re-enable the Google Play download button when the app is ready. -->
          <!-- <a
            href="#pricing"
            class="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-forest-hover"
          >
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.335V3.149c0-.517.224-.998.61-1.335zm11.24 11.243l2.63 2.63-9.95 5.667 7.32-8.297zm3.666-2.088l2.587 1.473c.796.453.796 1.663 0 2.116l-2.587 1.473-2.912-2.531 2.912-2.531zM7.53 2.646l9.95 5.667-2.63 2.63-7.32-8.297z" />
            </svg>
            <span>Get it on Google Play</span>
          </a> -->

          <NuxtLink
            to="/features"
            class="inline-flex items-center justify-center rounded-full border border-forest/20 bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-sage-light"
          >
            See all features
          </NuxtLink>
        </div>

        <!-- App Category & Payment Grid (matching in-app UI) -->
        <div class="mt-7 border-t border-black/5 pt-5">
          <p class="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Built for everyday household entries
          </p>

          <div class="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            <div
              v-for="pill in categoryPills"
              :key="pill.label"
              class="flex items-center gap-2 rounded-xl border bg-white px-2.5 py-2 shadow-2xs"
              :class="pill.border"
            >
              <span
                class="flex h-6 w-6 shrink-0 items-center justify-center rounded-md"
                :class="pill.iconBg"
                aria-hidden="true"
              >
                <!-- Bills -->
                <svg v-if="pill.icon === 'bills'" class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
                  <path d="M8 7h8M8 11h8M8 15h5" />
                </svg>
                <!-- Food -->
                <svg v-else-if="pill.icon === 'food'" class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                  <path d="M7 2v20" />
                  <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
                </svg>
                <!-- Grocery -->
                <svg v-else-if="pill.icon === 'grocery'" class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="8" cy="21" r="1" />
                  <circle cx="19" cy="21" r="1" />
                  <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                </svg>
                <!-- Income & Expense -->
                <svg v-else-if="pill.icon === 'income-expense'" class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="m7 15 5 5 5-5" />
                  <path d="m7 9 5-5 5 5" />
                </svg>
                <!-- UPI, Cash & Cards -->
                <svg v-else-if="pill.icon === 'upi'" class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect width="20" height="14" x="2" y="5" rx="2" />
                  <line x1="2" x2="22" y1="10" y2="10" />
                </svg>
                <!-- Monthly Budgets -->
                <svg v-else class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
                  <path d="M22 12A10 10 0 0 0 12 2v10z" />
                </svg>
              </span>
              <span class="truncate text-xs font-semibold text-ink">{{ pill.label }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Dual Official iPhone Mockup -->
      <div class="flex justify-center lg:col-span-6 lg:justify-end">
        <div class="relative flex w-full max-w-[540px] items-center justify-center lg:justify-end">
          <!-- Front iPhone: Official Home Dashboard Screenshot -->
          <div class="relative z-20 shrink-0">
            <!-- Side Hardware Buttons -->
            <div class="absolute -left-[3px] top-24 h-7 w-[3px] rounded-l-sm bg-[#2A3330]" aria-hidden="true" />
            <div class="absolute -left-[3px] top-34 h-10 w-[3px] rounded-l-sm bg-[#2A3330]" aria-hidden="true" />
            <div class="absolute -left-[3px] top-46 h-10 w-[3px] rounded-l-sm bg-[#2A3330]" aria-hidden="true" />
            <div class="absolute -right-[3px] top-32 h-14 w-[3px] rounded-r-sm bg-[#2A3330]" aria-hidden="true" />

            <!-- iPhone Frame -->
            <div class="relative flex h-[500px] w-[235px] flex-col overflow-hidden rounded-[2.85rem] border-[8px] border-[#141917] bg-[#F7F8F4] shadow-[0_24px_60px_-15px_rgba(19,34,29,0.38)] ring-1 ring-black/15 sm:h-[575px] sm:w-[272px] sm:rounded-[3.1rem]">
              <!-- iOS Status Bar + Dynamic Island -->
              <div class="flex shrink-0 items-center justify-between bg-[#F7F8F4] px-4 pb-1 pt-2">
                <span class="text-[9px] font-bold tracking-tight text-ink">9:41</span>
                <div class="h-4 w-18 rounded-full bg-[#141917]" aria-hidden="true" />
                <div class="flex items-center gap-1 text-ink" aria-hidden="true">
                  <svg class="h-2.5 w-2.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M2 20h3v-4H2v4zm5 0h3v-8H7v8zm5 0h3V8h-3v12zm5 0h3V4h-3v16z" />
                  </svg>
                  <svg class="h-2.5 w-3.5" viewBox="0 0 24 14" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="1" y="2" width="18" height="10" rx="2" />
                    <rect x="3" y="4" width="13" height="6" rx="1" fill="currentColor" stroke="none" />
                    <path d="M21 5v4" stroke-linecap="round" />
                  </svg>
                </div>
              </div>

              <!-- Official App Home Screen -->
              <div class="min-h-0 flex-1 overflow-hidden">
                <img
                  src="/images/home-dashboard.jpg"
                  alt="Family Hisab official home dashboard showing Sharma Parivar household spend, Credit and Debit, member breakdown, and recent transactions"
                  class="h-full w-full object-cover object-top"
                >
              </div>

              <!-- iOS Bottom Home Indicator -->
              <div class="flex shrink-0 justify-center bg-white py-1.5">
                <div class="h-1 w-22 rounded-full bg-black/20" aria-hidden="true" />
              </div>
            </div>
          </div>

          <!-- Second iPhone: Official Add Transaction Screenshot -->
          <div class="relative z-10 -ml-14 mt-10 shrink-0 rotate-2 sm:-ml-10 sm:mt-12">
            <div class="absolute -right-[3px] top-28 h-12 w-[3px] rounded-r-sm bg-[#2A3330]" aria-hidden="true" />
            <div class="relative flex h-[465px] w-[215px] flex-col overflow-hidden rounded-[2.6rem] border-[8px] border-[#141917] bg-[#F7F8F4] shadow-xl ring-1 ring-black/15 sm:h-[535px] sm:w-[250px] sm:rounded-[2.9rem]">
              <!-- iOS Status Bar + Dynamic Island -->
              <div class="flex shrink-0 items-center justify-between bg-[#F7F8F4] px-4 pb-1 pt-2">
                <span class="text-[9px] font-bold tracking-tight text-ink">9:41</span>
                <div class="h-3.5 w-16 rounded-full bg-[#141917]" aria-hidden="true" />
                <div class="flex items-center gap-1 text-ink" aria-hidden="true">
                  <svg class="h-2.5 w-2.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M2 20h3v-4H2v4zm5 0h3v-8H7v8zm5 0h3V8h-3v12zm5 0h3V4h-3v16z" />
                  </svg>
                  <svg class="h-2.5 w-3.5" viewBox="0 0 24 14" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="1" y="2" width="18" height="10" rx="2" />
                    <rect x="3" y="4" width="13" height="6" rx="1" fill="currentColor" stroke="none" />
                    <path d="M21 5v4" stroke-linecap="round" />
                  </svg>
                </div>
              </div>

              <!-- Official Add Transaction Screen -->
              <div class="min-h-0 flex-1 overflow-hidden">
                <img
                  src="/images/add-transaction.jpg"
                  alt="Family Hisab official Add transaction screen showing expense categories, date, and payment methods"
                  class="h-full w-full object-cover object-top"
                >
              </div>

              <!-- iOS Bottom Home Indicator -->
              <div class="flex shrink-0 justify-center bg-[#F7F8F4] py-1.5">
                <div class="h-1 w-20 rounded-full bg-black/20" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const categoryPills = [
  { label: 'Bills', icon: 'bills', border: 'border-[#CFE7DD]', iconBg: 'bg-[#E8F4EF] text-[#1D5441]' },
  { label: 'Food', icon: 'food', border: 'border-[#F4DEC9]', iconBg: 'bg-[#FDF1E7] text-[#9A5B25]' },
  { label: 'Grocery', icon: 'grocery', border: 'border-[#CBE6DA]', iconBg: 'bg-[#E3F3EC] text-[#17573F]' },
  { label: 'Income & Expense', icon: 'income-expense', border: 'border-[#F5D2D5]', iconBg: 'bg-[#FCEEEF] text-[#9B3640]' },
  { label: 'UPI, Cash & Cards', icon: 'upi', border: 'border-black/8', iconBg: 'bg-sage-light text-forest' },
  { label: 'Monthly Budgets', icon: 'budgets', border: 'border-black/8', iconBg: 'bg-sage-light text-forest' }
]
</script>
