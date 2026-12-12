<template>
  <main class="py-12 sm:py-16">
    <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      <!-- Page Header -->
      <div class="max-w-2xl">
        <span class="inline-block rounded-full bg-sage-light px-3 py-1 text-xs font-semibold text-forest">
          Documentation
        </span>
        <h1 class="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Kapih Expence tracker Docs
        </h1>
        <p class="mt-3 text-base leading-relaxed text-ink-muted">
          Step-by-step guides to set up your household, log expenses, manage budgets, and control your data.
        </p>
      </div>

      <!-- Quick Start Cards -->
      <div class="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div class="rounded-2xl border border-black/6 bg-white p-5">
          <span class="text-xs font-bold uppercase tracking-wider text-forest">Step 1</span>
          <h2 class="mt-1.5 text-base font-bold text-ink">Create a household</h2>
          <p class="mt-1.5 text-sm leading-relaxed text-ink-muted">
            Download the app from Google Play, sign in, and name your first family home (e.g. Sharma Parivar).
          </p>
        </div>
        <div class="rounded-2xl border border-black/6 bg-white p-5">
          <span class="text-xs font-bold uppercase tracking-wider text-forest">Step 2</span>
          <h2 class="mt-1.5 text-base font-bold text-ink">Invite family members</h2>
          <p class="mt-1.5 text-sm leading-relaxed text-ink-muted">
            Open the Family tab to invite your partner, parents, or roommates so everyone can log shared expenses.
          </p>
        </div>
        <div class="rounded-2xl border border-black/6 bg-white p-5">
          <span class="text-xs font-bold uppercase tracking-wider text-forest">Step 3</span>
          <h2 class="mt-1.5 text-base font-bold text-ink">Set monthly budgets</h2>
          <p class="mt-1.5 text-sm leading-relaxed text-ink-muted">
            Assign monthly limits to categories like Grocery and Bills to get alerts before overspending.
          </p>
        </div>
      </div>

      <!-- Detailed Docs Sections -->
      <div class="mt-10 space-y-6">
        <section
          v-for="doc in sections"
          :key="doc.title"
          class="rounded-2xl border border-black/6 bg-white p-6 shadow-2xs sm:p-8"
        >
          <h2 class="text-lg font-bold text-ink sm:text-xl">{{ doc.title }}</h2>
          <p class="mt-2 text-sm leading-relaxed text-ink-muted">
            {{ doc.body }}
          </p>
          <ul class="mt-4 space-y-2 border-t border-black/5 pt-4 text-sm text-ink-muted">
            <li v-for="item in doc.bullets" :key="item" class="flex items-start gap-2.5">
              <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </section>
      </div>

      <!-- Support Box -->
      <div class="mt-10 rounded-2xl border border-black/6 bg-white p-6 sm:p-8">
        <h2 class="text-base font-bold text-ink">Need help from our team?</h2>
        <p class="mt-1.5 text-sm text-ink-muted">
          Check the <NuxtLink to="/#faq" class="font-semibold text-forest underline">FAQ section</NuxtLink> or email us anytime at
          <a href="mailto:support@kapihexpence.com" class="font-semibold text-forest underline">support@kapihexpence.com</a>.
        </p>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
const sections = [
  {
    title: 'Logging expenses & income',
    body: 'Tap the + button on the bottom bar to open Add transaction. Switch between Expense and Income, enter the amount, pick a category, choose the date, and select how you paid.',
    bullets: [
      'Supported payment modes: UPI, Cash, Credit Card, Debit Card, and Bank Transfer.',
      'Add an optional note (e.g. "Weekly vegetables") for easy searching later.',
      'Choose "Household" to share with your family or "Personal" to keep the entry private.'
    ]
  },
  {
    title: 'Budgets, recurring bills & alerts',
    body: 'Keep monthly household spending predictable by pairing category limits with automatic recurring schedules.',
    bullets: [
      'Recurring transactions support Daily, Weekly, Monthly, and Yearly frequencies.',
      'Free supports 1 active recurring transaction; Pro and Max support unlimited recurring entries.',
      'Budget alerts notify you when a category nears or exceeds its monthly limit.'
    ]
  },
  {
    title: 'Credit & Debit across families',
    body: 'Use the Credit & Debit card on your home screen to record money lent to or borrowed from other families or contacts.',
    bullets: [
      'View "You will get" and "You will give" totals at a glance.',
      'Mark settlements when repaid so balances stay accurate.'
    ]
  },
  {
    title: 'Ledger history & data control',
    body: 'Your plan determines how far back your ledger history is stored, and you remain in full control of your data.',
    bullets: [
      'History retention: 90 days on Free, 1 year on Pro, and 5 years on Max.',
      'Export your data or delete your account anytime from app settings.'
    ]
  }
]
</script>
