<template>
  <section
    class="box-border overflow-hidden bg-[radial-gradient(ellipse_60%_55%_at_70%_55%,#FFFFFF_0%,#F4F4F1_70%)] font-['Inter',system-ui,sans-serif] leading-[normal] text-[#121815]"
  >
    <div class="mx-auto box-border max-w-[1280px] px-5 pt-7 pb-11 sm:px-8 sm:pt-9 sm:pb-[52px] min-[1001px]:px-10 min-[1001px]:pt-10 min-[1001px]:pb-14">
      <div class="grid grid-cols-1 items-center gap-6 min-[1001px]:grid-cols-2">
        <!-- Left Copy -->
        <div>
          <NuxtLink
            to="/features"
            class="box-border inline-flex max-w-full items-center gap-2 rounded-full border border-[#E4E6E1] bg-white py-1.5 pr-3.5 pl-[7px] text-[13px] font-medium text-[#121815] no-underline transition-colors hover:border-[#C7CEC9] sm:gap-[10px] sm:py-[7px] sm:pr-[18px] sm:pl-2 sm:text-[15px]"
          >
            <span class="flex-none rounded-full bg-[#2C5A4D] px-2 py-1 font-['JetBrains_Mono',monospace] text-[10px] font-medium tracking-[0.06em] text-white sm:px-[10px] sm:py-[5px] sm:text-[11px]">
              NEW
            </span>
            <span>Budgets, recurring entries and monthly reports</span>
            <svg
              class="flex-none"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#121815"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </NuxtLink>

          <h1 class="mt-6 max-w-[560px] text-[clamp(36px,9.5vw,46px)] leading-none font-extrabold tracking-[-0.05em] text-[#121815] sm:mt-[30px] sm:text-[clamp(42px,6.5vw,58px)] min-[1001px]:text-[clamp(52px,5.2vw,68px)] min-[1360px]:text-[68px]">
            The whole family’s money,<br>
            <span class="text-[#2C5A4D]">in one calm place.</span>
          </h1>

          <p class="mt-[22px] max-w-[560px] text-[17px] leading-[1.65] text-[#4F5B55] sm:mt-8 sm:text-[20px]">
            Kapih Expense Tracker tracks shared household spending and your own, helps you plan with budgets by category, and shows you who spent what.
          </p>

          <div class="mt-7 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-4">
            <a
              href="#pricing"
              class="inline-flex h-12 items-center gap-[10px] rounded-full bg-[#2C5A4D] pr-[22px] pl-[18px] text-white no-underline transition-colors hover:bg-[#23493E]"
            >
              <svg
                class="h-5 w-5 shrink-0"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.335V3.149c0-.517.224-.998.61-1.335zm11.24 11.243l2.63 2.63-9.95 5.667 7.32-8.297zm3.666-2.088l2.587 1.473c.796.453.796 1.663 0 2.116l-2.587 1.473-2.912-2.531 2.912-2.531zM7.53 2.646l9.95 5.667-2.63 2.63-7.32-8.297z" />
              </svg>
              <span class="flex flex-col leading-[1.1]">
                <span class="text-[10px] font-medium">Get it on</span>
                <span class="text-[15px] font-semibold tracking-[-0.01em]">Google Play</span>
              </span>
            </a>

            <NuxtLink
              to="/features"
              class="inline-flex h-12 items-center rounded-full border border-[#E4E6E1] bg-white px-[22px] text-[15px] font-semibold text-[#121815] no-underline transition-colors hover:border-[#C7CEC9] hover:bg-[#F9FAF8]"
            >
              See all features
            </NuxtLink>
          </div>

          <div class="mt-7 font-['JetBrains_Mono',monospace] text-[12px] tracking-[0.1em] text-[#56635D] uppercase sm:mt-9 sm:text-[14px] sm:tracking-[0.12em]">
            Household · Personal · Budgets · Reports
          </div>
        </div>

        <!-- Right Phone & Floating Cards Stage -->
        <div class="relative mt-10 flex w-full flex-col items-center gap-4 sm:mx-auto sm:mt-12 sm:flex sm:h-[565px] sm:w-full sm:flex-row sm:items-start sm:justify-center min-[760px]:h-[680px] min-[1001px]:m-0 min-[1001px]:h-[462px] min-[1100px]:h-[510px] min-[1200px]:h-[578px] min-[1340px]:h-[626px] min-[1400px]:block min-[1400px]:h-[680px] min-[1400px]:w-[640px] min-[1400px]:max-w-full">
          <div class="contents sm:relative sm:block sm:h-[680px] sm:w-[688px] sm:flex-none sm:origin-top sm:scale-[0.83] min-[760px]:scale-100 min-[1001px]:scale-[0.67] min-[1100px]:scale-[0.75] min-[1200px]:scale-[0.85] min-[1340px]:scale-[0.92] min-[1400px]:left-[-24px] min-[1400px]:scale-100">
            <!-- Phone Mockup -->
            <div class="relative box-border h-[650px] w-full max-w-[310px] overflow-hidden rounded-[46px] border-[7px] border-[#121815] bg-[#F3F3F0] px-[14px] pt-[10px] pb-0 text-[#121815] shadow-[0_40px_70px_rgba(18,24,21,0.18)] sm:absolute sm:top-0 sm:left-[189px] sm:w-[310px]">
            <!-- Phone Status Bar & Dynamic Island -->
            <div class="mb-2.5 grid grid-cols-3 items-center px-1.5">
              <span class="justify-self-start text-[11px] font-bold tracking-tight text-[#121815]">9:41</span>
              <div class="flex h-[18px] w-[82px] items-center justify-end justify-self-center rounded-full bg-[#121815] px-2" aria-hidden="true">
                <span class="h-1.5 w-1.5 rounded-full bg-[#24302C]" />
              </div>
              <div class="flex items-center gap-1 justify-self-end text-[#121815]" aria-hidden="true">
                <svg class="h-2.5 w-2.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M2 20h3v-4H2v4zm5 0h3v-8H7v8zm5 0h3V8h-3v12zm5 0h3V4h-3v16z" />
                </svg>
                <svg class="h-2.5 w-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
                  <path d="M5 12.55a11 11 0 0 1 14.08 0" />
                  <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
                  <circle cx="12" cy="19.5" r="1" fill="currentColor" stroke="none" />
                </svg>
                <svg class="h-2.5 w-3.5" viewBox="0 0 24 14" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="1" y="2" width="18" height="10" rx="2" />
                  <rect x="3" y="4" width="13" height="6" rx="1" fill="currentColor" stroke="none" />
                  <path d="M21 5v4" stroke-linecap="round" />
                </svg>
              </div>
            </div>

            <!-- Header -->
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <div class="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#DCE8E2] text-[11px] font-bold text-[#2C5A4D]">
                  A
                </div>
                <div class="min-w-0">
                  <div class="text-[9px] text-[#56635D]">
                    Namaste, Anita
                  </div>
                  <div class="truncate text-[12px] font-bold leading-tight">
                    Sharma Parivar
                  </div>
                </div>
              </div>
              <div class="flex items-center gap-1.5" aria-hidden="true">
                <span class="relative flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#121815] shadow-2xs">
                  <svg class="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                  </svg>
                  <span class="absolute top-1 right-1.5 h-1.5 w-1.5 rounded-full bg-[#C9553F]" />
                </span>
                <span class="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#121815] shadow-2xs">
                  <svg class="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </span>
              </div>
            </div>

            <!-- Segmented Switch -->
            <div class="mt-2.5 flex rounded-[11px] bg-[#E6EBE7] p-[3px] text-[10px] font-semibold">
              <div class="flex-1 rounded-[8px] bg-white py-[5px] text-center text-[#121815] shadow-2xs">
                Household
              </div>
              <div class="flex-1 py-[5px] text-center text-[#56635D]">
                Personal
              </div>
            </div>

            <!-- Spend Summary Card -->
            <div class="mt-2.5 rounded-[18px] bg-[#2C5A4D] p-3.5 text-white">
              <div class="text-[10px] opacity-90">
                Household spend · November
              </div>
              <div class="mt-0.5 text-[28px] font-extrabold leading-tight tracking-[-0.03em]">
                ₹48,260
              </div>
              <div class="mt-0.5 text-[10px] opacity-85">
                of ₹65,000 budget · ₹16,740 left
              </div>
              <div class="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                <div class="h-full w-[74%] rounded-full bg-white" />
              </div>
              <div class="mt-2.5 flex gap-2 text-[10px] font-semibold">
                <div class="flex-1 rounded-[10px] bg-white py-[7px] text-center text-[#121815]">
                  + Add
                </div>
                <div class="flex-1 rounded-[10px] bg-[#DCE8E2] py-[7px] text-center text-[#121815]">
                  Monthly report
                </div>
              </div>
            </div>

            <!-- Credit & Debit Card -->
            <div class="mt-2.5 rounded-[16px] bg-white p-2.5">
              <div class="flex items-center justify-between text-[11px] font-bold">
                <span class="flex items-center gap-1.5">
                  <svg class="h-3 w-3 text-[#2C5A4D]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="m17 2 4 4-4 4" />
                    <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
                    <path d="m7 22-4-4 4-4" />
                    <path d="M21 13v1a4 4 0 0 1-4 4H3" />
                  </svg>
                  <span>Credit &amp; Debit</span>
                </span>
                <span class="text-[9px] font-medium text-[#2C5A4D]">View details ›</span>
              </div>
              <div class="mt-2 flex gap-2">
                <div class="flex-1 rounded-[10px] bg-[#DCE8E2] p-2">
                  <div class="text-[8px] text-[#3F4B46]">
                    You will get
                  </div>
                  <div class="text-[13px] font-bold text-[#2C5A4D]">
                    ₹12,500
                  </div>
                  <div class="text-[7.5px] text-[#3F4B46]">
                    With other families
                  </div>
                </div>
                <div class="flex-1 rounded-[10px] bg-[#FBE4DF] p-2">
                  <div class="text-[8px] text-[#7A3A2E]">
                    You will give
                  </div>
                  <div class="text-[13px] font-bold text-[#B03A2A]">
                    ₹4,000
                  </div>
                  <div class="text-[7.5px] text-[#7A3A2E]">
                    With other families
                  </div>
                </div>
              </div>
            </div>

            <!-- Household, by member -->
            <div class="mt-2.5 mb-1.5 flex items-center justify-between">
              <span class="text-[11px] font-bold">Household, by member</span>
              <span class="text-[9px] font-semibold text-[#2C5A4D]">See all</span>
            </div>
            <div class="grid grid-cols-4 gap-1.5">
              <div class="rounded-[12px] bg-white px-1 py-1.5 text-center">
                <div class="mx-auto flex h-5 w-5 items-center justify-center rounded-full bg-[#D8EAE1] text-[8px] font-bold text-[#2C5A4D]">
                  A
                </div>
                <div class="mt-1 text-[8px] text-[#56635D]">
                  You
                </div>
                <div class="text-[10px] font-bold">
                  ₹18.4k
                </div>
              </div>
              <div class="rounded-[12px] bg-white px-1 py-1.5 text-center">
                <div class="mx-auto flex h-5 w-5 items-center justify-center rounded-full bg-[#DCE3F7] text-[8px] font-bold text-[#2D4478]">
                  R
                </div>
                <div class="mt-1 text-[8px] text-[#56635D]">
                  Rakesh
                </div>
                <div class="text-[10px] font-bold">
                  ₹21.2k
                </div>
              </div>
              <div class="rounded-[12px] bg-white px-1 py-1.5 text-center">
                <div class="mx-auto flex h-5 w-5 items-center justify-center rounded-full bg-[#F5E7C8] text-[8px] font-bold text-[#7A5B18]">
                  D
                </div>
                <div class="mt-1 text-[8px] text-[#56635D]">
                  Dadaji
                </div>
                <div class="text-[10px] font-bold">
                  ₹5.9k
                </div>
              </div>
              <div class="rounded-[12px] bg-white px-1 py-1.5 text-center">
                <div class="mx-auto flex h-5 w-5 items-center justify-center rounded-full bg-[#F5D6D3] text-[8px] font-bold text-[#7E2B24]">
                  M
                </div>
                <div class="mt-1 text-[8px] text-[#56635D]">
                  Meera
                </div>
                <div class="text-[10px] font-bold">
                  ₹2.9k
                </div>
              </div>
            </div>

            <!-- Recent household -->
            <div class="mt-2.5 mb-1 flex items-center justify-between">
              <span class="text-[11px] font-bold">Recent household</span>
              <span class="text-[9px] font-semibold text-[#2C5A4D]">See all</span>
            </div>
            <div class="space-y-1">
              <div class="flex items-center justify-between py-0.5 text-[10px]">
                <div class="flex items-center gap-2">
                  <span class="flex h-6 w-6 items-center justify-center rounded-lg bg-[#E3EFE9] text-[#2C5A4D]" aria-hidden="true">
                    <svg class="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <circle cx="8" cy="21" r="1" />
                      <circle cx="19" cy="21" r="1" />
                      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                    </svg>
                  </span>
                  <span>
                    <b>Groceries</b><br>
                    <span class="text-[8.5px] text-[#56635D]">Rakesh · Today</span>
                  </span>
                </div>
                <b>-₹1,240</b>
              </div>

              <div class="flex items-center justify-between py-0.5 text-[10px]">
                <div class="flex items-center gap-2">
                  <span class="flex h-6 w-6 items-center justify-center rounded-lg bg-[#E5E9F5] text-[#2D4478]" aria-hidden="true">
                    <svg class="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
                      <path d="M8 7h8M8 11h8M8 15h5" />
                    </svg>
                  </span>
                  <span>
                    <b>Electricity bill</b><br>
                    <span class="text-[8.5px] text-[#56635D]">You · Yesterday</span>
                  </span>
                </div>
                <b>-₹3,450</b>
              </div>

              <div class="flex items-center justify-between py-0.5 text-[10px]">
                <div class="flex items-center gap-2">
                  <span class="flex h-6 w-6 items-center justify-center rounded-lg bg-[#FDF1E7] text-[#9A5B25]" aria-hidden="true">
                    <svg class="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                      <path d="M7 2v20" />
                      <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
                    </svg>
                  </span>
                  <span>
                    <b>Milk &amp; dairy</b><br>
                    <span class="text-[8.5px] text-[#56635D]">Dadaji · 2 days ago</span>
                  </span>
                </div>
                <b>-₹420</b>
              </div>
            </div>

            <!-- Bottom Tab Bar -->
            <div class="absolute right-0 bottom-0 left-0 box-border flex h-[64px] flex-col justify-between border-t border-[#E6E8E3] bg-white px-6 pt-1.5 pb-1.5 text-[9px] text-[#56635D]">
              <div class="flex items-center justify-between">
              <span class="flex flex-col items-center gap-[3px] font-bold text-[#2C5A4D]">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 11l9-8 9 8M5 9.5V21h14V9.5" />
                </svg>
                Home
              </span>
              <span class="flex flex-col items-center gap-[3px]">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  aria-hidden="true"
                >
                  <path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01" />
                </svg>
                Ledger
              </span>
              <span class="-mt-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#2C5A4D]">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#fff"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
              <span class="flex flex-col items-center gap-[3px]">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  aria-hidden="true"
                >
                  <path d="M6 20V11M12 20V4M18 20v-6" />
                </svg>
                Reports
              </span>
              <span class="flex flex-col items-center gap-[3px]">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                Family
              </span>
              </div>
              <div class="mx-auto h-1 w-22 rounded-full bg-[#121815]/20" aria-hidden="true" />
            </div>
          </div>

          <!-- Top-left Floating Card -->
          <div class="relative box-border flex w-full max-w-[310px] items-center gap-[10px] rounded-[20px] bg-white px-3 py-[10px] shadow-[0_16px_40px_rgba(18,24,21,0.14)] sm:absolute sm:top-[70px] sm:left-0 sm:w-[205px]">
            <span class="flex h-9 w-9 flex-none items-center justify-center rounded-[10px] bg-[#2C5A4D]">
              <svg width="20" height="20" viewBox="0 0 40 40" aria-hidden="true">
                <rect x="3" y="9" width="34" height="26" rx="8" fill="#fff" />
                <circle cx="29" cy="22" r="3.2" fill="#2C5A4D" />
              </svg>
            </span>
            <div class="min-w-0">
              <div class="text-[13px] font-semibold">
                Added ₹1,240 · Groceries
              </div>
              <div class="mt-0.5 text-[12px] leading-[1.35] text-[#56635D]">
                by Rakesh · Household
              </div>
            </div>
          </div>

          <!-- Bottom-right Floating Card -->
          <div class="relative box-border w-full max-w-[310px] rounded-[20px] bg-white p-[14px] shadow-[0_16px_40px_rgba(18,24,21,0.14)] sm:absolute sm:right-0 sm:bottom-[110px] sm:w-[205px]">
            <div class="flex items-center gap-[10px] font-['JetBrains_Mono',monospace] text-[10px] tracking-[0.12em] text-[#56635D]">
              <span class="inline-block h-[18px] w-[18px] flex-none rounded-full bg-[#2C5A4D]" />
              MONTHLY REPORT
            </div>
            <div class="mt-[10px] text-[12px] leading-[1.45] text-[#56635D]">
              Where did the household spend this month?
            </div>
            <div class="mt-1.5 text-[14px] leading-[1.4]">
              Groceries &amp; bills led with <b>₹48,260</b>, 74% of November budget.
            </div>
          </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
