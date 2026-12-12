<template>
  <section id="faq" class="py-14 sm:py-20">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <!-- Centered Header -->
      <div class="mx-auto max-w-2xl text-center">
        <h2 class="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          Frequently asked questions
        </h2>
        <p class="mt-2 text-sm text-ink-muted sm:text-base">
          Quick answers about shared household ledgers, privacy, budgets, and plans.
        </p>
      </div>

      <!-- Single-Column 10-Item FAQ List -->
      <div class="mt-10 space-y-3">
        <div
          v-for="(item, index) in faqs"
          :key="item.question"
          class="rounded-2xl border border-black/6 bg-white px-6 py-4 shadow-2xs transition-colors"
          :class="openIndex === index ? 'border-forest/25' : 'hover:border-black/12'"
        >
          <button
            type="button"
            class="flex w-full items-center justify-between gap-4 text-left text-sm font-semibold text-ink sm:text-base"
            :aria-expanded="openIndex === index"
            @click="toggle(index)"
          >
            <span>{{ item.question }}</span>
            <span
              class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sage-light text-forest transition-transform duration-200"
              :class="openIndex === index ? 'rotate-180 bg-forest text-white' : ''"
              aria-hidden="true"
            >
              <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </span>
          </button>

          <p
            v-if="openIndex === index"
            class="mt-3 border-t border-black/5 pt-3 text-sm leading-relaxed text-ink-muted"
          >
            {{ item.answer }}
          </p>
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
  {
    question: 'Can I create my own custom categories?',
    answer: 'Yes. Pro lets you create up to 10 custom categories and Max unlocks unlimited custom categories with your choice of icons and colors.'
  },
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
    answer: 'Not yet. Kapih Expence tracker is available on Google Play and you manage everything directly from the Android app.'
  },
  {
    question: 'How do I export or delete my data?',
    answer: 'You can export your household and personal data or permanently delete your account and all associated records anytime from app settings.'
  }
]
</script>
