<template>
  <section
    id="faq"
    class="border-t border-[#E4E6E1] bg-[#F3F3F0] font-['Inter',system-ui,sans-serif] leading-[normal] text-[#121815]"
  >
    <div class="mx-auto box-border max-w-[1200px] px-5 pt-14 pb-16 sm:px-8 sm:pt-[72px] sm:pb-20 min-[1001px]:px-10 min-[1001px]:pt-[88px] min-[1001px]:pb-24">
      <div class="grid grid-cols-1 gap-10 min-[1001px]:grid-cols-12 min-[1001px]:gap-12">
        <!-- Left Intro & Support Card -->
        <div class="min-[1001px]:col-span-5">
          <div class="min-[1001px]:sticky min-[1001px]:top-8">
            <div class="font-['JetBrains_Mono',monospace] text-[13px] tracking-[0.16em] text-[#56635D] uppercase">
              FAQ
            </div>
            <h2 class="mt-[18px] text-[clamp(34px,8.5vw,44px)] leading-[1.02] font-extrabold tracking-[-0.05em] sm:text-[clamp(42px,6vw,50px)] min-[1001px]:text-[52px]">
              Frequently asked <span class="text-[#2C5A4D]">questions.</span>
            </h2>
            <p class="mt-4 max-w-[420px] text-[17px] leading-[1.6] text-[#56635D] sm:text-[18px]">
              Quick answers about shared household ledgers, privacy, budgets, and plans.
            </p>

            <!-- Support Card -->
            <div class="mt-8 rounded-[24px] border border-[#E4E6E1] bg-white p-6">
              <div class="font-['JetBrains_Mono',monospace] text-[11px] tracking-[0.14em] text-[#56635D] uppercase">
                Still have questions?
              </div>
              <p class="mt-2.5 text-[15px] leading-[1.6] text-[#2B2F2D]">
                Write to our team anytime and we will help you set up your household ledger.
              </p>
              <a
                href="mailto:support@kapihexpence.com"
                class="mt-4 inline-flex items-center gap-2 text-[14px] font-semibold text-[#2C5A4D] no-underline transition-colors hover:text-[#121815]"
              >
                <span>support@kapihexpence.com</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <!-- Right Accordion Column -->
        <div class="space-y-3 min-[1001px]:col-span-7">
          <div
            v-for="(item, index) in faqs"
            :key="item.question"
            class="box-border rounded-[22px] border bg-white px-5 py-4 transition-colors sm:px-6 sm:py-5"
            :class="openIndex === index ? 'border-[#2C5A4D]/35 shadow-[0_12px_32px_rgba(18,24,21,0.06)]' : 'border-[#E4E6E1] hover:border-[#C7CEC9]'"
          >
            <button
              type="button"
              class="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
              :aria-expanded="openIndex === index"
              @click="toggle(index)"
            >
              <span class="flex items-baseline gap-3.5">
                <span class="flex-none font-['JetBrains_Mono',monospace] text-[12px] text-[#56635D]">
                  {{ String(index + 1).padStart(2, '0') }}
                </span>
                <span class="text-[16px] leading-[1.4] font-semibold tracking-[-0.015em] text-[#121815] sm:text-[17px]">
                  {{ item.question }}
                </span>
              </span>

              <span
                class="flex h-8 w-8 flex-none items-center justify-center rounded-full transition-colors"
                :class="openIndex === index ? 'bg-[#2C5A4D] text-white' : 'bg-[#F0F2EE] text-[#2B2F2D]'"
                aria-hidden="true"
              >
                <svg
                  class="h-3.5 w-3.5 transition-transform duration-200"
                  :class="openIndex === index ? 'rotate-180' : ''"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </span>
            </button>

            <p
              v-if="openIndex === index"
              class="mt-3.5 border-t border-[#E9EBE6] pt-3.5 pl-8 text-[15px] leading-[1.65] text-[#56635D]"
            >
              {{ item.answer }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const openIndex = ref<number | null>(0)

const toggle = (index: number) => {
  openIndex.value = openIndex.value === index ? null : index
}

const faqs = [
  {
    question: 'Can I keep some expenses private?',
    answer: 'Yes. Every entry can be marked as Personal with one tap so only you can see it, while Household entries appear in the shared family ledger.'
  },
  {
    question: 'Can I manage more than one family?',
    answer: 'Yes. You can join multiple families as a member on any plan, and own up to 2 families on Free, 5 on Pro, or unlimited families on Max.'
  },
  {
    question: 'How does the Credit & Debit ledger work?',
    answer: 'You can record money lent to or borrowed from relatives, neighbors, or other families and track clear "You will get" and "You will give" balances.'
  },
  {
    question: 'How do budget alerts work?',
    answer: 'You get instant notifications whenever a family member logs an expense or when a category approaches or crosses its monthly budget limit.'
  },
  {
    question: 'What happens with recurring transactions?',
    answer: 'Rent, school fees, maid salaries, and utility bills repeat automatically daily, weekly, monthly, or yearly until you pause or stop them.'
  },
  {
    question: 'How long is my ledger history stored?',
    answer: 'Free stores up to 90 days of ledger transactions, Pro stores up to 1 year, and Max stores up to 5 years of full transaction history.'
  },
  // TODO: Re-enable Custom categories FAQ when ready on roadmap.
  // {
  //   question: 'Can I create my own custom categories?',
  //   answer: 'Yes. Pro lets you create up to 10 custom categories and Max unlocks unlimited custom categories with your choice of icons and colors.'
  // },
  {
    question: 'Which payment modes can I track?',
    answer: 'UPI, Cash, Credit Card, Debit Card and Bank Transfer.'
  },
  {
    question: 'Can I track income as well as expenses?',
    answer: 'Yes. Add income the same way as an expense, with a category, date and note. Filter the ledger by Income or Expense.'
  },
  {
    question: 'Can I filter my entries by member or date?',
    answer: 'Yes. In Ledger, filter by type, who can see it, a month or date range, category and who added it.'
  },
  {
    question: 'Can I switch between families?',
    answer: 'Yes. Add a family or join one with an invite code, then tap a family in Manage to switch.'
  },
  {
    question: 'Is there a web version?',
    answer: 'Not yet. Kapih Expense Tracker is available on Google Play and you manage everything directly from the Android app.'
  },
  {
    question: 'How do I delete my data?',
    answer: 'Email our support team at support@kapihexpence.com with your registered account details, and we will permanently delete your account and all associated data within a week.'
  }
]
</script>
