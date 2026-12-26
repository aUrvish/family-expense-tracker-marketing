<template>
  <main class="font-['Inter',system-ui,sans-serif] leading-[normal] text-[#121815]">
    <!-- Page Header -->
    <section class="border-b border-[#E4E6E1] bg-[radial-gradient(ellipse_60%_55%_at_70%_15%,#FFFFFF_0%,#F4F4F1_70%)]">
      <div class="mx-auto box-border max-w-[1200px] px-5 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-16 min-[1001px]:px-10 min-[1001px]:pt-16 min-[1001px]:pb-20">
        <div class="flex flex-col gap-8 min-[1001px]:flex-row min-[1001px]:items-end min-[1001px]:justify-between">
          <div class="max-w-[700px]">
            <div class="inline-flex items-center gap-2 rounded-full border border-[#E4E6E1] bg-white px-3.5 py-1.5 font-['JetBrains_Mono',monospace] text-[12px] font-medium tracking-[0.12em] text-[#2C5A4D] uppercase">
              <span class="h-2 w-2 rounded-full bg-[#2C5A4D]" />
              <span>Pricing · Free, Pro &amp; Max</span>
            </div>

            <h1 class="mt-6 text-[clamp(36px,9vw,48px)] leading-[1.02] font-extrabold tracking-[-0.05em] sm:text-[clamp(46px,6.5vw,58px)] min-[1001px]:text-[64px]">
              Simple pricing for every <span class="text-[#2C5A4D]">home.</span>
            </h1>

            <p class="mt-5 max-w-[600px] text-[17px] leading-[1.6] text-[#56635D] sm:text-[19px]">
              Download free from Google Play and upgrade only when your household needs more members, recurring bills, or longer ledger history.
            </p>
          </div>

          <!-- Monthly / Annual Switch -->
          <div class="flex items-center">
            <div class="relative inline-grid grid-cols-2 rounded-full border border-[#E4E6E1] bg-white p-1 shadow-2xs">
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
      </div>
    </section>

    <!-- 3 Plan Cards -->
    <section class="bg-[#F3F3F0]">
      <div class="mx-auto box-border max-w-[1200px] px-5 pt-12 pb-16 sm:px-8 sm:pt-14 sm:pb-20 min-[1001px]:px-10 min-[1001px]:pt-16 min-[1001px]:pb-24">
        <div class="grid grid-cols-1 gap-5 min-[1001px]:grid-cols-3">
          <article
            v-for="plan in plans"
            :key="plan.name"
            class="box-border flex flex-col justify-between rounded-[28px] p-7 sm:p-8"
            :class="plan.highlighted
              ? 'bg-[linear-gradient(160deg,#0F1F1A_0%,#2C5A4D_160%)] text-white shadow-[0_24px_50px_rgba(18,24,21,0.2)]'
              : 'border border-[#E4E6E1] bg-white text-[#121815] shadow-[0_8px_30px_rgba(18,24,21,0.03)]'"
          >
            <div>
              <!-- Eyebrow & Badge -->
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

              <h2 class="mt-5 text-[28px] font-extrabold tracking-[-0.03em]">
                {{ plan.name }}
              </h2>
              <p
                class="mt-2 text-[15px] leading-[1.55]"
                :class="plan.highlighted ? 'text-white/75' : 'text-[#56635D]'"
              >
                {{ plan.tagline }}
              </p>

              <!-- Price -->
              <div class="mt-6">
                <div class="flex items-baseline gap-2">
                  <span class="text-[46px] leading-none font-extrabold tracking-[-0.04em]">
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

            <div class="mt-8">
              <a
                href="#comparison"
                class="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold no-underline transition-colors"
                :class="plan.highlighted
                  ? 'bg-white text-[#121815] hover:bg-[#DCE8E2]'
                  : 'border border-[#E4E6E1] bg-[#F7F7F4] text-[#121815] hover:border-[#2C5A4D] hover:bg-white hover:text-[#2C5A4D]'"
              >
                <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.335V3.149c0-.517.224-.998.61-1.335zm11.24 11.243l2.63 2.63-9.95 5.667 7.32-8.297zm3.666-2.088l2.587 1.473c.796.453.796 1.663 0 2.116l-2.587 1.473-2.912-2.531 2.912-2.531zM7.53 2.646l9.95 5.667-2.63 2.63-7.32-8.297z" />
                </svg>
                <span>Download on Google Play</span>
              </a>
            </div>
          </article>
        </div>

        <!-- Included in Every Plan Strip -->
        <div class="mt-6 rounded-[24px] border border-[#E4E6E1] bg-white px-6 py-5 sm:px-8">
          <div class="flex flex-col gap-4 min-[1001px]:flex-row min-[1001px]:items-center min-[1001px]:justify-between">
            <span class="font-['JetBrains_Mono',monospace] text-[12px] tracking-[0.14em] text-[#56635D] uppercase">
              Included in every plan
            </span>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="item in includedEverywhere"
                :key="item"
                class="rounded-full bg-[#F0F2EE] px-3.5 py-1.5 text-[13px] font-medium text-[#2B2F2D]"
              >
                {{ item }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Detailed Comparison Matrix -->
    <section
      id="comparison"
      class="border-t border-[#E4E6E1] bg-white"
    >
      <div class="mx-auto box-border max-w-[1200px] px-5 pt-14 pb-16 sm:px-8 sm:pt-[72px] sm:pb-20 min-[1001px]:px-10 min-[1001px]:pt-[88px] min-[1001px]:pb-24">
        <div class="max-w-[620px]">
          <div class="font-['JetBrains_Mono',monospace] text-[13px] tracking-[0.16em] text-[#56635D] uppercase">
            Compare plans
          </div>
          <h2 class="mt-[18px] text-[clamp(32px,7.5vw,42px)] leading-[1.04] font-extrabold tracking-[-0.045em] sm:text-[48px]">
            Everything side by <span class="text-[#2C5A4D]">side.</span>
          </h2>
          <p class="mt-4 text-[17px] leading-[1.6] text-[#56635D]">
            Every household gets the full tracking, reports, and alert experience. Upgrade only for scale and history.
          </p>
        </div>

        <div class="mt-10 overflow-x-auto rounded-[28px] border border-[#E4E6E1] bg-white">
          <table class="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr class="border-b border-[#E4E6E1] bg-[#F7F7F4]">
                <th class="px-6 py-5 font-['JetBrains_Mono',monospace] text-[12px] font-medium tracking-[0.12em] text-[#56635D] uppercase">
                  Capability
                </th>
                <th class="px-6 py-5 text-[15px] font-bold text-[#121815]">
                  Free <span class="ml-1 font-normal text-[#56635D]">($0)</span>
                </th>
                <th class="bg-[#E8F0EC]/70 px-6 py-5 text-[15px] font-bold text-[#2C5A4D]">
                  Pro <span class="ml-1 font-normal text-[#2C5A4D]/80">({{ billing === 'monthly' ? '$4.99/mo' : '$3.99/mo' }})</span>
                </th>
                <th class="px-6 py-5 text-[15px] font-bold text-[#121815]">
                  Max <span class="ml-1 font-normal text-[#56635D]">({{ billing === 'monthly' ? '$9.99/mo' : '$7.99/mo' }})</span>
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#E9EBE6] text-[14.5px]">
              <tr
                v-for="row in comparisonRows"
                :key="row.label"
              >
                <td class="px-6 py-4 font-medium text-[#121815]">
                  {{ row.label }}
                </td>
                <td class="px-6 py-4 text-[#56635D]">
                  {{ row.free }}
                </td>
                <td class="bg-[#E8F0EC]/35 px-6 py-4 font-semibold text-[#121815]">
                  {{ row.pro }}
                </td>
                <td class="px-6 py-4 font-medium text-[#121815]">
                  {{ row.max }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Billing FAQ + Bottom CTA -->
    <section class="border-t border-[#E4E6E1] bg-[#F3F3F0]">
      <div class="mx-auto box-border max-w-[1200px] px-5 pt-14 pb-16 sm:px-8 sm:pt-[72px] sm:pb-20 min-[1001px]:px-10 min-[1001px]:pt-[88px] min-[1001px]:pb-24">
        <div class="grid grid-cols-1 gap-10 min-[1001px]:grid-cols-12 min-[1001px]:gap-12">
          <div class="min-[1001px]:col-span-5">
            <div class="font-['JetBrains_Mono',monospace] text-[13px] tracking-[0.16em] text-[#56635D] uppercase">
              Billing FAQ
            </div>
            <h2 class="mt-[18px] text-[clamp(32px,7.5vw,42px)] leading-[1.04] font-extrabold tracking-[-0.045em] sm:text-[46px]">
              Questions about <span class="text-[#2C5A4D]">plans.</span>
            </h2>
            <p class="mt-4 max-w-[400px] text-[16.5px] leading-[1.6] text-[#56635D]">
              Clear answers before you choose a plan for your home.
            </p>
          </div>

          <div class="space-y-3 min-[1001px]:col-span-7">
            <div
              v-for="(item, index) in billingFaqs"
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

        <!-- Bottom CTA -->
        <div class="mt-14 flex flex-col items-start justify-between gap-7 rounded-[32px] bg-[linear-gradient(155deg,#0F1F1A_0%,#2C5A4D_160%)] p-7 text-white shadow-[0_24px_50px_rgba(18,24,21,0.2)] sm:p-10 min-[1001px]:mt-16 min-[1001px]:flex-row min-[1001px]:items-center min-[1001px]:p-12">
          <div class="max-w-[600px]">
            <div class="font-['JetBrains_Mono',monospace] text-[12px] tracking-[0.14em] text-[#8FD6B8] uppercase">
              Start free
            </div>
            <h2 class="mt-3 text-[28px] leading-[1.08] font-extrabold tracking-[-0.04em] sm:text-[36px]">
              One calm place for the <span class="text-[#8FD6B8]">whole family.</span>
            </h2>
            <p class="mt-3 text-[16px] leading-[1.6] text-white/75">
              See every feature in detail or reach out to support if you have questions for your family.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <NuxtLink
              to="/features"
              class="inline-flex h-12 items-center rounded-full bg-white px-6 text-[15px] font-semibold text-[#121815] no-underline transition-colors hover:bg-[#DCE8E2]"
            >
              Explore features
            </NuxtLink>
            <a
              href="mailto:support@kapihexpence.com"
              class="inline-flex h-12 items-center rounded-full border border-white/20 bg-white/10 px-6 text-[15px] font-semibold text-white no-underline transition-colors hover:bg-white/18"
            >
              Contact support
            </a>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const billing = ref<'monthly' | 'annual'>('annual')
const openIndex = ref<number | null>(0)

const toggle = (index: number) => {
  openIndex.value = openIndex.value === index ? null : index
}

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
    cta: 'Compare Free plan',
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
    annualNote: 'Paid annually · Save 20%',
    highlighted: true,
    cta: 'Compare Pro plan',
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
    annualNote: 'Paid annually · Save 20%',
    highlighted: false,
    cta: 'Compare Max plan',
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

const includedEverywhere = [
  'Household & Personal ledgers',
  'Weekly & category reports',
  'UPI, Cash & Card tracking',
  'Credit & Debit ledger',
  'Family spend & budget alerts'
]

const comparisonRows = [
  { label: 'Family members per household', free: 'Up to 2', pro: 'Up to 5', max: 'Unlimited' },
  { label: 'Families you can own', free: 'Up to 2', pro: 'Up to 5', max: 'Unlimited' },
  { label: 'Join families via invite code', free: 'Multiple', pro: 'Multiple', max: 'Multiple' },
  { label: 'Active recurring transactions', free: '1 active', pro: 'Unlimited', max: 'Unlimited' },
  // TODO: Re-enable Custom categories when ready on roadmap.
  // { label: 'Custom categories & icons', free: '—', pro: 'Up to 10', max: 'Unlimited' },
  { label: 'Ledger history retention', free: '90 days', pro: '1 year', max: '5 years' },
  { label: 'Household & Personal split', free: 'Included', pro: 'Included', max: 'Included' },
  { label: 'Weekly & category reports', free: 'Included', pro: 'Included', max: 'Included' },
  { label: 'Credit & Debit ledger', free: 'Included', pro: 'Included', max: 'Included' },
  { label: 'Expense & budget alerts', free: 'Included', pro: 'Included', max: 'Included' }
]

const billingFaqs = [
  {
    question: 'Is Kapih Expense Tracker free to start?',
    answer: 'Yes. The Free plan is $0 forever with 2 family members, Credit & Debit tracking, category budgets, alerts, reports, and 90 days of ledger history.'
  },
  {
    question: 'How much do I save with Annual billing?',
    answer: 'Annual billing saves 20% compared to monthly billing — Pro drops from $4.99 to $3.99/month, and Max drops from $9.99 to $7.99/month.'
  },
  {
    question: 'Can I manage multiple families on any plan?',
    answer: 'Yes. You can join multiple families as a member on any plan, and own up to 2 families on Free, 5 on Pro, or unlimited families on Max.'
  },
  {
    question: 'Can I switch plans later as my household grows?',
    answer: 'Yes. You can start on Free and upgrade to Pro or Max anytime directly through Google Play when you need more members, recurring bills, or longer history.'
  }
]
</script>
