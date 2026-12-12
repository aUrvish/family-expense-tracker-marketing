<template>
  <main class="py-12 sm:py-16">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <NuxtLink to="/" class="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline">
          ← Back to Home
        </NuxtLink>
        <NuxtLink to="/terms-and-conditions" class="text-sm font-semibold text-forest hover:underline">
          Terms of Service →
        </NuxtLink>
      </div>

      <article class="mt-6 rounded-2xl border border-black/6 bg-white p-7 shadow-2xs sm:p-10">
        <p class="text-xs font-semibold uppercase tracking-wider text-forest">Legal</p>
        <h1 class="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Privacy Policy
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

        <p class="mt-6 text-sm leading-relaxed text-ink-muted">
          Your privacy matters to us. This policy explains, in simple words, what information Kapih Expense Tracker collects, why we collect it, and what choices you have.
        </p>

        <div class="mt-8 divide-y divide-black/6 text-sm leading-relaxed text-ink-muted">
          <!-- Section 1 -->
          <section class="pb-7">
            <h2 class="text-base font-bold text-ink">1. Summary</h2>
            <div class="mt-3 rounded-xl border border-sage bg-sage-light/60 p-4 sm:p-5">
              <ul class="space-y-2">
                <li class="flex items-start gap-2.5">
                  <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                  <span>We collect only what is needed to run the app: your account details, the expenses you enter, and basic app diagnostics.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                  <span>We <strong class="text-ink">do not</strong> sell your data.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                  <span>We <strong class="text-ink">do not</strong> show ads or use advertising trackers.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                  <span>Your <strong class="text-ink">Personal</strong> entries stay private. Only <strong class="text-ink">Shared</strong> entries are visible to your family group.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                  <span>You can ask us to delete your account and data at any time.</span>
                </li>
              </ul>
            </div>
          </section>

          <!-- Section 2 -->
          <section class="py-7">
            <h2 class="text-base font-bold text-ink">2. Information We Collect</h2>

            <div class="mt-4 space-y-5">
              <div>
                <h3 class="text-sm font-bold text-ink">A. Account information</h3>
                <p class="mt-1.5">When you sign up, sign in, or edit your profile:</p>
                <ul class="mt-2 space-y-1.5">
                  <li class="flex items-start gap-2.5">
                    <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                    <span>Name</span>
                  </li>
                  <li class="flex items-start gap-2.5">
                    <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                    <span>Email address</span>
                  </li>
                  <li class="flex items-start gap-2.5">
                    <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                    <span>Password (sent over secure HTTPS and stored in protected form on our server)</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 class="text-sm font-bold text-ink">B. Financial information you enter</h3>
                <ul class="mt-2 space-y-1.5">
                  <li class="flex items-start gap-2.5">
                    <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                    <span>Transactions (income and expenses): amount, date, category, optional notes</span>
                  </li>
                  <li class="flex items-start gap-2.5">
                    <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                    <span>Budgets and goals</span>
                  </li>
                  <li class="flex items-start gap-2.5">
                    <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                    <span>Recurring transactions</span>
                  </li>
                  <li class="flex items-start gap-2.5">
                    <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                    <span>Credit and debit (debt) records</span>
                  </li>
                  <li class="flex items-start gap-2.5">
                    <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                    <span>Family group details: family name, invite code, and member list</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 class="text-sm font-bold text-ink">C. Notification information</h3>
                <p class="mt-1.5">
                  If you allow notifications, the app uses <strong class="text-ink">Firebase Cloud Messaging (FCM)</strong> to create a device token. We use it to send you family spending alerts, budget alerts, and transaction updates. Received notifications are also saved on your device so you can view them in the app.
                </p>
              </div>

              <div>
                <h3 class="text-sm font-bold text-ink">D. Diagnostic and usage information</h3>
                <p class="mt-1.5">
                  To keep the app stable and improve it, we collect limited technical data through Google Firebase:
                </p>
                <ul class="mt-2 space-y-1.5">
                  <li class="flex items-start gap-2.5">
                    <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                    <span>
                      <strong class="text-ink">Firebase Analytics:</strong> app opens, screen views, notification opens, and session-expiry events, along with identifiers such as user ID, family ID, and user role.
                    </span>
                  </li>
                  <li class="flex items-start gap-2.5">
                    <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                    <span>
                      <strong class="text-ink">Firebase Crashlytics:</strong> crash reports, error details, and the screen you were on when a problem happened.
                    </span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 class="text-sm font-bold text-ink">E. Data stored on your device</h3>
                <p class="mt-1.5">
                  To make the app faster, it saves some data locally on your phone: cached app data (dashboard, reports, categories, family members, debts, recurring items), your login session, and your language and currency choices.
                </p>
              </div>
            </div>
          </section>

          <!-- Section 3 -->
          <section class="py-7">
            <h2 class="text-base font-bold text-ink">3. How We Use Your Information</h2>
            <p class="mt-2">We use your information to:</p>
            <ul class="mt-2.5 space-y-1.5">
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span>Create and manage your account</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span>Save, sync, and show your transactions, budgets, and reports</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span>Let you share selected entries with your family group</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span>Send notifications you have allowed</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span>Fix crashes and improve app performance</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span>Respond to your support and deletion requests</span>
              </li>
            </ul>
          </section>

          <!-- Section 4 -->
          <section class="py-7">
            <h2 class="text-base font-bold text-ink">4. External Services We Use</h2>
            <p class="mt-2">
              We rely on trusted external services to run the app. These are third-party services, not part of the app itself.
            </p>

            <div class="mt-4 overflow-x-auto rounded-xl border border-black/8">
              <table class="min-w-full divide-y divide-black/8 text-left text-sm">
                <thead class="bg-sage-light/70 text-xs font-bold uppercase tracking-wider text-ink">
                  <tr>
                    <th scope="col" class="px-4 py-3">Service</th>
                    <th scope="col" class="px-4 py-3">What it is used for</th>
                    <th scope="col" class="px-4 py-3">Data involved</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-black/6 bg-white">
                  <tr>
                    <td class="px-4 py-3 align-top font-semibold text-ink">Our Backend API (Laravel)</td>
                    <td class="px-4 py-3 align-top">Handles login, saves and syncs your transactions, budgets, reports, and family groups</td>
                    <td class="px-4 py-3 align-top">Account details, financial entries, family ID, login token</td>
                  </tr>
                  <tr>
                    <td class="px-4 py-3 align-top font-semibold text-ink">Oracle Cloud</td>
                    <td class="px-4 py-3 align-top">External cloud hosting provider where our Laravel backend and its data are hosted</td>
                    <td class="px-4 py-3 align-top">Data processed and stored by our backend</td>
                  </tr>
                  <tr>
                    <td class="px-4 py-3 align-top font-semibold text-ink">Firebase Cloud Messaging (Google)</td>
                    <td class="px-4 py-3 align-top">Delivers push notifications</td>
                    <td class="px-4 py-3 align-top">Device token, notification content</td>
                  </tr>
                  <tr>
                    <td class="px-4 py-3 align-top font-semibold text-ink">Firebase Analytics (Google)</td>
                    <td class="px-4 py-3 align-top">Understands app usage and screen navigation</td>
                    <td class="px-4 py-3 align-top">App events, screen names, user ID, family ID, user role</td>
                  </tr>
                  <tr>
                    <td class="px-4 py-3 align-top font-semibold text-ink">Firebase Crashlytics (Google)</td>
                    <td class="px-4 py-3 align-top">Reports crashes and errors</td>
                    <td class="px-4 py-3 align-top">Crash logs, current screen, user ID, family ID, role</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p class="mt-4">
              These providers process data under their own privacy policies. Google's policy is available at
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                class="font-semibold text-forest underline decoration-forest/30 underline-offset-4 hover:text-forest-hover"
              >https://policies.google.com/privacy</a>
              and Oracle's at
              <a
                href="https://www.oracle.com/legal/privacy/"
                target="_blank"
                rel="noopener noreferrer"
                class="font-semibold text-forest underline decoration-forest/30 underline-offset-4 hover:text-forest-hover"
              >https://www.oracle.com/legal/privacy/</a>.
            </p>
            <p class="mt-3">
              We do <strong class="text-ink">not</strong> sell your personal data and we do <strong class="text-ink">not</strong> use advertising SDKs.
            </p>
          </section>

          <!-- Section 5 -->
          <section class="py-7">
            <h2 class="text-base font-bold text-ink">5. Family Sharing and Visibility</h2>
            <ul class="mt-2.5 space-y-2">
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span><strong class="text-ink">Shared entries:</strong> Transactions and budgets marked <strong class="text-ink">Shared</strong> are visible to members of your family group.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span><strong class="text-ink">Personal entries:</strong> Transactions, categories, and notes marked <strong class="text-ink">Personal</strong> are visible only to you.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span><strong class="text-ink">Family separation:</strong> Each family group is separate. Other families cannot see your data.</span>
              </li>
            </ul>
            <p class="mt-3">Please share your invite code only with people you trust.</p>
          </section>

          <!-- Section 6 -->
          <section class="py-7">
            <h2 class="text-base font-bold text-ink">6. Android Permissions</h2>
            <div class="mt-4 overflow-x-auto rounded-xl border border-black/8">
              <table class="min-w-full divide-y divide-black/8 text-left text-sm">
                <thead class="bg-sage-light/70 text-xs font-bold uppercase tracking-wider text-ink">
                  <tr>
                    <th scope="col" class="px-4 py-3">Permission</th>
                    <th scope="col" class="px-4 py-3">Required?</th>
                    <th scope="col" class="px-4 py-3">Why</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-black/6 bg-white">
                  <tr>
                    <td class="px-4 py-3 align-top">
                      <code class="rounded bg-cream px-1.5 py-0.5 font-mono text-xs font-semibold text-ink">INTERNET</code>
                    </td>
                    <td class="px-4 py-3 align-top font-semibold text-ink">Required</td>
                    <td class="px-4 py-3 align-top">To connect to our server and Firebase services</td>
                  </tr>
                  <tr>
                    <td class="px-4 py-3 align-top">
                      <code class="rounded bg-cream px-1.5 py-0.5 font-mono text-xs font-semibold text-ink">POST_NOTIFICATIONS</code>
                    </td>
                    <td class="px-4 py-3 align-top font-medium text-ink-muted">Optional</td>
                    <td class="px-4 py-3 align-top">To show alerts on Android 13 and above</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p class="mt-4">
              The app does <strong class="text-ink">not</strong> access your SMS, contacts, camera, location, or microphone.
            </p>
          </section>

          <!-- Section 7 -->
          <section class="py-7">
            <h2 class="text-base font-bold text-ink">7. Your Choices and Controls</h2>
            <ul class="mt-2.5 space-y-2">
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span><strong class="text-ink">Notifications:</strong> Turn them on or off in your phone settings or in the app's <strong class="text-ink">Manage</strong> screen.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span><strong class="text-ink">Language and currency:</strong> Change them anytime in the app.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span><strong class="text-ink">Logging out:</strong> Clears your login session and cached data from your device.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span><strong class="text-ink">Uninstalling:</strong> Removes all data stored on your device by the app.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span><strong class="text-ink">Access, correction, and deletion:</strong> You can edit your profile in the app, or contact us to request a copy, correction, or deletion of your data.</span>
              </li>
            </ul>
          </section>

          <!-- Section 8 -->
          <section class="py-7">
            <h2 class="text-base font-bold text-ink">8. Data Retention and Account Deletion</h2>
            <ul class="mt-2.5 space-y-2">
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span><strong class="text-ink">On your device:</strong> When you log out or your session expires, the app automatically clears your login token, profile, active family ID, and cached data.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span><strong class="text-ink">On our server:</strong> Your data is kept while your account is active.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span>
                  <strong class="text-ink">To delete your account:</strong> Email us at the address in
                  <a href="#contact-us" class="font-semibold text-forest underline decoration-forest/30 underline-offset-4 hover:text-forest-hover">Section 12 (Contact Us)</a>
                  from your registered email. After we verify your request, your account, profile, and personal financial records will be permanently deleted or anonymized, usually within <strong class="text-ink">30 days</strong>.
                </span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span><strong class="text-ink">Exceptions:</strong> We may keep limited information only if the law requires it.</span>
              </li>
            </ul>
          </section>

          <!-- Section 9 -->
          <section class="py-7">
            <h2 class="text-base font-bold text-ink">9. How We Protect Your Data</h2>
            <ul class="mt-2.5 space-y-2">
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span>All communication with our server and Firebase uses HTTPS/TLS encryption. Unencrypted (HTTP) traffic is disabled in release builds.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span>Requests are authenticated with secure tokens. Expired or invalid sessions are logged out automatically.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                <span>Family data is limited to family members, and personal entries stay private to your account.</span>
              </li>
            </ul>
            <p class="mt-3">
              No method of storing or sending data is 100% secure, but we work to protect your information.
            </p>
          </section>

          <!-- Section 10 -->
          <section class="py-7">
            <h2 class="text-base font-bold text-ink">10. Children's Privacy</h2>
            <p class="mt-2">
              Kapih Expense Tracker is meant for general audiences and is <strong class="text-ink">not directed to children under 13</strong> (or the minimum age of digital consent in your country, such as 16 in the EEA). We do not knowingly collect information from children. If you believe a child has given us personal data, please contact us and we will delete it promptly.
            </p>
          </section>

          <!-- Section 11 -->
          <section class="py-7">
            <h2 class="text-base font-bold text-ink">11. Changes to This Policy</h2>
            <p class="mt-2">
              We may update this policy when the app, our services, or the law changes. The "Last updated" date at the top will always show the latest version. By continuing to use the app after an update, you accept the updated policy.
            </p>
          </section>

          <!-- Section 12 -->
          <section id="contact-us" class="pt-7">
            <h2 class="text-base font-bold text-ink">12. Contact Us</h2>
            <p class="mt-2">For questions, privacy concerns, or data deletion requests:</p>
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
  title: 'Privacy Policy — Kapih Expense Tracker',
  meta: [
    {
      name: 'description',
      content: 'Privacy Policy for Kapih Expense Tracker (com.aj.expenses) — what data we collect, how it is protected, family sharing visibility, and how to delete your account.'
    }
  ]
})
</script>
