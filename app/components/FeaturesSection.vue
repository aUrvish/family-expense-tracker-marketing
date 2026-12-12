<template>
  <section id="features" class="py-12 sm:py-16">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="max-w-2xl">
        <h2 class="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          Everything a household needs
        </h2>
        <p class="mt-2 text-sm text-ink-muted sm:text-base">
          One app for daily entries, monthly planning and settling up between families.
        </p>
      </div>

      <!-- Bento Grid -->
      <div class="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
        <!-- Featured Dark Card (spans 2 rows on desktop) -->
        <article class="flex flex-col justify-between rounded-2xl bg-forest p-6 text-white shadow-sm md:row-span-2">
          <div>
            <div class="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-forest-muted text-[#B9D3C7]" aria-hidden="true">
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
                <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
              </svg>
            </div>
            <h3 class="text-xl font-bold leading-snug">
              Household &amp; personal tracking
            </h3>
            <p class="mt-2.5 text-sm leading-relaxed text-white/80">
              Log every expense and income entry with a category, date, and payment mode—including UPI, Cash, Credit Card, Debit Card, and Bank Transfer—in seconds. Share it with your household ledger so everyone stays aligned, or mark personal entries private with one tap.
            </p>
            <p class="mt-2 text-sm leading-relaxed text-white/80">
              Personal entries are hidden from your family and left out of household totals.
            </p>

            <!-- Mini In-Card Preview -->
            <div class="mt-6 space-y-2.5 rounded-xl bg-white/8 p-3.5 ring-1 ring-white/10">
              <div class="flex items-center justify-between text-xs">
                <span class="font-semibold text-white">Groceries · UPI</span>
                <span class="rounded-full bg-[#2E6F57] px-2 py-0.5 text-[10px] font-semibold text-[#D5EFE4]">
                  Shared
                </span>
              </div>
              <div class="flex items-center justify-between text-xs">
                <span class="font-semibold text-white">Personal gift · Cash</span>
                <span class="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold text-white/85">
                  Only you
                </span>
              </div>
            </div>
          </div>

          <div class="mt-6 flex flex-wrap gap-2">
            <span
              v-for="tag in featuredTags"
              :key="tag"
              class="rounded-full bg-forest-muted px-3 py-1 text-xs font-medium text-white/95"
            >
              {{ tag }}
            </span>
          </div>
        </article>

        <!-- Category Budgets -->
        <article class="flex flex-col justify-between rounded-2xl border border-black/5 bg-white p-6">
          <div>
            <div class="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-sage-light text-forest" aria-hidden="true">
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
                <path d="M22 12A10 10 0 0 0 12 2v10z" />
              </svg>
            </div>
            <h3 class="text-base font-bold text-ink">Category budgets</h3>
            <p class="mt-1.5 text-sm leading-relaxed text-ink-muted">
              Set monthly limits for groceries, utilities, dining, and more. Track live progress bars to see what is on track, near limit, or over budget before the month ends.
            </p>
          </div>

          <div class="mt-4 space-y-2 border-t border-black/5 pt-3.5">
            <div>
              <div class="flex justify-between text-[11px] font-semibold">
                <span class="text-ink">Groceries</span>
                <span class="text-[#1D5441]">On track · 62%</span>
              </div>
              <div class="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-sage-light">
                <div class="h-full w-[62%] rounded-full bg-forest" />
              </div>
            </div>
            <div>
              <div class="flex justify-between text-[11px] font-semibold">
                <span class="text-ink">Utilities</span>
                <span class="text-[#9A5B25]">Near limit · 88%</span>
              </div>
              <div class="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#FDF1E7]">
                <div class="h-full w-[88%] rounded-full bg-[#D9822B]" />
              </div>
            </div>
          </div>
        </article>

        <!-- Credit & Debit -->
        <article class="flex flex-col justify-between rounded-2xl border border-black/5 bg-white p-6">
          <div>
            <div class="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-sage-light text-forest" aria-hidden="true">
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="m17 2 4 4-4 4" />
                <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
                <path d="m7 22-4-4 4-4" />
                <path d="M21 13v1a4 4 0 0 1-4 4H3" />
              </svg>
            </div>
            <h3 class="text-base font-bold text-ink">Credit &amp; Debit</h3>
            <p class="mt-1.5 text-sm leading-relaxed text-ink-muted">
              Record what you lent and borrowed across relatives, neighbors, or other families. Keep a clear running balance so settling up never feels awkward.
            </p>
          </div>

          <div class="mt-4 grid grid-cols-2 gap-2 border-t border-black/5 pt-3.5">
            <div class="rounded-xl bg-sage-light px-3 py-2">
              <p class="text-[10px] font-medium text-ink-muted">You will get</p>
              <p class="text-sm font-bold text-forest">₹12,500</p>
            </div>
            <div class="rounded-xl bg-blush px-3 py-2">
              <p class="text-[10px] font-medium text-ink-muted">You will give</p>
              <p class="text-sm font-bold text-[#8A2C22]">₹4,000</p>
            </div>
          </div>
        </article>

        <!-- Recurring Transactions (spans 2 columns on desktop) -->
        <article class="grid grid-cols-1 items-center gap-6 rounded-2xl border border-black/5 bg-white p-6 md:col-span-2 sm:grid-cols-12">
          <div class="sm:col-span-7">
            <div class="flex items-start gap-4">
              <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sage-light text-forest" aria-hidden="true">
                <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                  <path d="M12 7v5l3 2" />
                </svg>
              </div>
              <div>
                <h3 class="text-base font-bold text-ink">Recurring transactions</h3>
                <p class="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  Rent, school fees, maid salaries, and utility bills repeat automatically on a daily, weekly, monthly, or yearly schedule until you pause or stop them.
                </p>
                <p class="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  Repeat daily, weekly, monthly or yearly, with a start and end date. The app shows 'Repeats every month on the 9th.'
                </p>
              </div>
            </div>

            <div class="mt-4 flex flex-wrap gap-1.5 pl-15">
              <span class="rounded-full bg-sage-light px-3 py-1 text-xs font-semibold text-forest">Daily</span>
              <span class="rounded-full bg-sage-light px-3 py-1 text-xs font-semibold text-forest">Weekly</span>
              <span class="rounded-full bg-forest px-3 py-1 text-xs font-semibold text-white">Monthly</span>
              <span class="rounded-full bg-sage-light px-3 py-1 text-xs font-semibold text-forest">Yearly</span>
            </div>
          </div>

          <div class="space-y-2 rounded-xl border border-black/5 bg-cream/70 p-3.5 sm:col-span-5">
            <p class="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
              Auto-scheduled
            </p>
            <div class="flex items-center justify-between rounded-lg bg-white px-3 py-2 shadow-2xs">
              <div>
                <p class="text-xs font-semibold text-ink">House Rent</p>
                <p class="text-[10px] text-ink-muted">Monthly · 1st</p>
              </div>
              <span class="text-xs font-bold text-ink">₹18,500</span>
            </div>
            <div class="flex items-center justify-between rounded-lg bg-white px-3 py-2 shadow-2xs">
              <div>
                <p class="text-xs font-semibold text-ink">Internet &amp; Wi-Fi</p>
                <p class="text-[10px] text-ink-muted">Monthly · 10th</p>
              </div>
              <span class="text-xs font-bold text-ink">₹999</span>
            </div>
          </div>
        </article>

        <!-- Alerts -->
        <article class="flex flex-col justify-between rounded-2xl border border-black/5 bg-white p-6">
          <div>
            <div class="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-sage-light text-forest" aria-hidden="true">
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
              </svg>
            </div>
            <h3 class="text-base font-bold text-ink">Alerts</h3>
            <p class="mt-1.5 text-sm leading-relaxed text-ink-muted">
              Family spend alerts tell you when anyone logs an expense. Budget alerts tell you when a category nears its limit. Turn each on or off.
            </p>
          </div>
          <div class="mt-4 rounded-xl bg-cream px-3 py-2 text-[11px] font-medium text-ink">
            Rakesh added <span class="font-bold">₹1,240</span> in Groceries
          </div>
        </article>

        <!-- Custom Categories -->
        <article class="flex flex-col justify-between rounded-2xl border border-black/5 bg-white p-6">
          <div>
            <div class="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-sage-light text-forest" aria-hidden="true">
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" />
                <path d="M7 7h.01" />
              </svg>
            </div>
            <h3 class="text-base font-bold text-ink">Custom categories</h3>
            <p class="mt-1.5 text-sm leading-relaxed text-ink-muted">
              Create custom categories, colors, and icons tailored to your home—from festival shopping and pooja supplies to tuition and pet care.
            </p>
          </div>
          <div class="mt-4 flex flex-wrap gap-1.5">
            <span class="rounded-full bg-[#E8F4EF] px-2.5 py-1 text-[11px] font-semibold text-[#1D5441]">Puja</span>
            <span class="rounded-full bg-[#FDF1E7] px-2.5 py-1 text-[11px] font-semibold text-[#9A5B25]">Tuition</span>
            <span class="rounded-full bg-[#FCEEEF] px-2.5 py-1 text-[11px] font-semibold text-[#9B3640]">Pets</span>
            <span class="rounded-full border border-dashed border-forest/30 px-2.5 py-1 text-[11px] font-semibold text-forest">+ New</span>
          </div>
        </article>

        <!-- Members & Families -->
        <article class="flex flex-col justify-between rounded-2xl border border-black/5 bg-white p-6">
          <div>
            <div class="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-sage-light text-forest" aria-hidden="true">
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <h3 class="text-base font-bold text-ink">Members &amp; families</h3>
            <p class="mt-1.5 text-sm leading-relaxed text-ink-muted">
              Invite parents, partners, or roommates with simple roles, and switch effortlessly between multiple families, homes, or small organizations.
            </p>
            <p class="mt-1.5 text-sm leading-relaxed text-ink-muted">
              Join another family with an invite code and switch between families in one tap.
            </p>
          </div>
          <div class="mt-4 flex items-center justify-between border-t border-black/5 pt-3">
            <div class="flex -space-x-2">
              <span class="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#D4E7DD] text-[10px] font-bold text-forest">A</span>
              <span class="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#DCE3F7] text-[10px] font-bold text-[#2D4478]">R</span>
              <span class="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#F5E7C8] text-[10px] font-bold text-[#7A5B18]">D</span>
              <span class="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#F5D6D3] text-[10px] font-bold text-[#7E2B24]">M</span>
            </div>
            <span class="text-[11px] font-semibold text-forest">Sharma Parivar</span>
          </div>
        </article>

        <!-- Reports -->
        <article class="flex flex-col justify-between rounded-2xl border border-black/5 bg-white p-6">
          <div>
            <div class="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-sage-light text-forest" aria-hidden="true">
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 3v18h18" />
                <path d="M18 17V9" />
                <path d="M13 17V5" />
                <path d="M8 17v-3" />
              </svg>
            </div>
            <h3 class="text-base font-bold text-ink">Reports</h3>
            <p class="mt-1.5 text-sm leading-relaxed text-ink-muted">
              See your month by week and by category, with amounts and percentages. Switch between Household and Personal.
            </p>
          </div>
          <div class="mt-4 space-y-2 border-t border-black/5 pt-3.5">
            <div class="flex items-center justify-between text-[11px] font-semibold">
              <span class="text-ink">Groceries</span>
              <span class="text-forest">₹6,200 · 42%</span>
            </div>
            <div class="flex items-center justify-between text-[11px] font-semibold">
              <span class="text-ink">Utilities</span>
              <span class="text-ink-muted">₹2,850 · 19%</span>
            </div>
          </div>
        </article>

        <!-- Spend by Member -->
        <article class="flex flex-col justify-between rounded-2xl border border-black/5 bg-white p-6">
          <div>
            <div class="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-sage-light text-forest" aria-hidden="true">
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <h3 class="text-base font-bold text-ink">Spend by member</h3>
            <p class="mt-1.5 text-sm leading-relaxed text-ink-muted">
              See how much each family member spent this month, without asking.
            </p>
          </div>
          <div class="mt-4 space-y-2 border-t border-black/5 pt-3.5">
            <div class="flex items-center justify-between text-[11px] font-semibold">
              <span class="text-ink">Aarav</span>
              <span class="text-forest">₹8,400</span>
            </div>
            <div class="flex items-center justify-between text-[11px] font-semibold">
              <span class="text-ink">Meera</span>
              <span class="text-ink-muted">₹5,250</span>
            </div>
          </div>
        </article>

        <!-- Ledger and Filters -->
        <article class="flex flex-col justify-between rounded-2xl border border-black/5 bg-white p-6">
          <div>
            <div class="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-sage-light text-forest" aria-hidden="true">
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
              </svg>
            </div>
            <h3 class="text-base font-bold text-ink">Ledger and filters</h3>
            <p class="mt-1.5 text-sm leading-relaxed text-ink-muted">
              Search every entry. Filter by expense or income, household or personal, month or date range, category and who added it.
            </p>
          </div>
          <div class="mt-4 flex flex-wrap gap-1.5 border-t border-black/5 pt-3.5">
            <span class="rounded-full bg-sage-light px-2.5 py-1 text-[11px] font-semibold text-forest">Expense / Income</span>
            <span class="rounded-full bg-cream px-2.5 py-1 text-[11px] font-semibold text-ink">Date range</span>
            <span class="rounded-full bg-cream px-2.5 py-1 text-[11px] font-semibold text-ink">Member</span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const featuredTags = ['Categories', 'Income', 'UPI & cash', 'Ledger', 'Reports']
</script>
