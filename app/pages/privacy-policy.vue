<template>
  <main class="py-12 sm:py-16">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <NuxtLink to="/" class="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline">
        ← Back to Home
      </NuxtLink>

      <article class="mt-6 rounded-2xl border border-black/6 bg-white p-7 shadow-2xs sm:p-10">
        <p class="text-xs font-semibold uppercase tracking-wider text-forest">Legal</p>
        <h1 class="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Privacy Policy
        </h1>
        <p class="mt-2 text-xs text-ink-muted">Last updated: December 2026</p>

        <div class="mt-8 space-y-6 text-sm leading-relaxed text-ink-muted">
          <section>
            <h2 class="text-base font-bold text-ink">1. Information we collect</h2>
            <p class="mt-2">
              Kapih Expence tracker collects only the account details and financial entries you choose to record, such as expense amounts, categories, payment modes, family memberships, and optional notes.
            </p>
          </section>

          <section>
            <h2 class="text-base font-bold text-ink">2. Household vs. Personal privacy</h2>
            <p class="mt-2">
              Entries marked as <strong>Household</strong> are visible only to members of that specific family group. Entries marked as <strong>Personal</strong> remain private to your account and are never shared with other family members.
            </p>
          </section>

          <section>
            <h2 class="text-base font-bold text-ink">3. How we use your data</h2>
            <p class="mt-2">
              Your data is used strictly to sync your ledgers across devices, calculate category budgets, send alerts you enable, and generate monthly reports. We never sell or rent your personal financial data to third parties.
            </p>
          </section>

          <section>
            <h2 class="text-base font-bold text-ink">4. Data retention &amp; deletion</h2>
            <p class="mt-2">
              You can export your ledger data or permanently delete your account and all associated records at any time from inside the app settings, or by emailing
              <a href="mailto:support@kapihexpence.com" class="font-semibold text-forest underline">support@kapihexpence.com</a>.
            </p>
          </section>
        </div>
      </article>
    </div>
  </main>
</template>
