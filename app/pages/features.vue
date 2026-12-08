<template>
  <main class="py-12 sm:py-16">
    <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      <!-- Page Header -->
      <div class="max-w-2xl">
        <span class="inline-block rounded-full bg-sage-light px-3 py-1 text-xs font-semibold text-forest">
          Features
        </span>
        <h1 class="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Everything a household needs, explained simply.
        </h1>
        <p class="mt-3 text-base leading-relaxed text-ink-muted">
          Kapih Expence tracker brings shared family bills, personal spending, category budgets, and family settlements into one calm Android app.
        </p>
      </div>

      <!-- One-by-One Feature Breakdown -->
      <div class="mt-10 space-y-5">
        <article
          v-for="(feature, idx) in features"
          :key="feature.title"
          class="grid grid-cols-1 gap-6 rounded-2xl border border-black/6 bg-white p-6 shadow-2xs sm:p-8 md:grid-cols-12 md:items-center"
        >
          <div class="md:col-span-8">
            <div class="flex items-center gap-3">
              <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-light text-sm font-bold text-forest">
                0{{ idx + 1 }}
              </span>
              <h2 class="text-xl font-bold text-ink">
                {{ feature.title }}
              </h2>
            </div>

            <p class="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              {{ feature.description }}
            </p>
          </div>

          <ul class="space-y-2 rounded-xl border border-black/5 bg-cream/60 p-4 text-xs font-medium text-ink md:col-span-4">
            <li v-for="point in feature.points" :key="point" class="flex items-start gap-2">
              <svg class="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              <span>{{ point }}</span>
            </li>
          </ul>
        </article>
      </div>

      <!-- Bottom CTA -->
      <div class="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl bg-forest p-7 text-white sm:flex-row sm:items-center sm:p-9">
        <div>
          <h2 class="text-xl font-bold sm:text-2xl">Ready to bring calm to your family finances?</h2>
          <p class="mt-1.5 text-sm text-white/80">Start free on Google Play and upgrade anytime as your household grows.</p>
        </div>
        <div class="flex flex-wrap gap-3">
          <NuxtLink
            to="/#pricing"
            class="inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-forest transition-colors hover:bg-sage-light sm:text-sm"
          >
            View pricing
          </NuxtLink>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
const features = [
  {
    title: 'Household & personal tracking',
    description: 'Log every daily expense with a category, payment mode, date, and optional note. Choose whether an entry belongs to the shared Household ledger or stays Personal and visible only to you.',
    points: [
      '1-tap Household vs. Personal toggle',
      'Tag UPI, Cash, Credit Card, Debit Card & Bank Transfer',
      'Separate totals without mixing private spending'
    ]
  },
  {
    title: 'Category budgets',
    description: 'Set monthly spending limits for groceries, bills, food, medical, and custom categories. Live progress bars show whether your home is on track, near limit, or over budget.',
    points: [
      'Visual monthly progress per category',
      'Clear on-track and near-limit indicators',
      'Helps prevent end-of-month surprises'
    ]
  },
  {
    title: 'Credit & Debit ledger',
    description: 'Record money lent to or borrowed from relatives, neighbors, or other families. Keep a clean running balance of "You will get" and "You will give" so settling up is always clear.',
    points: [
      'Dedicated Credit & Debit summary cards',
      'Track balances across multiple families',
      'Available on Free, Pro, and Max plans'
    ]
  },
  {
    title: 'Recurring transactions',
    description: 'Automate rent, school fees, maid salaries, subscriptions, and monthly utility bills. Pick daily, weekly, monthly, or yearly schedules and pause or stop them whenever needed.',
    points: [
      'Daily, weekly, monthly, and yearly cycles',
      '1 active recurring entry on Free',
      'Unlimited recurring entries on Pro & Max'
    ]
  },
  {
    title: 'Expense & budget alerts',
    description: 'Stay informed in real time without constantly checking the app. Receive alerts when a household member logs a new expense or when a category approaches its monthly budget.',
    points: [
      'Instant new-expense notifications',
      'Early warnings before a budget runs low',
      'Included across all plans'
    ]
  },
  {
    title: 'Custom categories',
    description: 'Tailor your ledger to how your home actually spends. Create custom categories for festival shopping, pooja items, tuition, or pet care with your preferred colors and icons.',
    points: [
      'Up to 10 custom categories on Pro',
      'Unlimited custom categories on Max',
      'Clean visual pills for quick entry'
    ]
  },
  {
    title: 'Members & multi-family management',
    description: 'Invite family members with simple roles and switch smoothly between multiple homes or organizations—whether you are managing your own household or helping parents.',
    points: [
      'Join multiple families as a member on any plan',
      'Own up to 2 families (Free), 5 (Pro), or Unlimited (Max)',
      'Per-member spending breakdown on the home screen'
    ]
  }
]
</script>
