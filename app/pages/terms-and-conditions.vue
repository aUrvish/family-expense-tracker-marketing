<template>
  <main class="py-12 sm:py-16">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <NuxtLink to="/" class="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline">
          ← Back to Home
        </NuxtLink>
        <NuxtLink to="/privacy-policy" class="text-sm font-semibold text-forest hover:underline">
          Privacy Policy →
        </NuxtLink>
      </div>

      <article class="mt-6 rounded-2xl border border-black/6 bg-white p-7 shadow-2xs sm:p-10">
        <p class="text-xs font-semibold uppercase tracking-wider text-forest">Legal</p>
        <h1 class="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Terms of Service
        </h1>

        <dl class="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-xl border border-black/6 bg-cream/60 px-4 py-3 text-xs text-ink-muted">
          <div class="flex items-center gap-1.5">
            <dt class="font-semibold text-ink">App:</dt>
            <dd>
              Kapih Expense Tracker
              <code class="ml-1 rounded bg-white px-1.5 py-0.5 font-mono text-[11px] text-ink ring-1 ring-black/6">com.aj.expenses</code>
            </dd>
          </div>
          <div class="flex items-center gap-1.5">
            <dt class="font-semibold text-ink">Developer:</dt>
            <dd>Ashish Mandaliya</dd>
          </div>
          <div class="flex items-center gap-1.5">
            <dt class="font-semibold text-ink">Last updated:</dt>
            <dd>December 10, 2026</dd>
          </div>
        </dl>

        <div class="mt-8 divide-y divide-black/6 text-sm leading-relaxed text-ink-muted">
          <!-- Section 1 -->
          <section class="pb-7">
            <h2 class="text-base font-bold text-ink">1. Acceptance of Terms and Eligibility</h2>
            <p class="mt-2">
              By downloading, installing, registering for, or using <strong class="text-ink">Kapih Expense Tracker</strong>, you agree to these Terms of Service and our
              <NuxtLink to="/privacy-policy" class="font-semibold text-forest underline decoration-forest/30 underline-offset-4 hover:text-forest-hover">Privacy Policy</NuxtLink>.
              If you do not agree, please do not use the app.
            </p>
            <p class="mt-2.5">
              You must be legally able to enter into a binding agreement in your country to use the app.
            </p>
          </section>

          <!-- Section 2 -->
          <section class="py-7">
            <h2 class="text-base font-bold text-ink">2. What the App Offers</h2>
            <p class="mt-2">
              Kapih Expense Tracker is a tool for personal and household money tracking. It includes:
            </p>
            <ul class="mt-2.5 space-y-2">
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span><strong class="text-ink">Home and Dashboard:</strong> An overview of household and personal spending, member breakdowns, and recent transactions.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span><strong class="text-ink">Ledger:</strong> A searchable, filterable history of your income and expenses.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span><strong class="text-ink">Reports:</strong> Charts and spending breakdowns for your household or personal use.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span><strong class="text-ink">Budgets and Recurring Transactions:</strong> Category budget limits and scheduled recurring income or expenses.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span><strong class="text-ink">Credit / Debit Tracking:</strong> Records of money you owe or are owed.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span><strong class="text-ink">Multi-Language and Multi-Currency Support:</strong> Choose your preferred language and currency display.</span>
              </li>
            </ul>
          </section>

          <!-- Section 3 -->
          <section class="py-7">
            <h2 class="text-base font-bold text-ink">3. Family Groups, Invite Codes, and Visibility</h2>
            <ul class="mt-2.5 space-y-2">
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span>You can create a family group or join one using an invite code.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span><strong class="text-ink">Shared</strong> budgets and transactions are visible to all members of that family group.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span><strong class="text-ink">Personal</strong> categories, transactions, and notes are visible only to you.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span>You are responsible for keeping your invite code safe and inviting only people you trust.</span>
              </li>
            </ul>
          </section>

          <!-- Section 4 -->
          <section class="py-7">
            <h2 class="text-base font-bold text-ink">4. Your Content and Financial Disclaimer</h2>
            <ul class="mt-2.5 space-y-2">
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span>You are responsible for the accuracy of the amounts, categories, notes, and records you enter.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span><strong class="text-ink">No financial advice:</strong> Kapih Expense Tracker is an informational tool for tracking expenses and budgets only. It does not provide financial, investment, accounting, tax, or legal advice.</span>
              </li>
            </ul>
          </section>

          <!-- Section 5 -->
          <section class="py-7">
            <h2 class="text-base font-bold text-ink">5. Acceptable Use</h2>
            <p class="mt-2">You agree <strong class="text-ink">not</strong> to:</p>
            <ul class="mt-2.5 space-y-2">
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span>Use the app for anything unlawful, fraudulent, or unauthorized.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span>Try to bypass login security, access another user's or family's data, or disrupt our servers, API, or Firebase services.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span>Copy, reverse engineer, decompile, or redistribute the app, except where the law allows.</span>
              </li>
            </ul>
          </section>

          <!-- Section 6 -->
          <section class="py-7">
            <h2 class="text-base font-bold text-ink">6. External Services</h2>
            <p class="mt-2">
              The app relies on external services to work, including Google Firebase (notifications, analytics, and crash reporting) and Oracle Cloud (hosting for our backend). These services have their own terms and privacy policies. We are not responsible for outages or changes caused by these providers, but we will work to keep the app running smoothly.
            </p>
          </section>

          <!-- Section 7 -->
          <section class="py-7">
            <h2 class="text-base font-bold text-ink">7. Intellectual Property</h2>
            <p class="mt-2">
              The app's code, design, branding, icons, and text belong to <strong class="text-ink">Ashish Mandaliya</strong> or its licensors and are protected by applicable intellectual property laws.
            </p>
            <p class="mt-2.5">
              You are given a limited, non-exclusive, non-transferable, revocable license to use the app for personal, non-commercial household budgeting.
            </p>
          </section>

          <!-- Section 8 -->
          <section class="py-7">
            <h2 class="text-base font-bold text-ink">8. Disclaimer of Warranties</h2>
            <p class="mt-2">
              The app is provided <strong class="text-ink">"AS IS"</strong> and <strong class="text-ink">"AS AVAILABLE"</strong>, without warranties of any kind, whether express or implied. This includes, but is not limited to, warranties of merchantability, fitness for a particular purpose, or uninterrupted availability.
            </p>
          </section>

          <!-- Section 9 -->
          <section class="py-7">
            <h2 class="text-base font-bold text-ink">9. Limitation of Liability</h2>
            <p class="mt-2">
              To the maximum extent permitted by law, <strong class="text-ink">Ashish Mandaliya</strong> is not liable for any indirect, incidental, special, consequential, or punitive damages. This includes loss of data, profits, or any financial discrepancies arising from your use of, or inability to use, the app.
            </p>
          </section>

          <!-- Section 10 -->
          <section class="py-7">
            <h2 class="text-base font-bold text-ink">10. Termination and Account Deletion</h2>
            <ul class="mt-2.5 space-y-2">
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span>We may suspend or end your access if you break these Terms.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span>
                  You may stop using the app at any time by logging out, uninstalling it, or requesting account deletion as described in our
                  <NuxtLink to="/privacy-policy" class="font-semibold text-forest underline decoration-forest/30 underline-offset-4 hover:text-forest-hover">Privacy Policy</NuxtLink>.
                </span>
              </li>
            </ul>
          </section>

          <!-- Section 11 -->
          <section class="py-7">
            <h2 class="text-base font-bold text-ink">11. Changes to These Terms</h2>
            <p class="mt-2">
              We may update these Terms from time to time. The "Last updated" date at the top shows the latest version. Continuing to use the app after changes means you accept the updated Terms.
            </p>
          </section>

          <!-- Section 12 -->
          <section class="py-7">
            <h2 class="text-base font-bold text-ink">12. Governing Law</h2>
            <p class="mt-2">
              These Terms are governed by the laws of <strong class="text-ink">India</strong>, without regard to conflict-of-law principles.
            </p>
          </section>

          <!-- Section 13 -->
          <section class="pt-7">
            <h2 class="text-base font-bold text-ink">13. Contact Us</h2>
            <p class="mt-2">For questions or support about these Terms:</p>
            <div class="mt-3 rounded-xl border border-black/6 bg-cream/60 p-4 text-sm">
              <ul class="space-y-1.5">
                <li>
                  <strong class="text-ink">App:</strong> Kapih Expense Tracker
                  <code class="ml-1 rounded bg-white px-1.5 py-0.5 font-mono text-xs text-ink ring-1 ring-black/6">com.aj.expenses</code>
                </li>
                <li><strong class="text-ink">Developer:</strong> Ashish Mandaliya</li>
                <li>
                  <strong class="text-ink">Email:</strong>
                  <a
                    href="mailto:ajmandaliya290@gmail.com"
                    class="ml-1 font-semibold text-forest underline decoration-forest/30 underline-offset-4 hover:text-forest-hover"
                  >ajmandaliya290@gmail.com</a>
                </li>
              </ul>
            </div>
          </section>
        </div>
      </article>
    </div>
  </main>
</template>

<script setup lang="ts">
useHead({
  title: 'Terms of Service — Kapih Expense Tracker',
  meta: [
    {
      name: 'description',
      content: 'Terms of Service for Kapih Expense Tracker (com.aj.expenses) — eligibility, family group visibility, acceptable use, external services, and governing law.'
    }
  ]
})
</script>
