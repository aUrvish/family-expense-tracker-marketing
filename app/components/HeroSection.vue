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
            <div class="relative box-border h-[650px] w-full max-w-[310px] overflow-hidden rounded-[46px] border-[7px] border-[#121815] bg-[#F3F3F0] px-[14px] pt-[22px] pb-0 text-[#121815] shadow-[0_40px_70px_rgba(18,24,21,0.18)] sm:absolute sm:top-0 sm:left-[189px] sm:w-[310px]">
            <!-- Header -->
            <div class="flex items-center gap-[10px]">
              <div class="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#DCE8E2] text-[13px] font-bold text-[#2C5A4D]">
                A
              </div>
              <div class="flex-1">
                <div class="text-[13px] font-bold">
                  Welcome, Ashish Mandaliya
                </div>
                <div class="text-[10px] text-[#56635D]">
                  Mandaliya Urvish’s Family
                </div>
              </div>
            </div>

            <!-- Segmented Switch -->
            <div class="mt-3 flex rounded-[11px] bg-[#E6EBE7] p-[3px] text-[11px] font-semibold">
              <div class="flex-1 rounded-[9px] bg-white p-[7px] text-center">
                Household
              </div>
              <div class="flex-1 p-[7px] text-center text-[#56635D]">
                Personal
              </div>
            </div>

            <!-- Spend Summary Card -->
            <div class="mt-[10px] rounded-[22px] bg-[#2C5A4D] p-4 text-white">
              <div class="text-[11px] opacity-90">
                Household spend · December
              </div>
              <div class="mt-0.5 text-[34px] font-extrabold tracking-[-0.03em]">
                ₹300.00
              </div>
              <div class="mt-0.5 text-[11px] opacity-90">
                Tap to set budgets
              </div>
              <div class="mt-[14px] flex gap-2 text-[11px] font-semibold">
                <div class="flex-1 rounded-[11px] bg-white p-[10px] text-center text-[#121815]">
                  + Add
                </div>
                <div class="flex-1 rounded-[11px] bg-[#DCE8E2] p-[10px] text-center text-[#121815]">
                  Monthly report
                </div>
              </div>
            </div>

            <!-- Credit & Debit Card -->
            <div class="mt-[10px] rounded-[18px] bg-white p-3">
              <div class="flex justify-between text-[12px] font-bold">
                <span>Credit &amp; Debit</span>
                <span class="text-[10px] font-medium text-[#2C5A4D]">View details ›</span>
              </div>
              <div class="mt-2 flex gap-2">
                <div class="flex-1 rounded-xl bg-[#DCE8E2] p-[9px]">
                  <div class="text-[9px] text-[#3F4B46]">
                    You will get
                  </div>
                  <div class="text-[15px] font-bold text-[#2C5A4D]">
                    ₹0.00
                  </div>
                </div>
                <div class="flex-1 rounded-xl bg-[#FBE4DF] p-[9px]">
                  <div class="text-[9px] text-[#7A3A2E]">
                    You will give
                  </div>
                  <div class="text-[15px] font-bold text-[#B03A2A]">
                    ₹0.00
                  </div>
                </div>
              </div>
            </div>

            <!-- Household, by member -->
            <div class="mt-3 mb-1.5 text-[12px] font-bold">
              Household, by member
            </div>
            <div class="flex gap-1.5">
              <div class="flex-1 rounded-[13px] bg-white px-1 py-2 text-center">
                <div class="text-[10px] text-[#56635D]">
                  You
                </div>
                <div class="text-[11px] font-bold">
                  ₹0.00
                </div>
              </div>
              <div class="flex-1 rounded-[13px] bg-white px-1 py-2 text-center">
                <div class="text-[10px] text-[#56635D]">
                  Urvish
                </div>
                <div class="text-[11px] font-bold">
                  ₹270.00
                </div>
              </div>
              <div class="flex-1 rounded-[13px] bg-white px-1 py-2 text-center">
                <div class="text-[10px] text-[#56635D]">
                  Ashish
                </div>
                <div class="text-[11px] font-bold">
                  ₹30.00
                </div>
              </div>
            </div>

            <!-- Recent household -->
            <div class="mt-3 mb-1 text-[12px] font-bold">
              Recent household
            </div>
            <div class="flex justify-between py-1.5 text-[11px]">
              <span>
                <b>Dmart</b><br>
                <span class="text-[10px] text-[#56635D]">Urvish · 22 Jan</span>
              </span>
              <b>-₹50.00</b>
            </div>

            <!-- Bottom Tab Bar -->
            <div class="absolute right-0 bottom-0 left-0 box-border flex h-[60px] items-center justify-between border-t border-[#E6E8E3] bg-white px-6 pb-1.5 text-[9px] text-[#56635D]">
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
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" />
                </svg>
                Manage
              </span>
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
                Added ₹50 · Dmart
              </div>
              <div class="mt-0.5 text-[12px] leading-[1.35] text-[#56635D]">
                by Urvish · Household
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
              Medical led with <b>₹200</b>, 67% of December spend.
            </div>
          </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
