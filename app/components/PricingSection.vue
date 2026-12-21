<template>
  <section
    id="pricing"
    class="border-t border-[#E4E6E1] bg-white font-['Inter',system-ui,sans-serif] leading-[normal] text-[#121815]"
  >
    <div class="mx-auto box-border max-w-[1200px] px-5 pt-14 pb-16 sm:px-8 sm:pt-[72px] sm:pb-20 min-[1001px]:px-10 min-[1001px]:pt-[88px] min-[1001px]:pb-24">
      <!-- Header & Billing Switch -->
      <div class="flex flex-col gap-7 min-[1001px]:flex-row min-[1001px]:items-end min-[1001px]:justify-between">
        <div class="max-w-[620px]">
          <div class="font-['JetBrains_Mono',monospace] text-[13px] tracking-[0.16em] text-[#56635D] uppercase">
            Pricing
          </div>
          <h2 class="mt-[18px] text-[clamp(34px,8.5vw,44px)] leading-[1.02] font-extrabold tracking-[-0.05em] sm:text-[clamp(42px,6vw,54px)] min-[1001px]:text-[56px]">
            Simple pricing for every <span class="text-[#2C5A4D]">home.</span>
          </h2>
          <p class="mt-4 text-[17px] leading-[1.6] text-[#56635D] sm:text-[19px]">
            Download free from Google Play and upgrade when you need more.
          </p>
        </div>

        <!-- Monthly / Annual Tab Control -->
        <div class="flex items-center">
          <div class="relative inline-grid grid-cols-2 rounded-full border border-[#E4E6E1] bg-[#F3F3F0] p-1">
            <button
              type="button"
              class="cursor-pointer rounded-full px-5 py-2.5 text-[14px] font-semibold transition-colors"
              :class="billing === 'monthly' ? 'bg-[#2C5A4D] text-white' : 'text-[#56635D] hover:text-[#121815]'"
              @click="billing = 'monthly'"
            >
              Monthly
            </button>
            <button
              type="button"
              class="cursor-pointer rounded-full px-5 py-2.5 text-[14px] font-semibold transition-colors"
              :class="billing === 'annual' ? 'bg-[#2C5A4D] text-white' : 'text-[#56635D] hover:text-[#121815]'"
              @click="billing = 'annual'"
            >
              Annual
            </button>
            <span class="pointer-events-none absolute -top-3 right-2 rounded-full bg-[#DCE8E2] px-2.5 py-0.5 font-['JetBrains_Mono',monospace] text-[10px] font-medium tracking-[0.06em] text-[#2C5A4D] uppercase shadow-2xs">
              Save 20%
            </span>
          </div>
        </div>
      </div>

      <!-- 3-Column Pricing Grid -->
      <div class="mt-12 grid grid-cols-1 gap-5 min-[1001px]:mt-14 min-[1001px]:grid-cols-3">
        <article
          v-for="plan in plans"
          :key="plan.name"
          class="box-border flex flex-col justify-between rounded-[28px] p-7 sm:p-8"
          :class="plan.highlighted
            ? 'bg-[linear-gradient(160deg,#0F1F1A_0%,#2C5A4D_160%)] text-white shadow-[0_24px_50px_rgba(18,24,21,0.2)]'
            : 'border border-[#E4E6E1] bg-[#F7F7F4] text-[#121815]'"
        >
          <div>
            <!-- Plan Eyebrow & Badge -->
            <div class="flex items-center justify-between gap-3">
              <span
                class="font-['JetBrains_Mono',monospace] text-[12px] tracking-[0.14em] uppercase"
                :class="plan.highlighted ? 'text-[#8FD6B8]' : 'text-[#56635D]'"
              >
                {{ plan.code }} · {{ plan.name }}
              </span>
              <span
                v-if="plan.badge"
                class="rounded-full bg-[#8FD6B8] px-3 py-1 font-['JetBrains_Mono',monospace] text-[11px] font-medium tracking-[0.06em] text-[#0F1F1A] uppercase"
              >
                {{ plan.badge }}
              </span>
            </div>

            <!-- Plan Name & Tagline -->
            <h3 class="mt-5 text-[28px] font-extrabold tracking-[-0.03em]">
              {{ plan.name }}
            </h3>
            <p
              class="mt-2 text-[15px] leading-[1.55]"
              :class="plan.highlighted ? 'text-white/75' : 'text-[#56635D]'"
            >
              {{ plan.tagline }}
            </p>

            <!-- Price -->
            <div class="mt-6">
              <div class="flex items-baseline gap-2">
                <span class="text-[44px] leading-none font-extrabold tracking-[-0.04em]">
                  {{ billing === 'monthly' ? plan.monthlyPrice : plan.annualPrice }}
                </span>
                <span
                  class="text-[14px] font-medium"
                  :class="plan.highlighted ? 'text-white/70' : 'text-[#56635D]'"
                >
                  {{ billing === 'monthly' ? plan.monthlyPeriod : plan.annualPeriod }}
                </span>
              </div>
              <p
                class="mt-2 h-4 font-['JetBrains_Mono',monospace] text-[11px] tracking-[0.04em]"
                :class="plan.highlighted ? 'text-[#8FD6B8]' : 'text-[#2C5A4D]'"
              >
                <template v-if="billing === 'annual' && plan.annualNote">
                  {{ plan.annualNote }}
                </template>
              </p>
            </div>

            <!-- Feature List -->
            <ul
              class="mt-6 space-y-3 border-t pt-6 text-[14.5px] leading-[1.5]"
              :class="plan.highlighted ? 'border-white/15' : 'border-[#E4E6E1]'"
            >
              <li
                v-for="feature in plan.features"
                :key="feature.text"
                class="flex items-start gap-2.5"
                :class="plan.highlighted
                  ? (feature.included ? 'text-white/90' : 'text-white/45')
                  : (feature.included ? 'text-[#2B2F2D]' : 'text-[#56635D]/60')"
              >
                <svg
                  v-if="feature.included"
                  class="mt-0.5 h-4 w-4 flex-none"
                  :class="plan.highlighted ? 'text-[#8FD6B8]' : 'text-[#2C5A4D]'"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <svg
                  v-else
                  class="mt-0.5 h-4 w-4 flex-none opacity-55"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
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

          <!-- Plan CTA -->
          <div class="mt-8">
            <a
              href="#faq"
              class="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold no-underline transition-colors"
              :class="plan.highlighted
                ? 'bg-white text-[#121815] hover:bg-[#DCE8E2]'
                : 'border border-[#E4E6E1] bg-white text-[#121815] hover:border-[#2C5A4D] hover:text-[#2C5A4D]'"
            >
              <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.335V3.149c0-.517.224-.998.61-1.335zm11.24 11.243l2.63 2.63-9.95 5.667 7.32-8.297zm3.666-2.088l2.587 1.473c.796.453.796 1.663 0 2.116l-2.587 1.473-2.912-2.531 2.912-2.531zM7.53 2.646l9.95 5.667-2.63 2.63-7.32-8.297z" />
              </svg>
              <span>Download on Google Play</span>
            </a>
          </div>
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
    code: '01',
    name: 'Free',
    badge: null,
    tagline: 'For individuals or a couple starting out.',
    monthlyPrice: '$0',
    monthlyPeriod: 'forever',
    annualPrice: '$0',
    annualPeriod: 'forever',
    annualNote: '',
    highlighted: false,
    cta: 'Start free on Android',
    features: [
      { text: '2 family members', included: true },
      { text: '1 active recurring transaction', included: true },
      // TODO: Re-enable Custom categories when ready on roadmap.
      // { text: 'No custom categories', included: false },
      { text: 'Credit & Debit ledger', included: true },
      { text: 'Up to 2 families as owner · join multiple as member', included: true },
      { text: 'Expense & budget alerts', included: true },
      { text: 'Store up to 90 days ledger history', included: true }
    ]
  },
  {
    code: '02',
    name: 'Pro',
    badge: 'Most popular',
    tagline: 'For active households managing daily bills.',
    monthlyPrice: '$4.99',
    monthlyPeriod: '/ month',
    annualPrice: '$3.99',
    annualPeriod: '/ month',
    annualNote: 'Paid annually',
    highlighted: true,
    cta: 'Choose Pro',
    features: [
      { text: 'Up to 5 family members', included: true },
      { text: 'Unlimited recurring transactions', included: true },
      // TODO: Re-enable Custom categories when ready on roadmap.
      // { text: 'Up to 10 custom categories', included: true },
      { text: 'Credit & Debit ledger', included: true },
      { text: 'Up to 5 families as owner · join multiple as member', included: true },
      { text: 'Expense & budget alerts', included: true },
      { text: 'Store up to 1 year ledger history', included: true }
    ]
  },
  {
    code: '03',
    name: 'Max',
    badge: null,
    tagline: 'For joint families, PG homes & power users.',
    monthlyPrice: '$9.99',
    monthlyPeriod: '/ month',
    annualPrice: '$7.99',
    annualPeriod: '/ month',
    annualNote: 'Paid annually',
    highlighted: false,
    cta: 'Choose Max',
    features: [
      { text: 'Unlimited family members', included: true },
      { text: 'Unlimited recurring transactions', included: true },
      // TODO: Re-enable Custom categories when ready on roadmap.
      // { text: 'Unlimited custom categories', included: true },
      { text: 'Credit & Debit ledger', included: true },
      { text: 'Unlimited families as owner · join multiple as member', included: true },
      { text: 'Expense & budget alerts', included: true },
      { text: 'Store up to 5 years ledger history', included: true }
    ]
  }
]
</script>
