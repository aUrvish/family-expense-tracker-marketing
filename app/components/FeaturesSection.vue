<template>
  <section
    id="features"
    class="bg-[#F3F3F0] font-['Inter',system-ui,sans-serif] leading-[normal] text-[#121815]"
  >
    <div class="mx-auto box-border max-w-[1200px] px-5 pt-14 pb-16 sm:px-8 sm:pt-[72px] sm:pb-20 lg:px-10 lg:pt-[88px] lg:pb-24">
      <!-- Section Header -->
      <div class="font-['JetBrains_Mono',monospace] text-[13px] tracking-[0.16em] text-[#56635D] uppercase">
        Features
      </div>
      <h2 class="mt-[18px] text-[clamp(36px,9vw,46px)] leading-[1.02] font-extrabold tracking-[-0.05em] sm:text-[clamp(44px,6.5vw,58px)] lg:text-[64px]">
        Everything a household <span class="text-[#2C5A4D]">needs.</span>
      </h2>
      <p class="mt-5 text-[17px] leading-[1.6] text-[#56635D] sm:text-[19px]">
        One app for daily entries, monthly planning and settling up between families.
      </p>

      <!-- Asymmetric 12-Column Modern Bento Grid -->
      <div class="mt-10 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:mt-14 lg:grid-cols-12">
        <!-- 01: Household & personal tracking (Tall Anchor Card: 4 cols x 2 rows) -->
        <div class="box-border flex min-h-0 min-w-0 flex-col justify-between rounded-[28px] bg-[linear-gradient(155deg,#0F1F1A_0%,#2C5A4D_145%)] p-6 text-white shadow-[0_24px_50px_rgba(18,24,21,0.16)] sm:p-8 md:col-span-2 lg:col-span-4 lg:row-span-2">
          <div>
            <div class="flex items-center justify-between">
              <span class="font-['JetBrains_Mono',monospace] text-[13px] text-[#8FD6B8]">01</span>
              <span class="rounded-full bg-white/12 px-3 py-1 text-[11px] font-semibold text-[#8FD6B8]">Core tracking</span>
            </div>
            <h3 class="mt-7 text-[28px] leading-[1.1] font-extrabold tracking-[-0.035em] sm:text-[32px]">
              Household &amp; personal tracking
            </h3>
            <p class="mt-3.5 text-[15.5px] leading-[1.65] text-white/80">
              Log every expense and income with category, date and payment mode: UPI, Cash, Credit Card, Debit Card or Bank Transfer. Share with the household, or keep it private with one tap.
            </p>
          </div>

          <div class="mt-8 space-y-4">
            <div class="rounded-[18px] border border-white/12 bg-white/8 p-4">
              <div class="flex items-center justify-between text-[13px]">
                <span class="font-semibold text-white">Groceries · UPI</span>
                <span class="rounded-full bg-[#8FD6B8] px-2.5 py-0.5 text-[11px] font-bold text-[#0F1F1A]">Shared</span>
              </div>
              <div class="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2.5 text-[13px]">
                <span class="font-semibold text-white/90">Personal gift · Cash</span>
                <span class="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-white">Only you</span>
              </div>
            </div>

            <div class="flex flex-wrap gap-2">
              <span class="rounded-full bg-white/12 px-3.5 py-1.5 text-[13px] font-medium text-white">Shared</span>
              <span class="rounded-full bg-white/12 px-3.5 py-1.5 text-[13px] font-medium text-white">Only you</span>
              <span class="rounded-full bg-white/12 px-3.5 py-1.5 text-[13px] font-medium text-white">UPI &amp; Cash</span>
            </div>
          </div>
        </div>

        <!-- 02: Category budgets (Wide Top-Right Card: 8 cols) -->
        <div class="box-border flex min-h-0 min-w-0 flex-col justify-between gap-6 rounded-[28px] border border-[#E4E6E1] bg-white p-6 sm:flex-row sm:items-center sm:p-7 md:col-span-2 lg:col-span-8">
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-2.5">
              <span class="font-['JetBrains_Mono',monospace] text-[13px] text-[#56635D]">02</span>
              <span class="rounded-full bg-[#F0F2EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#2C5A4D]">Budgets</span>
            </div>
            <h3 class="mt-4 text-[24px] font-bold tracking-[-0.03em]">
              Category budgets
            </h3>
            <p class="mt-2 text-[15px] leading-[1.6] text-[#56635D]">
              Set monthly limits for groceries, utilities and more, and track live progress before the month ends.
            </p>
          </div>

          <div class="w-full shrink-0 rounded-[18px] border border-[#E9EBE6] bg-[#F7F8F4] p-4 sm:w-[240px]">
            <div class="flex justify-between text-[13px] font-semibold">
              <span>Groceries</span>
              <span class="font-medium text-[#2C5A4D]">On track · 62%</span>
            </div>
            <div class="mt-1.5 h-2 rounded-full bg-[#E4E6E1]">
              <div class="h-full w-[62%] rounded-full bg-[#2C5A4D]" />
            </div>
            <div class="mt-3.5 flex justify-between text-[13px] font-semibold">
              <span>Utilities</span>
              <span class="font-medium text-[#B86A1B]">Near limit · 88%</span>
            </div>
            <div class="mt-1.5 h-2 rounded-full bg-[#E4E6E1]">
              <div class="h-full w-[88%] rounded-full bg-[#E08A2E]" />
            </div>
          </div>
        </div>

        <!-- 03: Credit & Debit (4 cols) -->
        <div class="box-border flex min-h-0 min-w-0 flex-col justify-between rounded-[28px] border border-[#E4E6E1] bg-white p-6 sm:p-7 lg:col-span-4">
          <div>
            <div class="flex items-center justify-between">
              <span class="font-['JetBrains_Mono',monospace] text-[13px] text-[#56635D]">03</span>
              <span class="rounded-full bg-[#F0F2EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#2C5A4D]">Balances</span>
            </div>
            <h3 class="mt-4 text-[23px] font-bold tracking-[-0.03em]">
              Credit &amp; Debit
            </h3>
            <p class="mt-2 text-[15px] leading-[1.6] text-[#56635D]">
              Record what you lent and borrowed across relatives, neighbors or other families, with a clear running balance.
            </p>
          </div>
          <div class="mt-5 flex gap-2.5">
            <div class="flex-1 rounded-[14px] bg-[#E3EDE8] px-3.5 py-2.5 text-[12px]">
              <span class="text-[#3F4B46]">You will get</span>
              <b class="mt-0.5 block text-[18px] tracking-[-0.02em] text-[#2C5A4D]">₹12,500</b>
            </div>
            <div class="flex-1 rounded-[14px] bg-[#FBE4DF] px-3.5 py-2.5 text-[12px]">
              <span class="text-[#7A3A2E]">You will give</span>
              <b class="mt-0.5 block text-[18px] tracking-[-0.02em] text-[#B03A2A]">₹4,000</b>
            </div>
          </div>
        </div>

        <!-- 05: Alerts (4 cols) -->
        <div class="box-border flex min-h-0 min-w-0 flex-col justify-between rounded-[28px] border border-[#E4E6E1] bg-white p-6 sm:p-7 lg:col-span-4">
          <div>
            <div class="flex items-center justify-between">
              <span class="font-['JetBrains_Mono',monospace] text-[13px] text-[#56635D]">05</span>
              <span class="rounded-full bg-[#F0F2EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#2C5A4D]">Alerts</span>
            </div>
            <h3 class="mt-4 text-[23px] font-bold tracking-[-0.03em]">
              Alerts
            </h3>
            <p class="mt-2 text-[15px] leading-[1.6] text-[#56635D]">
              Family spend alerts tell you when anyone logs an expense. Budget alerts warn you when a category nears its limit. Turn each on or off.
            </p>
          </div>
          <div class="mt-5 rounded-xl bg-[#F3F3F0] px-3.5 py-2.5 text-[12.5px]">
            Rakesh added <b>₹1,240</b> in Groceries
          </div>
        </div>

        <!-- 04: Recurring transactions Showcase (8 cols) -->
        <div class="box-border flex flex-col justify-between gap-6 rounded-[28px] border border-[#E4E6E1] bg-white p-5 sm:p-6 md:col-span-2 lg:col-span-8 lg:flex-row lg:items-center">
          <div class="flex flex-col justify-between rounded-[22px] bg-[linear-gradient(135deg,#0F1F1A_0%,#2C5A4D_160%)] p-6 text-white lg:w-[54%]">
            <div>
              <div class="font-['JetBrains_Mono',monospace] text-[11px] tracking-[0.14em] text-[#8FD6B8]">
                AUTO-SCHEDULED
              </div>
              <div class="mt-2 text-[28px] leading-[1.06] font-extrabold tracking-[-0.04em] sm:text-[32px]">
                Set it once. <span class="text-[#8FD6B8]">It repeats.</span>
              </div>
            </div>

            <div class="mt-5 space-y-2.5">
              <div class="flex items-center justify-between rounded-[14px] border border-white/15 bg-white/10 px-3.5 py-2.5">
                <div>
                  <div class="text-[13px] font-semibold">House Rent</div>
                  <div class="text-[11px] opacity-70">Monthly · 1st</div>
                </div>
                <b class="text-[14px]">₹18,500</b>
              </div>
              <div class="flex items-center justify-between rounded-[14px] border border-white/15 bg-white/10 px-3.5 py-2.5">
                <div>
                  <div class="text-[13px] font-semibold">Internet &amp; Wi-Fi</div>
                  <div class="text-[11px] opacity-70">Monthly · 10th</div>
                </div>
                <b class="text-[14px]">₹999</b>
              </div>
            </div>

            <div class="mt-5 flex flex-wrap gap-1.5">
              <span class="rounded-full bg-white/14 px-3 py-1 text-[12px] font-medium text-white">Daily</span>
              <span class="rounded-full bg-white/14 px-3 py-1 text-[12px] font-medium text-white">Weekly</span>
              <span class="rounded-full bg-[#8FD6B8] px-3 py-1 text-[12px] font-semibold text-[#0F1F1A]">Monthly</span>
              <span class="rounded-full bg-white/14 px-3 py-1 text-[12px] font-medium text-white">Yearly</span>
            </div>
          </div>

          <div class="min-w-0 flex-1 px-1 lg:px-2">
            <div class="font-['JetBrains_Mono',monospace] text-[12px] tracking-[0.14em] text-[#56635D]">
              04 · RECURRING
            </div>
            <h3 class="mt-3 text-[26px] leading-[1.12] font-extrabold tracking-[-0.035em] sm:text-[28px]">
              Recurring transactions
            </h3>
            <p class="mt-3 text-[15px] leading-[1.65] text-[#56635D]">
              Rent, school fees, maid salaries and utility bills repeat automatically on a daily, weekly, monthly or yearly schedule until you pause or stop them. Choose a start and end date, and the app shows “Repeats every month on the 9th”.
            </p>
          </div>
        </div>

        <!-- 06: Members & families (4 cols) -->
        <div class="box-border flex min-h-0 min-w-0 flex-col justify-between rounded-[28px] border border-[#E4E6E1] bg-white p-6 sm:p-7 lg:col-span-4">
          <div>
            <div class="flex items-center justify-between">
              <span class="font-['JetBrains_Mono',monospace] text-[13px] text-[#56635D]">06</span>
              <span class="rounded-full bg-[#F0F2EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#2C5A4D]">Families</span>
            </div>
            <h3 class="mt-5 text-[24px] font-bold tracking-[-0.03em]">
              Members &amp; families
            </h3>
            <p class="mt-2.5 text-[15px] leading-[1.65] text-[#56635D]">
              Invite parents, partners or roommates, and switch between families, homes or small organizations. Join another family with an invite code.
            </p>
          </div>
          <div class="mt-6 flex items-center justify-between border-t border-[#E9EBE6] pt-4 text-[13px] font-semibold">
            <div class="flex pl-2">
              <span class="-ml-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#DCE8E2] text-[11px] font-semibold">A</span>
              <span class="-ml-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#DDE3F3] text-[11px] font-semibold">R</span>
              <span class="-ml-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#F6E8CC] text-[11px] font-semibold">D</span>
              <span class="-ml-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#F5D9D6] text-[11px] font-semibold">M</span>
            </div>
            Sharma Parivar
          </div>
        </div>

        <!-- TODO: Re-enable Custom categories when ready on roadmap. -->
        <!--
        <div class="box-border flex min-h-0 min-w-0 flex-col rounded-[28px] border border-[#E4E6E1] bg-white px-6 py-6 sm:px-[30px] sm:pt-[28px] sm:pb-[30px]">
          <span class="font-['JetBrains_Mono',monospace] text-[13px] text-[#56635D]">Custom categories</span>
          <p class="mt-[10px] text-[15.5px] leading-[1.65] text-[#56635D]">
            Create categories, colors and icons for your home, from festival shopping and pooja supplies to tuition and pet care.
          </p>
        </div>
        -->

        <!-- 07: Reports (4 cols) -->
        <div class="box-border flex min-h-0 min-w-0 flex-col justify-between rounded-[28px] border border-[#E4E6E1] bg-white p-6 sm:p-7 lg:col-span-4">
          <div>
            <div class="flex items-center justify-between">
              <span class="font-['JetBrains_Mono',monospace] text-[13px] text-[#56635D]">07</span>
              <span class="rounded-full bg-[#F0F2EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#2C5A4D]">Analytics</span>
            </div>
            <h3 class="mt-4 text-[23px] font-bold tracking-[-0.03em]">
              Reports
            </h3>
            <p class="mt-2 text-[15px] leading-[1.6] text-[#56635D]">
              See your month by week and by category, with amounts and percentages. Switch between Household and Personal.
            </p>
          </div>
          <div class="mt-5 border-t border-[#E9EBE6] pt-3">
            <div class="flex justify-between py-1 text-[13px] font-semibold">
              <span>Groceries</span>
              <span class="font-medium text-[#56635D]">₹6,200 · 42%</span>
            </div>
            <div class="flex justify-between py-1 text-[13px] font-semibold">
              <span>Utilities</span>
              <span class="font-medium text-[#56635D]">₹2,850 · 19%</span>
            </div>
          </div>
        </div>

        <!-- 08: Spend by member (4 cols) -->
        <div class="box-border flex min-h-0 min-w-0 flex-col justify-between rounded-[28px] border border-[#E4E6E1] bg-white p-6 sm:p-7 lg:col-span-4">
          <div>
            <div class="flex items-center justify-between">
              <span class="font-['JetBrains_Mono',monospace] text-[13px] text-[#56635D]">08</span>
              <span class="rounded-full bg-[#F0F2EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#2C5A4D]">Members</span>
            </div>
            <h3 class="mt-4 text-[23px] font-bold tracking-[-0.03em]">
              Spend by member
            </h3>
            <p class="mt-2 text-[15px] leading-[1.6] text-[#56635D]">
              See how much each family member spent this month, without asking.
            </p>
          </div>
          <div class="mt-5 border-t border-[#E9EBE6] pt-3">
            <div class="flex justify-between py-1 text-[13px] font-semibold">
              <span>Aarav</span>
              <span class="font-medium text-[#56635D]">₹8,400</span>
            </div>
            <div class="flex justify-between py-1 text-[13px] font-semibold">
              <span>Meera</span>
              <span class="font-medium text-[#56635D]">₹5,250</span>
            </div>
          </div>
        </div>

        <!-- 09: Ledger & filters (4 cols) -->
        <div class="box-border flex min-h-0 min-w-0 flex-col justify-between rounded-[28px] border border-[#E4E6E1] bg-white p-6 sm:p-7 md:col-span-2 lg:col-span-4">
          <div>
            <div class="flex items-center justify-between">
              <span class="font-['JetBrains_Mono',monospace] text-[13px] text-[#56635D]">09</span>
              <span class="rounded-full bg-[#F0F2EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#2C5A4D]">Search</span>
            </div>
            <h3 class="mt-4 text-[23px] font-bold tracking-[-0.03em]">
              Ledger &amp; filters
            </h3>
            <p class="mt-2 text-[15px] leading-[1.6] text-[#56635D]">
              Search every entry. Filter by expense or income, household or personal, month or date range, category and who added it.
            </p>
          </div>
          <div class="mt-5 flex flex-wrap gap-2">
            <span class="rounded-full bg-[#F0F2EE] px-3 py-1.5 text-[13px] font-medium text-[#2B2F2D]">Expense / Income</span>
            <span class="rounded-full bg-[#F0F2EE] px-3 py-1.5 text-[13px] font-medium text-[#2B2F2D]">Date range</span>
            <span class="rounded-full bg-[#F0F2EE] px-3 py-1.5 text-[13px] font-medium text-[#2B2F2D]">Member</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
