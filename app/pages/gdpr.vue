<template>
  <main class="py-12 sm:py-16">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <NuxtLink to="/" class="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline">
        ← Back to Home
      </NuxtLink>

      <article class="mt-6 rounded-2xl border border-black/6 bg-white p-7 shadow-2xs sm:p-10">
        <p class="text-xs font-semibold uppercase tracking-wider text-forest">Compliance</p>
        <h1 class="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          GDPR Compliance
        </h1>
        <p class="mt-2 text-xs text-ink-muted">Last updated: December 2026</p>

        <div class="mt-8 space-y-6 text-sm leading-relaxed text-ink-muted">
          <section>
            <h2 class="text-base font-bold text-ink">1. Your rights under GDPR</h2>
            <p class="mt-2">
              If you are located in the European Economic Area (EEA) or UK, you have the right to access, correct, export (data portability), restrict, or request complete erasure of your personal data held by Kapih Expence tracker.
            </p>
          </section>

          <section>
            <h2 class="text-base font-bold text-ink">2. Lawful basis &amp; data minimization</h2>
            <p class="mt-2">
              We process only the minimum data necessary to provide household expense tracking, budget alerts, and ledger synchronization under your explicit consent and contractual service delivery.
            </p>
          </section>

          <section>
            <h2 class="text-base font-bold text-ink">3. Submitting a GDPR request</h2>
            <p class="mt-2">
              You can exercise your rights directly in the app settings or by emailing our support team at
              <a href="mailto:support@kapihexpence.com" class="font-semibold text-forest underline">support@kapihexpence.com</a>.
              We respond to all verified data requests within 30 days.
            </p>
          </section>
        </div>
      </article>
    </div>
  </main>
</template>
