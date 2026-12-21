<template>
  <main class="font-['Inter',system-ui,sans-serif] leading-[normal] text-[#121815]">
    <!-- Page Header -->
    <section class="border-b border-[#E4E6E1] bg-[radial-gradient(ellipse_60%_55%_at_70%_15%,#FFFFFF_0%,#F4F4F1_70%)]">
      <div class="mx-auto box-border max-w-[1200px] px-5 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-16 min-[1001px]:px-10 min-[1001px]:pt-16 min-[1001px]:pb-20">
        <div class="max-w-[760px]">
          <div class="inline-flex items-center gap-2 rounded-full border border-[#E4E6E1] bg-white px-3.5 py-1.5 font-['JetBrains_Mono',monospace] text-[12px] font-medium tracking-[0.12em] text-[#2C5A4D] uppercase">
            <span class="h-2 w-2 rounded-full bg-[#2C5A4D]" />
            <span>Documentation · Getting started</span>
          </div>

          <h1 class="mt-6 text-[clamp(36px,9vw,48px)] leading-[1.02] font-extrabold tracking-[-0.05em] sm:text-[clamp(46px,6.5vw,58px)] min-[1001px]:text-[64px]">
            Kapih Expense Tracker <span class="text-[#2C5A4D]">Docs.</span>
          </h1>

          <p class="mt-5 max-w-[640px] text-[17px] leading-[1.6] text-[#56635D] sm:text-[19px]">
            Step-by-step guides to set up your household, log expenses, manage budgets, and control your data.
          </p>
        </div>

        <!-- Quick Jump Pills -->
        <div class="mt-9 flex flex-wrap gap-2">
          <a
            v-for="doc in sections"
            :key="doc.id"
            :href="`#${doc.id}`"
            class="inline-flex items-center gap-2 rounded-full border border-[#E4E6E1] bg-white px-3.5 py-2 text-[13px] font-medium text-[#2B2F2D] no-underline transition-colors hover:border-[#2C5A4D] hover:text-[#2C5A4D]"
          >
            <span class="font-['JetBrains_Mono',monospace] text-[11px] text-[#56635D]">{{ doc.num }}</span>
            <span>{{ doc.shortLabel }}</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Quick Start + Detailed Guides -->
    <section class="bg-[#F3F3F0]">
      <div class="mx-auto box-border max-w-[1200px] px-5 pt-12 pb-16 sm:px-8 sm:pt-14 sm:pb-20 min-[1001px]:px-10 min-[1001px]:pt-16 min-[1001px]:pb-24">
        <!-- Quick Start 3-Step Cards -->
        <div class="grid grid-cols-1 gap-5 min-[1001px]:grid-cols-3">
          <div
            v-for="step in quickStart"
            :key="step.num"
            class="box-border flex flex-col rounded-[28px] border border-[#E4E6E1] bg-white px-6 py-6 sm:px-[30px] sm:py-7"
          >
            <span class="font-['JetBrains_Mono',monospace] text-[12px] tracking-[0.14em] text-[#2C5A4D] uppercase">
              {{ step.num }} · Quick start
            </span>
            <h2 class="mt-4 text-[22px] font-bold tracking-[-0.03em] text-[#121815]">
              {{ step.title }}
            </h2>
            <p class="mt-2.5 text-[15px] leading-[1.65] text-[#56635D]">
              {{ step.description }}
            </p>
          </div>
        </div>

        <!-- Sticky TOC + Guide Cards -->
        <div class="mt-12 grid grid-cols-1 gap-8 min-[1001px]:mt-14 min-[1001px]:grid-cols-12 min-[1001px]:gap-10">
          <!-- Left Sticky Sidebar -->
          <aside class="min-[1001px]:col-span-4">
            <div class="rounded-[24px] border border-[#E4E6E1] bg-white p-6 min-[1001px]:sticky min-[1001px]:top-8">
              <div class="font-['JetBrains_Mono',monospace] text-[11px] tracking-[0.14em] text-[#56635D] uppercase">
                On this page
              </div>
              <nav class="mt-4 space-y-1.5" aria-label="Documentation sections">
                <a
                  v-for="doc in sections"
                  :key="doc.id"
                  :href="`#${doc.id}`"
                  class="flex items-center gap-3 rounded-[12px] px-3 py-2 text-[14px] font-medium text-[#2B2F2D] no-underline transition-colors hover:bg-[#F3F3F0] hover:text-[#2C5A4D]"
                >
                  <span class="font-['JetBrains_Mono',monospace] text-[11px] text-[#56635D]">{{ doc.num }}</span>
                  <span>{{ doc.title }}</span>
                </a>
              </nav>

              <div class="mt-6 border-t border-[#E9EBE6] pt-5">
                <div class="font-['JetBrains_Mono',monospace] text-[11px] tracking-[0.14em] text-[#56635D] uppercase">
                  Explore more
                </div>
                <div class="mt-3 flex flex-wrap gap-2">
                  <NuxtLink
                    to="/features"
                    class="rounded-full border border-[#E4E6E1] bg-[#F7F7F4] px-3.5 py-1.5 text-[13px] font-semibold text-[#121815] no-underline transition-colors hover:border-[#2C5A4D] hover:text-[#2C5A4D]"
                  >
                    Features tour
                  </NuxtLink>
                  <NuxtLink
                    to="/pricing"
                    class="rounded-full border border-[#E4E6E1] bg-[#F7F7F4] px-3.5 py-1.5 text-[13px] font-semibold text-[#121815] no-underline transition-colors hover:border-[#2C5A4D] hover:text-[#2C5A4D]"
                  >
                    Compare plans
                  </NuxtLink>
                </div>
              </div>
            </div>
          </aside>

          <!-- Right Detailed Guide Cards -->
          <div class="space-y-5 min-[1001px]:col-span-8">
            <section
              v-for="doc in sections"
              :id="doc.id"
              :key="doc.id"
              class="box-border scroll-mt-6 rounded-[28px] border border-[#E4E6E1] bg-white p-6 sm:p-8"
            >
              <div class="font-['JetBrains_Mono',monospace] text-[12px] tracking-[0.14em] text-[#56635D] uppercase">
                {{ doc.num }} · {{ doc.eyebrow }}
              </div>
              <h2 class="mt-2.5 text-[24px] leading-[1.15] font-extrabold tracking-[-0.03em] text-[#121815] sm:text-[28px]">
                {{ doc.title }}
              </h2>
              <p class="mt-3 text-[15.5px] leading-[1.7] text-[#56635D]">
                {{ doc.body }}
              </p>

              <ul class="mt-6 space-y-3 border-t border-[#E9EBE6] pt-5 text-[14.5px] leading-[1.55] text-[#2B2F2D]">
                <li
                  v-for="item in doc.bullets"
                  :key="item"
                  class="flex items-start gap-3"
                >
                  <span class="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[#DCE8E2] text-[#2C5A4D]" aria-hidden="true">
                    <svg class="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <span>{{ item }}</span>
                </li>
              </ul>
            </section>
          </div>
        </div>

        <!-- Bottom Support Banner -->
        <div class="mt-12 flex flex-col items-start justify-between gap-7 rounded-[32px] bg-[linear-gradient(155deg,#0F1F1A_0%,#2C5A4D_160%)] p-7 text-white shadow-[0_24px_50px_rgba(18,24,21,0.2)] sm:p-10 min-[1001px]:mt-14 min-[1001px]:flex-row min-[1001px]:items-center min-[1001px]:p-12">
          <div class="max-w-[580px]">
            <div class="font-['JetBrains_Mono',monospace] text-[12px] tracking-[0.14em] text-[#8FD6B8] uppercase">
              Support
            </div>
            <h2 class="mt-3 text-[28px] leading-[1.08] font-extrabold tracking-[-0.04em] sm:text-[34px]">
              Need help from <span class="text-[#8FD6B8]">our team?</span>
            </h2>
            <p class="mt-3 text-[16px] leading-[1.6] text-white/75">
              Check the FAQ section or email us anytime for help setting up your household ledger.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <NuxtLink
              to="/#faq"
              class="inline-flex h-12 items-center rounded-full bg-white px-6 text-[15px] font-semibold text-[#121815] no-underline transition-colors hover:bg-[#DCE8E2]"
            >
              Read FAQs
            </NuxtLink>
            <a
              href="mailto:support@kapihexpence.com"
              class="inline-flex h-12 items-center rounded-full border border-white/20 bg-white/10 px-6 text-[15px] font-semibold text-white no-underline transition-colors hover:bg-white/18"
            >
              support@kapihexpence.com
            </a>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
const quickStart = [
  {
    num: 'Step 01',
    title: 'Create a household',
    description: 'Download the app from Google Play, sign in, and name your first family home (e.g. Sharma Parivar).'
  },
  {
    num: 'Step 02',
    title: 'Invite family members',
    description: 'Open Manage → Families or Members to invite your partner, parents, or roommates with an invite code.'
  },
  {
    num: 'Step 03',
    title: 'Set monthly budgets',
    description: 'Tap the Home spend card or Manage → Budgets to assign monthly limits for Grocery, Bills, and more.'
  }
]

const sections = [
  {
    id: 'doc-01',
    num: '01',
    eyebrow: 'Daily entries',
    shortLabel: 'Logging entries',
    title: 'Logging expenses & income',
    body: 'Tap the + button on the bottom bar to open Add transaction. Switch between Expense and Income, enter the amount, pick a category, choose the date, and select how you paid.',
    bullets: [
      'Supported payment modes: UPI, Cash, Credit Card, Debit Card, and Bank Transfer.',
      'Date shortcuts for Today, Yesterday, or Other custom date.',
      'Add an optional note (e.g. "Weekly vegetables") for easy searching later.',
      'Choose "Household" to share with your family or "Personal" to keep the entry private.'
    ]
  },
  {
    id: 'doc-02',
    num: '02',
    eyebrow: 'Planning & automation',
    shortLabel: 'Budgets & recurring',
    title: 'Budgets, recurring bills & alerts',
    body: 'Keep monthly household spending predictable by pairing category limits with automatic recurring schedules and real-time notifications.',
    bullets: [
      'Recurring transactions support Daily, Weekly, Monthly, and Yearly frequencies with custom intervals.',
      'Set a Starts date and choose Never or Select date for when a schedule ends.',
      'Free supports 1 active recurring transaction; Pro and Max support unlimited recurring entries.',
      'Toggle Family spend alerts and Budget alerts independently under Manage → Notifications.'
    ]
  },
  {
    id: 'doc-03',
    num: '03',
    eyebrow: 'Analysis & search',
    shortLabel: 'Reports & filters',
    title: 'Weekly reports & Ledger filters',
    body: 'Inspect monthly spending patterns in Reports or search across every household and personal transaction using the Ledger filter sheet.',
    bullets: [
      'Reports shows Week 1–Week 4 percentage bars and a By category breakdown for Household or Personal.',
      'Filter Ledger entries by Type (All, Expense, Income) and Who can see (All, Household, Personal).',
      'Narrow down by Month stepper or Date range, multi-select Categories, and Added by member.'
    ]
  },
  {
    id: 'doc-04',
    num: '04',
    eyebrow: 'Settlements',
    shortLabel: 'Credit & Debit',
    title: 'Credit & Debit across families',
    body: 'Use the Credit & Debit card on your home screen or Manage → Credit & Debit records to track money lent to or borrowed from other people.',
    bullets: [
      'View "You will get" and "You will give" totals at a glance on the Home dashboard.',
      'Tap + Add inside Credit & Debit to record new lent or borrowed amounts.',
      'Mark settlements when repaid so balances stay accurate.'
    ]
  },
  {
    id: 'doc-05',
    num: '05',
    eyebrow: 'Account & privacy',
    shortLabel: 'History & data',
    title: 'Families, history & data control',
    body: 'Switch between multiple households from My families, adjust currency or language in Manage, and stay in complete control of your data.',
    bullets: [
      'Switch between active families or join another household using an invite code.',
      'Customize Currency (e.g. INR ₹), Language, and password under Manage → Account.',
      'History retention: 90 days on Free, 1 year on Pro, and 5 years on Max.',
      'Export your data or delete your account anytime from app settings.'
    ]
  }
]
</script>
