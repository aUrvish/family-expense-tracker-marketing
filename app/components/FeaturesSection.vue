<template>
  <section
    id="features"
    class="bg-[#F3F3F0] font-['Inter',system-ui,sans-serif] leading-[normal] text-[#121815]"
  >
    <div class="mx-auto box-border max-w-[1200px] px-5 pt-14 pb-16 sm:px-8 sm:pt-[72px] sm:pb-20 min-[1001px]:px-10 min-[1001px]:pt-[88px] min-[1001px]:pb-24">
      <!-- Section Header -->
      <div class="font-['JetBrains_Mono',monospace] text-[13px] tracking-[0.16em] text-[#56635D] uppercase">
        Features
      </div>
      <h2 class="mt-[18px] text-[clamp(36px,9vw,46px)] leading-[1.02] font-extrabold tracking-[-0.05em] sm:text-[clamp(44px,6.5vw,58px)] min-[1001px]:text-[64px]">
        Everything a household <span class="text-[#2C5A4D]">needs.</span>
      </h2>
      <p class="mt-5 text-[17px] leading-[1.6] text-[#56635D] sm:text-[19px]">
        One app for daily entries, monthly planning and settling up between families.
      </p>

      <!-- Top 3 Feature Cards (01 - 03) -->
      <div class="mt-10 grid grid-cols-1 gap-5 min-[1001px]:mt-14 min-[1001px]:grid-cols-3">
        <!-- 01: Household & personal tracking -->
        <div class="box-border flex min-h-0 min-w-0 flex-col rounded-[28px] border border-[#E4E6E1] bg-white px-6 py-6 sm:px-[30px] sm:pt-[28px] sm:pb-[30px] min-[1001px]:min-h-[260px]">
          <span class="font-['JetBrains_Mono',monospace] text-[13px] text-[#56635D]">01</span>
          <h3 class="pt-7 text-[25px] font-bold tracking-[-0.03em]">
            Household &amp; personal tracking
          </h3>
          <p class="mt-[10px] text-[15.5px] leading-[1.65] text-[#56635D]">
            Log every expense and income with category, date and payment mode: UPI, Cash, Credit Card, Debit Card or Bank Transfer. Share with the household, or keep it private with one tap.
          </p>
          <div class="mt-auto flex flex-wrap gap-2 pt-5">
            <span class="rounded-full bg-[#F0F2EE] px-3 py-1.5 text-[13px] font-medium text-[#2B2F2D]">Shared</span>
            <span class="rounded-full bg-[#F0F2EE] px-3 py-1.5 text-[13px] font-medium text-[#2B2F2D]">Only you</span>
          </div>
        </div>

        <!-- 02: Category budgets -->
        <div class="box-border flex min-h-0 min-w-0 flex-col rounded-[28px] border border-[#E4E6E1] bg-white px-6 py-6 sm:px-[30px] sm:pt-[28px] sm:pb-[30px] min-[1001px]:min-h-[260px]">
          <span class="font-['JetBrains_Mono',monospace] text-[13px] text-[#56635D]">02</span>
          <h3 class="pt-7 text-[25px] font-bold tracking-[-0.03em]">
            Category budgets
          </h3>
          <p class="mt-[10px] text-[15.5px] leading-[1.65] text-[#56635D]">
            Set monthly limits for groceries, utilities and more, and track live progress before the month ends.
          </p>
          <div class="mt-auto pt-5">
            <div class="flex justify-between p-0 text-[13px] font-semibold">
              <span>Groceries</span>
              <span class="font-medium text-[#56635D]">On track · 62%</span>
            </div>
            <div class="mt-1.5 h-1.5 rounded-[3px] bg-[#E9EBE6]">
              <div class="h-full w-[62%] rounded-[3px] bg-[#2C5A4D]" />
            </div>
            <div class="flex justify-between pt-3 text-[13px] font-semibold">
              <span>Utilities</span>
              <span class="font-medium text-[#56635D]">Near limit · 88%</span>
            </div>
            <div class="mt-1.5 h-1.5 rounded-[3px] bg-[#E9EBE6]">
              <div class="h-full w-[88%] rounded-[3px] bg-[#E08A2E]" />
            </div>
          </div>
        </div>

        <!-- 03: Credit & Debit -->
        <div class="box-border flex min-h-0 min-w-0 flex-col rounded-[28px] border border-[#E4E6E1] bg-white px-6 py-6 sm:px-[30px] sm:pt-[28px] sm:pb-[30px] min-[1001px]:min-h-[260px]">
          <span class="font-['JetBrains_Mono',monospace] text-[13px] text-[#56635D]">03</span>
          <h3 class="pt-7 text-[25px] font-bold tracking-[-0.03em]">
            Credit &amp; Debit
          </h3>
          <p class="mt-[10px] text-[15.5px] leading-[1.65] text-[#56635D]">
            Record what you lent and borrowed across relatives, neighbors or other families, with a clear running balance.
          </p>
          <div class="mt-auto flex gap-[10px] pt-5">
            <div class="flex-1 rounded-[14px] bg-[#E3EDE8] px-[14px] py-3 text-[12px]">
              <span class="text-[#3F4B46]">You will get</span>
              <b class="mt-0.5 block text-[19px] tracking-[-0.02em] text-[#2C5A4D]">₹12,500</b>
            </div>
            <div class="flex-1 rounded-[14px] bg-[#FBE4DF] px-[14px] py-3 text-[12px]">
              <span class="text-[#7A3A2E]">You will give</span>
              <b class="mt-0.5 block text-[19px] tracking-[-0.02em] text-[#B03A2A]">₹4,000</b>
            </div>
          </div>
        </div>
      </div>

      <!-- Showcase Feature Card (04 · RECURRING) -->
      <div class="mt-5 box-border flex flex-col items-stretch gap-8 rounded-[32px] border border-[#E4E6E1] bg-white p-5 min-[1001px]:flex-row min-[1001px]:items-center min-[1001px]:gap-10">
        <!-- Dark Left Visual -->
        <div class="relative flex h-auto w-full flex-none flex-col gap-5 overflow-hidden rounded-[26px] bg-[linear-gradient(135deg,#0F1F1A_0%,#2C5A4D_160%)] p-6 shadow-[0_24px_50px_rgba(18,24,21,0.2)] min-[720px]:block min-[720px]:h-[360px] min-[720px]:p-0 min-[1001px]:w-auto min-[1001px]:min-w-0 min-[1001px]:flex-[1.2]">
          <div class="min-[720px]:absolute min-[720px]:top-[34px] min-[720px]:right-[310px] min-[720px]:left-9 min-[1001px]:right-[275px] min-[1140px]:right-[310px]">
            <div class="font-['JetBrains_Mono',monospace] text-[12px] tracking-[0.14em] text-[#8FD6B8]">
              AUTO-SCHEDULED
            </div>
            <div class="mt-[14px] text-[34px] leading-[1.02] font-extrabold tracking-[-0.045em] text-white sm:text-[42px] min-[720px]:text-[46px] min-[1001px]:text-[38px] min-[1140px]:text-[46px]">
              Set it once. <span class="text-[#8FD6B8]">It repeats.</span>
            </div>
          </div>

          <div class="order-3 flex flex-wrap gap-2 min-[720px]:absolute min-[720px]:bottom-8 min-[720px]:left-9">
            <span class="rounded-full bg-white/14 px-3 py-1.5 text-[13px] font-medium text-white">Daily</span>
            <span class="rounded-full bg-white/14 px-3 py-1.5 text-[13px] font-medium text-white">Weekly</span>
            <span class="rounded-full bg-[#8FD6B8] px-3 py-1.5 text-[13px] font-semibold text-[#0F1F1A]">Monthly</span>
            <span class="rounded-full bg-white/14 px-3 py-1.5 text-[13px] font-medium text-white">Yearly</span>
          </div>

          <div class="order-2 flex flex-col gap-3 min-[720px]:contents">
            <div class="box-border flex w-full items-center justify-between rounded-[16px] border border-white/18 bg-white/10 px-4 py-[14px] text-white min-[720px]:absolute min-[720px]:top-16 min-[720px]:right-8 min-[720px]:w-[250px]">
              <div>
                <div class="text-[14px] font-semibold">
                  House Rent
                </div>
                <div class="mt-0.5 text-[12px] opacity-70">
                  Monthly · 1st
                </div>
              </div>
              <b class="text-[15px]">₹18,500</b>
            </div>

            <div class="box-border flex w-full items-center justify-between rounded-[16px] border border-white/18 bg-white/10 px-4 py-[14px] text-white min-[720px]:absolute min-[720px]:top-[152px] min-[720px]:right-8 min-[720px]:w-[250px]">
              <div>
                <div class="text-[14px] font-semibold">
                  Internet &amp; Wi-Fi
                </div>
                <div class="mt-0.5 text-[12px] opacity-70">
                  Monthly · 10th
                </div>
              </div>
              <b class="text-[15px]">₹999</b>
            </div>
          </div>
        </div>

        <!-- Right Description -->
        <div class="min-w-0 flex-1 px-2 pb-2 min-[1001px]:px-0 min-[1001px]:pr-6 min-[1001px]:pb-0">
          <div class="font-['JetBrains_Mono',monospace] text-[12px] tracking-[0.14em] text-[#56635D]">
            04 · RECURRING
          </div>
          <h3 class="mt-4 text-[28px] leading-[1.1] font-extrabold tracking-[-0.04em] sm:text-[34px]">
            Recurring transactions
          </h3>
          <p class="mt-4 text-[16px] leading-[1.7] text-[#56635D]">
            Rent, school fees, maid salaries and utility bills repeat automatically on a daily, weekly, monthly or yearly schedule until you pause or stop them. Choose a start and end date, and the app shows “Repeats every month on the 9th”.
          </p>
        </div>
      </div>

      <!-- Bottom 6 Feature Cards (05 - 10) -->
      <div class="mt-5 grid grid-cols-1 gap-5 min-[1001px]:grid-cols-3">
        <!-- 05: Alerts -->
        <div class="box-border flex min-h-0 min-w-0 flex-col rounded-[28px] border border-[#E4E6E1] bg-white px-6 py-6 sm:px-[30px] sm:pt-[28px] sm:pb-[30px] min-[1001px]:min-h-[260px]">
          <span class="font-['JetBrains_Mono',monospace] text-[13px] text-[#56635D]">05</span>
          <h3 class="pt-7 text-[25px] font-bold tracking-[-0.03em]">
            Alerts
          </h3>
          <p class="mt-[10px] text-[15.5px] leading-[1.65] text-[#56635D]">
            Family spend alerts tell you when anyone logs an expense. Budget alerts warn you when a category nears its limit. Turn each on or off.
          </p>
          <div class="mt-auto pt-5">
            <div class="rounded-xl bg-[#F3F3F0] px-[14px] py-3 text-[13px]">
              Rakesh added <b>₹1,240</b> in Groceries
            </div>
          </div>
        </div>

        <!-- TODO: Re-enable Custom categories when ready on roadmap. -->
        <!--
        <div class="box-border flex min-h-0 min-w-0 flex-col rounded-[28px] border border-[#E4E6E1] bg-white px-6 py-6 sm:px-[30px] sm:pt-[28px] sm:pb-[30px] min-[1001px]:min-h-[260px]">
          <span class="font-['JetBrains_Mono',monospace] text-[13px] text-[#56635D]">06</span>
          <h3 class="pt-7 text-[25px] font-bold tracking-[-0.03em]">
            Custom categories
          </h3>
          <p class="mt-[10px] text-[15.5px] leading-[1.65] text-[#56635D]">
            Create categories, colors and icons for your home, from festival shopping and pooja supplies to tuition and pet care.
          </p>
          <div class="mt-auto flex flex-wrap gap-2 pt-5">
            <span class="rounded-full bg-[#DCE8E2] px-3 py-1.5 text-[13px] font-medium text-[#2B2F2D]">Puja</span>
            <span class="rounded-full bg-[#FBEBD9] px-3 py-1.5 text-[13px] font-medium text-[#2B2F2D]">Tuition</span>
            <span class="rounded-full bg-[#FBE4DF] px-3 py-1.5 text-[13px] font-medium text-[#2B2F2D]">Pets</span>
            <span class="rounded-full border border-dashed border-[#B9C0BA] bg-white px-3 py-1.5 text-[13px] font-medium text-[#2B2F2D]">+ New</span>
          </div>
        </div>
        -->

        <!-- 07: Members & families -->
        <div class="box-border flex min-h-0 min-w-0 flex-col rounded-[28px] border border-[#E4E6E1] bg-white px-6 py-6 sm:px-[30px] sm:pt-[28px] sm:pb-[30px] min-[1001px]:min-h-[260px]">
          <span class="font-['JetBrains_Mono',monospace] text-[13px] text-[#56635D]">07</span>
          <h3 class="pt-7 text-[25px] font-bold tracking-[-0.03em]">
            Members &amp; families
          </h3>
          <p class="mt-[10px] text-[15.5px] leading-[1.65] text-[#56635D]">
            Invite parents, partners or roommates, and switch between families, homes or small organizations. Join another family with an invite code.
          </p>
          <div class="mt-auto pt-5">
            <div class="flex items-center justify-between border-t border-[#E9EBE6] pt-[10px] text-[13px] font-semibold">
              <div class="flex pl-2">
                <span class="-ml-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#DCE8E2] text-[11px] font-semibold">A</span>
                <span class="-ml-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#DDE3F3] text-[11px] font-semibold">R</span>
                <span class="-ml-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#F6E8CC] text-[11px] font-semibold">D</span>
                <span class="-ml-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#F5D9D6] text-[11px] font-semibold">M</span>
              </div>
              Sharma Parivar
            </div>
          </div>
        </div>

        <!-- 08: Reports -->
        <div class="box-border flex min-h-0 min-w-0 flex-col rounded-[28px] border border-[#E4E6E1] bg-white px-6 py-6 sm:px-[30px] sm:pt-[28px] sm:pb-[30px] min-[1001px]:min-h-[260px]">
          <span class="font-['JetBrains_Mono',monospace] text-[13px] text-[#56635D]">08</span>
          <h3 class="pt-7 text-[25px] font-bold tracking-[-0.03em]">
            Reports
          </h3>
          <p class="mt-[10px] text-[15.5px] leading-[1.65] text-[#56635D]">
            See your month by week and by category, with amounts and percentages. Switch between Household and Personal.
          </p>
          <div class="mt-auto pt-5">
            <div class="border-t border-[#E9EBE6] pt-[10px]">
              <div class="flex justify-between py-1.5 text-[13px] font-semibold">
                <span>Groceries</span>
                <span class="font-medium text-[#56635D]">₹6,200 · 42%</span>
              </div>
              <div class="flex justify-between py-1.5 text-[13px] font-semibold">
                <span>Utilities</span>
                <span class="font-medium text-[#56635D]">₹2,850 · 19%</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 09: Spend by member -->
        <div class="box-border flex min-h-0 min-w-0 flex-col rounded-[28px] border border-[#E4E6E1] bg-white px-6 py-6 sm:px-[30px] sm:pt-[28px] sm:pb-[30px] min-[1001px]:min-h-[260px]">
          <span class="font-['JetBrains_Mono',monospace] text-[13px] text-[#56635D]">09</span>
          <h3 class="pt-7 text-[25px] font-bold tracking-[-0.03em]">
            Spend by member
          </h3>
          <p class="mt-[10px] text-[15.5px] leading-[1.65] text-[#56635D]">
            See how much each family member spent this month, without asking.
          </p>
          <div class="mt-auto pt-5">
            <div class="border-t border-[#E9EBE6] pt-[10px]">
              <div class="flex justify-between py-1.5 text-[13px] font-semibold">
                <span>Aarav</span>
                <span class="font-medium text-[#56635D]">₹8,400</span>
              </div>
              <div class="flex justify-between py-1.5 text-[13px] font-semibold">
                <span>Meera</span>
                <span class="font-medium text-[#56635D]">₹5,250</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 10: Ledger & filters -->
        <div class="box-border flex min-h-0 min-w-0 flex-col rounded-[28px] border border-[#E4E6E1] bg-white px-6 py-6 sm:px-[30px] sm:pt-[28px] sm:pb-[30px] min-[1001px]:min-h-[260px]">
          <span class="font-['JetBrains_Mono',monospace] text-[13px] text-[#56635D]">10</span>
          <h3 class="pt-7 text-[25px] font-bold tracking-[-0.03em]">
            Ledger &amp; filters
          </h3>
          <p class="mt-[10px] text-[15.5px] leading-[1.65] text-[#56635D]">
            Search every entry. Filter by expense or income, household or personal, month or date range, category and who added it.
          </p>
          <div class="mt-auto flex flex-wrap gap-2 pt-5">
            <span class="rounded-full bg-[#F0F2EE] px-3 py-1.5 text-[13px] font-medium text-[#2B2F2D]">Expense / Income</span>
            <span class="rounded-full bg-[#F0F2EE] px-3 py-1.5 text-[13px] font-medium text-[#2B2F2D]">Date range</span>
            <span class="rounded-full bg-[#F0F2EE] px-3 py-1.5 text-[13px] font-medium text-[#2B2F2D]">Member</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
