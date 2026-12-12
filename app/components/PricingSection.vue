<template>
  <section id="pricing" class="py-14 sm:py-20">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Centered Header -->
      <div class="mx-auto max-w-xl text-center">
        <h2 class="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          Simple pricing for every home
        </h2>
        <p class="mt-2 text-sm text-ink-muted sm:text-base">
          Download free from Google Play and upgrade when you need more.
        </p>

        <!-- Monthly / Annual Tab Control -->
        <div class="mt-6 flex justify-center">
          <div class="relative inline-grid w-64 grid-cols-2 rounded-full border border-black/8 bg-white p-1 shadow-2xs">
            <button
              type="button"
              class="rounded-full py-2 text-xs font-semibold transition-colors sm:text-sm"
              :class="billing === 'monthly' ? 'bg-forest text-white shadow-xs' : 'text-ink-muted hover:text-ink'"
              @click="billing = 'monthly'"
            >
              Monthly
            </button>
            <button
              type="button"
              class="relative rounded-full py-2 text-xs font-semibold transition-colors sm:text-sm"
              :class="billing === 'annual' ? 'bg-forest text-white shadow-xs' : 'text-ink-muted hover:text-ink'"
              @click="billing = 'annual'"
            >
              Annual
            </button>
            <span
              class="pointer-events-none absolute -top-2.5 right-2 rounded-full bg-[#25805E] px-2 py-0.5 text-[10px] font-bold tracking-wide text-white shadow-xs"
            >
              Save 20%
            </span>
          </div>
        </div>
      </div>

      <!-- 3-Column Pricing Grid -->
      <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        <article
          v-for="plan in plans"
          :key="plan.name"
          class="relative flex flex-col justify-between rounded-2xl bg-white p-7"
          :class="plan.highlighted ? 'border-2 border-forest shadow-md' : 'border border-black/8'"
        >
          <div>
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-base font-bold text-ink">{{ plan.name }}</h3>
              <span
                v-if="plan.badge"
                class="rounded-full bg-sage-light px-2.5 py-0.5 text-[11px] font-semibold text-forest"
              >
                {{ plan.badge }}
              </span>
            </div>

            <p class="mt-1 text-xs text-ink-muted">{{ plan.tagline }}</p>

            <div class="mt-4">
              <div class="flex items-baseline gap-1.5">
                <span class="text-3xl font-extrabold tracking-tight text-ink sm:text-[2rem]">
                  {{ billing === 'monthly' ? plan.monthlyPrice : plan.annualPrice }}
                </span>
                <span class="text-xs font-medium text-ink-muted">
                  {{ billing === 'monthly' ? plan.monthlyPeriod : plan.annualPeriod }}
                </span>
              </div>
              <p class="mt-1 h-4 text-[11px] font-medium text-forest">
                <template v-if="billing === 'annual' && plan.annualNote">
                  {{ plan.annualNote }}
                </template>
              </p>
            </div>

            <ul class="mt-5 space-y-2.5 border-t border-black/5 pt-5 text-sm">
              <li
                v-for="feature in plan.features"
                :key="feature.text"
                class="flex items-start gap-2.5"
                :class="feature.included ? 'text-ink-muted' : 'text-ink-muted/65'"
              >
                <svg
                  v-if="feature.included"
                  class="mt-0.5 h-4 w-4 shrink-0 text-forest"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <svg
                  v-else
                  class="mt-0.5 h-4 w-4 shrink-0 text-ink-muted/50"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.25"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
                <span>{{ feature.text }}</span>
              </li>
            </ul>
          </div>

          <!-- TODO: Re-enable the Google Play download button when the app is ready. -->
          <!-- <div class="mt-7">
            <a
              href="#"
              class="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-forest-hover sm:text-sm"
            >
              <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.335V3.149c0-.517.224-.998.61-1.335zm11.24 11.243l2.63 2.63-9.95 5.667 7.32-8.297zm3.666-2.088l2.587 1.473c.796.453.796 1.663 0 2.116l-2.587 1.473-2.912-2.531 2.912-2.531zM7.53 2.646l9.95 5.667-2.63 2.63-7.32-8.297z" />
              </svg>
              <span>Get it on Google Play</span>
            </a>
          </div> -->
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const billing = ref<'monthly' | 'annual'>('annual')

const plans = [
  {
    name: 'Free',
    badge: null,
    tagline: 'For individuals or a couple starting out.',
    monthlyPrice: '$0',
    monthlyPeriod: 'forever',
    annualPrice: '$0',
    annualPeriod: 'forever',
    annualNote: '',
    highlighted: false,
    features: [
      { text: '2 family members', included: true },
      { text: '1 active recurring transaction', included: true },
      { text: 'No custom categories', included: false },
      { text: 'Credit & Debit ledger', included: true },
      { text: 'Up to 2 families as owner · join multiple as member', included: true },
      { text: 'Expense & budget alerts', included: true },
      { text: 'Store up to 90 days ledger history', included: true }
    ]
  },
  {
    name: 'Pro',
    badge: 'Most popular',
    tagline: 'For active households managing daily bills.',
    monthlyPrice: '$4.99',
    monthlyPeriod: '/ month',
    annualPrice: '$3.99',
    annualPeriod: '/ month',
    annualNote: 'Paid annually',
    highlighted: true,
    features: [
      { text: 'Up to 5 family members', included: true },
      { text: 'Unlimited recurring transactions', included: true },
      { text: 'Up to 10 custom categories', included: true },
      { text: 'Credit & Debit ledger', included: true },
      { text: 'Up to 5 families as owner · join multiple as member', included: true },
      { text: 'Expense & budget alerts', included: true },
      { text: 'Store up to 1 year ledger history', included: true }
    ]
  },
  {
    name: 'Max',
    badge: null,
    tagline: 'For joint families, PG homes & power users.',
    monthlyPrice: '$9.99',
    monthlyPeriod: '/ month',
    annualPrice: '$7.99',
    annualPeriod: '/ month',
    annualNote: 'Paid annually',
    highlighted: false,
    features: [
      { text: 'Unlimited family members', included: true },
      { text: 'Unlimited recurring transactions', included: true },
      { text: 'Unlimited custom categories', included: true },
      { text: 'Credit & Debit ledger', included: true },
      { text: 'Unlimited families as owner · join multiple as member', included: true },
      { text: 'Expense & budget alerts', included: true },
      { text: 'Store up to 5 years ledger history', included: true }
    ]
  }
]
</script>
