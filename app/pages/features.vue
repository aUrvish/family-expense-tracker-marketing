<template>
  <main class="font-['Inter',system-ui,sans-serif] leading-[normal] text-[#121815]">
    <!-- Hero Page Header -->
    <section class="border-b border-[#E4E6E1] bg-[radial-gradient(ellipse_60%_55%_at_70%_15%,#FFFFFF_0%,#F4F4F1_70%)]">
      <div class="mx-auto box-border max-w-[1200px] px-5 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-16 min-[1001px]:px-10 min-[1001px]:pt-16 min-[1001px]:pb-20">
        <div class="flex flex-col gap-10 min-[1001px]:flex-row min-[1001px]:items-end min-[1001px]:justify-between">
          <div class="max-w-[760px]">
            <div class="inline-flex items-center gap-2 rounded-full border border-[#E4E6E1] bg-white px-3.5 py-1.5 font-['JetBrains_Mono',monospace] text-[12px] font-medium tracking-[0.12em] text-[#2C5A4D] uppercase">
              <span class="h-2 w-2 rounded-full bg-[#2C5A4D]" />
              <span>Product tour · 10 capabilities</span>
            </div>

            <h1 class="mt-6 text-[clamp(36px,9vw,48px)] leading-[1.02] font-extrabold tracking-[-0.05em] sm:text-[clamp(46px,6.5vw,58px)] min-[1001px]:text-[64px]">
              Everything a household needs, <span class="text-[#2C5A4D]">explained simply.</span>
            </h1>

            <p class="mt-5 max-w-[640px] text-[17px] leading-[1.6] text-[#56635D] sm:text-[19px]">
              Kapih Expense Tracker brings shared family bills, personal spending, category budgets, weekly reports, and ledger filters into one calm Android app.
            </p>
          </div>

          <div class="flex flex-wrap gap-3">
            <NuxtLink
              to="/pricing"
              class="inline-flex h-12 items-center rounded-full bg-[#2C5A4D] px-6 text-[15px] font-semibold text-white no-underline transition-colors hover:bg-[#23493E]"
            >
              View pricing
            </NuxtLink>
            <NuxtLink
              to="/docs"
              class="inline-flex h-12 items-center rounded-full border border-[#E4E6E1] bg-white px-6 text-[15px] font-semibold text-[#121815] no-underline transition-colors hover:border-[#2C5A4D] hover:text-[#2C5A4D]"
            >
              Read docs
            </NuxtLink>
          </div>
        </div>

        <!-- Quick Jump Navigation Pills -->
        <div class="mt-10 flex flex-wrap gap-2">
          <a
            v-for="feature in features"
            :key="feature.id"
            :href="`#feature-${feature.num}`"
            class="inline-flex items-center gap-2 rounded-full border border-[#E4E6E1] bg-white px-3.5 py-2 text-[13px] font-medium text-[#2B2F2D] no-underline transition-all hover:border-[#2C5A4D] hover:text-[#2C5A4D]"
          >
            <span class="font-['JetBrains_Mono',monospace] text-[11px] text-[#56635D]">{{ feature.num }}</span>
            <span>{{ feature.shortLabel }}</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Feature Showcase List -->
    <section class="bg-[#F3F3F0]">
      <div class="mx-auto box-border max-w-[1200px] px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-20 min-[1001px]:px-10 min-[1001px]:pt-20 min-[1001px]:pb-24">
        <div class="space-y-6">
          <article
            v-for="(feature, idx) in features"
            :id="`feature-${feature.num}`"
            :key="feature.id"
            class="box-border grid scroll-mt-6 grid-cols-1 gap-8 rounded-[32px] p-6 transition-shadow sm:p-8 min-[1001px]:grid-cols-12 min-[1001px]:items-center min-[1001px]:gap-10 min-[1001px]:p-10"
            :class="feature.dark
              ? 'bg-[linear-gradient(145deg,#0F1F1A_0%,#2C5A4D_165%)] text-white shadow-[0_24px_50px_rgba(18,24,21,0.2)]'
              : 'border border-[#E4E6E1] bg-white text-[#121815] shadow-[0_8px_30px_rgba(18,24,21,0.03)]'"
          >
            <!-- Narrative & Capabilities -->
            <div
              class="min-w-0 min-[1001px]:col-span-6"
              :class="idx % 2 === 1 ? 'min-[1001px]:order-2' : ''"
            >
              <div
                class="font-['JetBrains_Mono',monospace] text-[12px] tracking-[0.14em] uppercase"
                :class="feature.dark ? 'text-[#8FD6B8]' : 'text-[#56635D]'"
              >
                {{ feature.num }} · {{ feature.eyebrow }}
              </div>

              <h2 class="mt-3 text-[26px] leading-[1.1] font-extrabold tracking-[-0.035em] sm:text-[34px]">
                {{ feature.title }}
              </h2>

              <p
                class="mt-4 text-[15.5px] leading-[1.7] sm:text-[16px]"
                :class="feature.dark ? 'text-white/80' : 'text-[#56635D]'"
              >
                {{ feature.description }}
              </p>

              <ul class="mt-6 space-y-2.5 text-[14px] leading-[1.5] font-medium">
                <li
                  v-for="point in feature.points"
                  :key="point"
                  class="flex items-start gap-2.5"
                  :class="feature.dark ? 'text-white/90' : 'text-[#2B2F2D]'"
                >
                  <span
                    class="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full"
                    :class="feature.dark ? 'bg-[#8FD6B8]/20 text-[#8FD6B8]' : 'bg-[#DCE8E2] text-[#2C5A4D]'"
                    aria-hidden="true"
                  >
                    <svg class="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <span>{{ point }}</span>
                </li>
              </ul>
            </div>

            <!-- In-App UI Preview Card -->
            <div
              class="min-w-0 min-[1001px]:col-span-6"
              :class="idx % 2 === 1 ? 'min-[1001px]:order-1' : ''"
            >
              <!-- 01: Household & personal tracking -->
              <div
                v-if="feature.id === 'tracking'"
                class="rounded-[24px] border border-[#E4E6E1] bg-[#F7F7F4] p-5 sm:p-6"
              >
                <div class="flex rounded-[12px] bg-[#E6EBE7] p-1 text-[12px] font-semibold">
                  <div class="flex-1 rounded-[9px] bg-white py-2 text-center text-[#121815] shadow-2xs">
                    Expense
                  </div>
                  <div class="flex-1 py-2 text-center text-[#56635D]">
                    Income
                  </div>
                </div>

                <div class="mt-4 rounded-[18px] border border-[#E9EBE6] bg-white p-4">
                  <div class="text-[11px] font-medium text-[#56635D]">
                    Paid with
                  </div>
                  <div class="mt-2.5 flex flex-wrap gap-2 text-[12px] font-semibold">
                    <span class="rounded-full border border-[#2C5A4D] bg-[#DCE8E2] px-3 py-1 text-[#2C5A4D]">UPI</span>
                    <span class="rounded-full border border-[#E4E6E1] bg-white px-3 py-1 text-[#2B2F2D]">Cash</span>
                    <span class="rounded-full border border-[#E4E6E1] bg-white px-3 py-1 text-[#2B2F2D]">Credit Card</span>
                    <span class="rounded-full border border-[#E4E6E1] bg-white px-3 py-1 text-[#2B2F2D]">Debit Card</span>
                    <span class="rounded-full border border-[#E4E6E1] bg-white px-3 py-1 text-[#2B2F2D]">Bank Transfer</span>
                  </div>
                </div>

                <div class="mt-3 grid grid-cols-2 gap-3">
                  <div class="rounded-[16px] border border-[#2C5A4D] bg-[#E8F0EC] p-3.5">
                    <div class="text-[12px] font-bold text-[#121815]">
                      Household
                    </div>
                    <div class="mt-0.5 text-[11px] text-[#56635D]">
                      Shared family ledger
                    </div>
                  </div>
                  <div class="rounded-[16px] border border-[#E4E6E1] bg-white p-3.5">
                    <div class="text-[12px] font-bold text-[#121815]">
                      Personal
                    </div>
                    <div class="mt-0.5 text-[11px] text-[#56635D]">
                      Hidden from family
                    </div>
                  </div>
                </div>
              </div>

              <!-- 02: Category budgets -->
              <div
                v-else-if="feature.id === 'budgets'"
                class="rounded-[24px] border border-[#E4E6E1] bg-[#F7F7F4] p-5 sm:p-6"
              >
                <div class="rounded-[18px] bg-[#2C5A4D] p-4 text-white">
                  <div class="text-[11px] opacity-85">
                    Household spend · December
                  </div>
                  <div class="mt-1 flex items-baseline justify-between">
                    <span class="text-[28px] font-extrabold tracking-[-0.03em]">₹300.00</span>
                    <span class="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium">Tap to set budgets</span>
                  </div>
                </div>

                <div class="mt-3 space-y-3 rounded-[18px] border border-[#E9EBE6] bg-white p-4">
                  <div>
                    <div class="flex justify-between text-[13px] font-semibold">
                      <span>Groceries</span>
                      <span class="text-[#2C5A4D]">On track · 62%</span>
                    </div>
                    <div class="mt-1.5 h-2 rounded-full bg-[#E9EBE6]">
                      <div class="h-full w-[62%] rounded-full bg-[#2C5A4D]" />
                    </div>
                  </div>
                  <div>
                    <div class="flex justify-between text-[13px] font-semibold">
                      <span>Utilities</span>
                      <span class="text-[#C7771E]">Near limit · 88%</span>
                    </div>
                    <div class="mt-1.5 h-2 rounded-full bg-[#E9EBE6]">
                      <div class="h-full w-[88%] rounded-full bg-[#E08A2E]" />
                    </div>
                  </div>
                </div>
              </div>

              <!-- 03: Credit & Debit -->
              <div
                v-else-if="feature.id === 'credit-debit'"
                class="rounded-[24px] border border-[#E4E6E1] bg-[#F7F7F4] p-5 sm:p-6"
              >
                <div class="rounded-[18px] border border-[#E9EBE6] bg-white p-5">
                  <div class="flex items-center justify-between">
                    <span class="text-[15px] font-bold text-[#121815]">Credit &amp; Debit</span>
                    <span class="rounded-full bg-[#2C5A4D] px-3 py-1 text-[11px] font-semibold text-white">+ Add</span>
                  </div>
                  <div class="mt-4 grid grid-cols-2 gap-3">
                    <div class="rounded-[14px] bg-[#E3EDE8] p-4">
                      <div class="text-[11px] text-[#3F4B46]">
                        You will get
                      </div>
                      <div class="mt-1 text-[22px] font-extrabold tracking-[-0.02em] text-[#2C5A4D]">
                        ₹12,500
                      </div>
                      <div class="mt-1 text-[11px] text-[#56635D]">
                        With other people
                      </div>
                    </div>
                    <div class="rounded-[14px] bg-[#FBE4DF] p-4">
                      <div class="text-[11px] text-[#7A3A2E]">
                        You will give
                      </div>
                      <div class="mt-1 text-[22px] font-extrabold tracking-[-0.02em] text-[#B03A2A]">
                        ₹4,000
                      </div>
                      <div class="mt-1 text-[11px] text-[#7A3A2E]/80">
                        With other people
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- 04: Recurring transactions (Dark Card Showcase) -->
              <div
                v-else-if="feature.id === 'recurring'"
                class="rounded-[24px] border border-white/15 bg-white/10 p-5 backdrop-blur-xs sm:p-6"
              >
                <div class="flex items-center justify-between">
                  <div>
                    <div class="text-[14px] font-semibold text-white">
                      Repeat transaction
                    </div>
                    <div class="mt-0.5 text-[12px] text-white/65">
                      Every month · No end date
                    </div>
                  </div>
                  <div class="flex h-7 w-12 items-center justify-end rounded-full bg-[#8FD6B8] p-1">
                    <span class="h-5 w-5 rounded-full bg-[#0F1F1A]" />
                  </div>
                </div>

                <div class="mt-4 grid grid-cols-4 gap-1.5 rounded-[12px] bg-white/10 p-1 text-center text-[12px] font-medium">
                  <span class="rounded-[9px] py-1.5 text-white/75">Daily</span>
                  <span class="rounded-[9px] py-1.5 text-white/75">Weekly</span>
                  <span class="rounded-[9px] bg-[#8FD6B8] py-1.5 font-semibold text-[#0F1F1A]">Monthly</span>
                  <span class="rounded-[9px] py-1.5 text-white/75">Yearly</span>
                </div>

                <div class="mt-4 space-y-2.5">
                  <div class="flex items-center justify-between rounded-[14px] border border-white/15 bg-white/8 px-4 py-3">
                    <div>
                      <div class="text-[13.5px] font-semibold text-white">
                        House Rent
                      </div>
                      <div class="text-[11px] text-white/65">
                        Monthly · 1st
                      </div>
                    </div>
                    <span class="text-[14px] font-bold text-white">₹18,500</span>
                  </div>
                  <div class="flex items-center justify-between rounded-[14px] border border-white/15 bg-white/8 px-4 py-3">
                    <div>
                      <div class="text-[13.5px] font-semibold text-white">
                        Internet &amp; Wi-Fi
                      </div>
                      <div class="text-[11px] text-white/65">
                        Monthly · 10th
                      </div>
                    </div>
                    <span class="text-[14px] font-bold text-white">₹999</span>
                  </div>
                </div>

                <div class="mt-4 rounded-[12px] bg-[#8FD6B8]/15 px-3.5 py-2.5 text-[12px] leading-[1.45] text-[#8FD6B8]">
                  Repeats every month on the 9th, starting 9 Dec 2026. It won’t stop until you turn it off.
                </div>
              </div>

              <!-- 05: Alerts -->
              <div
                v-else-if="feature.id === 'alerts'"
                class="rounded-[24px] border border-[#E4E6E1] bg-[#F7F7F4] p-5 sm:p-6"
              >
                <div class="space-y-3 rounded-[18px] border border-[#E9EBE6] bg-white p-4">
                  <div class="flex items-center justify-between gap-4">
                    <div>
                      <div class="text-[14px] font-semibold text-[#121815]">
                        Family spend alerts
                      </div>
                      <div class="mt-0.5 text-[12px] text-[#56635D]">
                        Notify this device when a family member logs an expense
                      </div>
                    </div>
                    <div class="flex h-6 w-11 flex-none items-center justify-end rounded-full bg-[#2C5A4D] p-0.5">
                      <span class="h-5 w-5 rounded-full bg-white" />
                    </div>
                  </div>
                  <div class="border-t border-[#E9EBE6] pt-3 flex items-center justify-between gap-4">
                    <div class="text-[14px] font-semibold text-[#121815]">
                      Budget alerts
                    </div>
                    <div class="flex h-6 w-11 flex-none items-center justify-end rounded-full bg-[#2C5A4D] p-0.5">
                      <span class="h-5 w-5 rounded-full bg-white" />
                    </div>
                  </div>
                </div>

                <div class="mt-3 flex items-center gap-3 rounded-[16px] border border-[#E4E6E1] bg-white px-4 py-3 shadow-2xs">
                  <span class="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#DCE8E2] text-[#2C5A4D]">
                    <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                    </svg>
                  </span>
                  <span class="text-[13px] text-[#121815]">Rakesh added <b>₹1,240</b> in Groceries</span>
                </div>
              </div>

              <!-- 06: Categories -->
              <div
                v-else-if="feature.id === 'categories'"
                class="rounded-[24px] border border-[#E4E6E1] bg-[#F7F7F4] p-5 sm:p-6"
              >
                <div class="rounded-[18px] border border-[#E9EBE6] bg-white p-5">
                  <div class="flex items-center justify-between text-[12px] font-semibold text-[#56635D]">
                    <span>Built-in categories</span>
                    <span>Swipe for more</span>
                  </div>
                  <div class="mt-3 flex flex-wrap gap-2 text-[12.5px] font-semibold">
                    <span class="rounded-full bg-[#DCE8E2] px-3 py-1.5 text-[#1D5441]">Bills</span>
                    <span class="rounded-full bg-[#FBEBD9] px-3 py-1.5 text-[#9A5B25]">Food</span>
                    <span class="rounded-full bg-[#E3F3EC] px-3 py-1.5 text-[#17573F]">Grocery</span>
                    <span class="rounded-full bg-[#FCEEEF] px-3 py-1.5 text-[#9B3640]">Fuel</span>
                    <span class="rounded-full bg-[#E7EEF9] px-3 py-1.5 text-[#2D4478]">Insurance</span>
                    <span class="rounded-full bg-[#F3EBF9] px-3 py-1.5 text-[#643A8C]">Entertainment</span>
                    <span class="rounded-full bg-[#FBF2D9] px-3 py-1.5 text-[#7A5B18]">Education</span>
                  </div>
                  <!-- TODO: Re-enable Custom categories when ready on roadmap. -->
                  <!--
                  <div class="mt-4 border-t border-[#E9EBE6] pt-4">
                    <div class="text-[12px] font-semibold text-[#56635D]">
                      Custom categories
                    </div>
                    <div class="mt-2.5 flex flex-wrap gap-2 text-[12.5px] font-medium">
                      <span class="rounded-full bg-[#DCE8E2] px-3 py-1.5 text-[#2B2F2D]">Puja</span>
                      <span class="rounded-full bg-[#FBEBD9] px-3 py-1.5 text-[#2B2F2D]">Tuition</span>
                      <span class="rounded-full bg-[#FBE4DF] px-3 py-1.5 text-[#2B2F2D]">Pets</span>
                      <span class="rounded-full border border-dashed border-[#B9C0BA] bg-white px-3 py-1.5 text-[#2B2F2D]">+ New</span>
                    </div>
                  </div>
                  -->
                </div>
              </div>

              <!-- 07: My families -->
              <div
                v-else-if="feature.id === 'families'"
                class="rounded-[24px] border border-[#E4E6E1] bg-[#F7F7F4] p-5 sm:p-6"
              >
                <div class="rounded-[18px] border border-[#121815] bg-white p-4">
                  <div class="flex items-center gap-3.5">
                    <span class="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-[#DCE8E2] text-[14px] font-bold text-[#2C5A4D]">M</span>
                    <div class="min-w-0 flex-1">
                      <div class="flex items-center gap-2">
                        <span class="truncate text-[14px] font-bold text-[#121815]">Mandaliya Urvish’s Family</span>
                        <span class="rounded-full bg-[#DCE8E2] px-2 py-0.5 text-[10px] font-semibold text-[#2C5A4D]">Active</span>
                      </div>
                      <div class="mt-0.5 text-[12px] text-[#56635D]">
                        3 members · You are member of this family
                      </div>
                    </div>
                  </div>
                </div>

                <div class="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div class="rounded-full bg-[#2C5A4D] py-2.5 text-center text-[13px] font-semibold text-white">
                    + Add family
                  </div>
                  <div class="rounded-full border border-[#121815]/30 bg-white py-2.5 text-center text-[13px] font-semibold text-[#121815]">
                    I have an invite code
                  </div>
                </div>
              </div>

              <!-- 08: Reports (Dark Card Showcase) -->
              <div
                v-else-if="feature.id === 'reports'"
                class="rounded-[24px] border border-white/15 bg-white/10 p-5 backdrop-blur-xs sm:p-6"
              >
                <div class="flex items-baseline justify-between">
                  <div>
                    <div class="text-[11px] text-white/70">
                      Household spend · December
                    </div>
                    <div class="mt-1 text-[28px] font-extrabold tracking-[-0.03em] text-white">
                      ₹300.00
                    </div>
                  </div>
                  <span class="rounded-full bg-[#8FD6B8]/20 px-2.5 py-1 font-['JetBrains_Mono',monospace] text-[10px] text-[#8FD6B8]">WEEKLY VIEW</span>
                </div>

                <!-- Week 1 - Week 4 Vertical Bars -->
                <div class="mt-5 grid grid-cols-4 items-end gap-3 text-center">
                  <div class="flex flex-col items-center gap-1.5">
                    <span class="text-[11px] text-white/70">33%</span>
                    <div class="flex h-20 w-8 items-end overflow-hidden rounded-full bg-white/10 p-1">
                      <div class="h-[38%] w-full rounded-full bg-[#8FD6B8]/55" />
                    </div>
                    <span class="text-[11px] text-white/75">Week 1</span>
                  </div>
                  <div class="flex flex-col items-center gap-1.5">
                    <span class="text-[11px] font-semibold text-[#8FD6B8]">67%</span>
                    <div class="flex h-20 w-8 items-end overflow-hidden rounded-full bg-white/10 p-1">
                      <div class="h-[78%] w-full rounded-full bg-[#8FD6B8]" />
                    </div>
                    <span class="text-[11px] font-semibold text-white">Week 2</span>
                  </div>
                  <div class="flex flex-col items-center gap-1.5">
                    <span class="text-[11px] text-white/60">0%</span>
                    <div class="flex h-20 w-8 items-end overflow-hidden rounded-full bg-white/10 p-1" />
                    <span class="text-[11px] text-white/60">Week 3</span>
                  </div>
                  <div class="flex flex-col items-center gap-1.5">
                    <span class="text-[11px] text-white/60">0%</span>
                    <div class="flex h-20 w-8 items-end overflow-hidden rounded-full bg-white/10 p-1" />
                    <span class="text-[11px] text-white/60">Week 4</span>
                  </div>
                </div>

                <!-- Category Share Bars -->
                <div class="mt-5 space-y-2 border-t border-white/12 pt-4 text-[12px]">
                  <div class="flex justify-between text-white">
                    <span>Medical</span>
                    <span class="text-white/80">₹200.00 · 67%</span>
                  </div>
                  <div class="h-1.5 rounded-full bg-white/15">
                    <div class="h-full w-[67%] rounded-full bg-[#E56B6B]" />
                  </div>
                  <div class="flex justify-between pt-1 text-white">
                    <span>Grocery</span>
                    <span class="text-white/80">₹50.00 · 17%</span>
                  </div>
                  <div class="h-1.5 rounded-full bg-white/15">
                    <div class="h-full w-[17%] rounded-full bg-[#8FD6B8]" />
                  </div>
                </div>
              </div>

              <!-- 09: Spend by member -->
              <div
                v-else-if="feature.id === 'members'"
                class="rounded-[24px] border border-[#E4E6E1] bg-[#F7F7F4] p-5 sm:p-6"
              >
                <div class="flex items-center justify-between text-[13px] font-bold text-[#121815]">
                  <span>Household, by member</span>
                  <span class="text-[11px] font-medium text-[#2C5A4D]">See all</span>
                </div>
                <div class="mt-3 grid grid-cols-3 gap-2.5">
                  <div class="rounded-[16px] border border-[#E9EBE6] bg-white p-3 text-center">
                    <span class="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-[#DCE8E2] text-[12px] font-bold text-[#2C5A4D]">K</span>
                    <div class="mt-2 text-[11px] text-[#56635D]">
                      You
                    </div>
                    <div class="mt-0.5 text-[13px] font-bold text-[#121815]">
                      ₹0.00
                    </div>
                  </div>
                  <div class="rounded-[16px] border border-[#E9EBE6] bg-white p-3 text-center">
                    <span class="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-[#DDE3F3] text-[12px] font-bold text-[#2D4478]">M</span>
                    <div class="mt-2 text-[11px] text-[#56635D]">
                      Urvish
                    </div>
                    <div class="mt-0.5 text-[13px] font-bold text-[#121815]">
                      ₹270.00
                    </div>
                  </div>
                  <div class="rounded-[16px] border border-[#E9EBE6] bg-white p-3 text-center">
                    <span class="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-[#F6E8CC] text-[12px] font-bold text-[#7A5B18]">M</span>
                    <div class="mt-2 text-[11px] text-[#56635D]">
                      Ashish
                    </div>
                    <div class="mt-0.5 text-[13px] font-bold text-[#121815]">
                      ₹30.00
                    </div>
                  </div>
                </div>
              </div>

              <!-- 10: Ledger & filters -->
              <div
                v-else
                class="rounded-[24px] border border-[#E4E6E1] bg-[#F7F7F4] p-5 sm:p-6"
              >
                <div class="rounded-[18px] border border-[#E9EBE6] bg-white p-4">
                  <div class="flex items-center justify-between text-[13px] font-bold text-[#121815]">
                    <span>Filters</span>
                    <span class="text-[11px] font-medium text-[#56635D]">Reset all</span>
                  </div>

                  <div class="mt-3 grid grid-cols-3 rounded-[10px] bg-[#E6EBE7] p-1 text-center text-[11px] font-semibold">
                    <span class="rounded-[8px] bg-white py-1.5 text-[#121815]">All</span>
                    <span class="py-1.5 text-[#56635D]">Expense</span>
                    <span class="py-1.5 text-[#56635D]">Income</span>
                  </div>

                  <div class="mt-2.5 grid grid-cols-2 rounded-[10px] bg-[#E6EBE7] p-1 text-center text-[11px] font-semibold">
                    <span class="rounded-[8px] bg-white py-1.5 text-[#121815]">Month</span>
                    <span class="py-1.5 text-[#56635D]">Date range</span>
                  </div>

                  <div class="mt-3 flex flex-wrap gap-1.5 text-[11px] font-medium">
                    <span class="rounded-full border border-[#2C5A4D] bg-[#DCE8E2] px-2.5 py-1 text-[#2C5A4D]">All members</span>
                    <span class="rounded-full border border-[#E4E6E1] bg-white px-2.5 py-1 text-[#2B2F2D]">You</span>
                    <span class="rounded-full border border-[#E4E6E1] bg-white px-2.5 py-1 text-[#2B2F2D]">Currency · INR (₹)</span>
                  </div>

                  <div class="mt-3.5 rounded-full bg-[#2C5A4D] py-2 text-center text-[12px] font-semibold text-white">
                    Show transactions
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>

        <!-- Bottom CTA -->
        <div class="mt-10 flex flex-col items-start justify-between gap-7 rounded-[32px] bg-[linear-gradient(155deg,#0F1F1A_0%,#2C5A4D_160%)] p-7 text-white shadow-[0_24px_50px_rgba(18,24,21,0.2)] sm:p-10 min-[1001px]:mt-12 min-[1001px]:flex-row min-[1001px]:items-center min-[1001px]:p-12">
          <div class="max-w-[600px]">
            <div class="font-['JetBrains_Mono',monospace] text-[12px] tracking-[0.14em] text-[#8FD6B8] uppercase">
              Get started
            </div>
            <h2 class="mt-3 text-[28px] leading-[1.08] font-extrabold tracking-[-0.04em] sm:text-[36px]">
              Ready to bring calm to your <span class="text-[#8FD6B8]">family finances?</span>
            </h2>
            <p class="mt-3 text-[16px] leading-[1.6] text-white/75">
              Start free on Google Play and upgrade anytime as your household grows.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <NuxtLink
              to="/pricing"
              class="inline-flex h-12 items-center rounded-full bg-white px-6 text-[15px] font-semibold text-[#121815] no-underline transition-colors hover:bg-[#DCE8E2]"
            >
              View pricing
            </NuxtLink>
            <NuxtLink
              to="/docs"
              class="inline-flex h-12 items-center rounded-full border border-white/20 bg-white/10 px-6 text-[15px] font-semibold text-white no-underline transition-colors hover:bg-white/18"
            >
              Read docs
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
const features = [
  {
    id: 'tracking',
    num: '01',
    dark: false,
    eyebrow: 'Tracking',
    shortLabel: 'Tracking',
    title: 'Household & personal tracking',
    description: 'Log both Expense and Income entries in seconds with category pills, date shortcuts (Today, Yesterday, or Other), payment mode, and an optional note. Choose whether an entry goes into the shared Household ledger or stays Personal and hidden from your family.',
    points: [
      'Switch between Household and Personal views on Home',
      'Paid with UPI, Cash, Credit Card, Debit Card & Bank Transfer',
      'Personal entries stay private and outside household totals'
    ]
  },
  {
    id: 'budgets',
    num: '02',
    dark: false,
    eyebrow: 'Budgets',
    shortLabel: 'Budgets',
    title: 'Category budgets',
    description: 'Set monthly spending limits right from your Home spend card or Manage → Budgets. Track live progress per category so your family sees what is on track or nearing its limit before the month ends.',
    points: [
      'Tap-to-set monthly budgets directly from Home',
      'Live progress bars with on-track & near-limit status',
      'Works alongside automated budget alerts'
    ]
  },
  {
    id: 'credit-debit',
    num: '03',
    dark: false,
    eyebrow: 'Balances',
    shortLabel: 'Credit & Debit',
    title: 'Credit & Debit ledger',
    description: 'Record money lent to or borrowed from relatives, neighbors, or other people from the dedicated Credit & Debit view. Your Home screen shows clear "You will get" and "You will give" totals at a glance.',
    points: [
      'Dedicated Credit & Debit screen with + Add flow',
      'Clear You will get & You will give balance cards',
      'Included across Free, Pro, and Max plans'
    ]
  },
  {
    id: 'recurring',
    num: '04',
    dark: true,
    eyebrow: 'Recurring',
    shortLabel: 'Recurring',
    title: 'Recurring transactions',
    description: 'Turn on Repeat transaction directly while adding an expense or income, or review schedules in Manage → Recurring transactions. Choose Daily, Weekly, Monthly, or Yearly frequency, custom intervals, and a start and end date.',
    points: [
      'Daily, Weekly, Monthly & Yearly schedules with custom interval',
      'Pick a Starts date and Ends option (Never or Select date)',
      'Live preview text like "Repeats every month on the 9th"'
    ]
  },
  {
    id: 'alerts',
    num: '05',
    dark: false,
    eyebrow: 'Alerts',
    shortLabel: 'Alerts',
    title: 'Family spend & budget alerts',
    description: 'Stay aware without chasing anyone for updates. Enable Family spend alerts to be notified when a family member logs an expense, and Budget alerts when categories near their limits—each with its own toggle in Manage.',
    points: [
      'Independent toggles for Family spend & Budget alerts',
      'Notification bell right in the Home header',
      'Included across all plans'
    ]
  },
  {
    id: 'categories',
    num: '06',
    dark: false,
    eyebrow: 'Categories',
    shortLabel: 'Categories',
    // TODO: Re-enable Custom categories wording when ready on roadmap.
    title: 'Built-in categories',
    description: 'Start immediately with color-coded categories like Bills, Food, Grocery, Maintenance, Education, Fuel, Insurance, Entertainment, Gifts, and Investment for fast daily logging.',
    points: [
      'Swipeable color-coded category pills in Add transaction'
      // 'Up to 10 custom categories on Pro',
      // 'Unlimited custom categories on Max'
    ]
  },
  {
    id: 'families',
    num: '07',
    dark: false,
    eyebrow: 'Families',
    shortLabel: 'My families',
    title: 'Members & multi-family management',
    description: 'Manage your household members and families from Manage or the My families screen. Add a new family, join an existing one with an invite code, and switch active families with a single tap.',
    points: [
      'Add a family or join with an invite code',
      'Tap any family card to switch active households',
      'Own up to 2 (Free), 5 (Pro), or Unlimited (Max) families'
    ]
  },
  {
    id: 'reports',
    num: '08',
    dark: true,
    eyebrow: 'Reports',
    shortLabel: 'Reports',
    title: 'Weekly & category reports',
    description: 'Open the Reports tab or tap Monthly report from Home to inspect spending for either Household or Personal. Compare against the previous month, view Week 1–Week 4 bars, and see each category’s exact amount and share.',
    points: [
      'Household vs. Personal report toggle with month comparison',
      'Week 1 to Week 4 percentage bar breakdown',
      'By category breakdown with amounts and percentages'
    ]
  },
  {
    id: 'members',
    num: '09',
    dark: false,
    eyebrow: 'Members',
    shortLabel: 'By member',
    title: 'Household spend by member',
    description: 'See how much each family member spent this month right on the Home dashboard under Household, by member—with individual totals for You and every member in your family.',
    points: [
      'Member avatars and monthly totals right on Home',
      'Tap See all for the full household member breakdown',
      'Helps families split shared bills transparently'
    ]
  },
  {
    id: 'ledger',
    num: '10',
    dark: false,
    eyebrow: 'Ledger',
    shortLabel: 'Ledger & filters',
    title: 'Searchable ledger & filters',
    description: 'Browse every transaction in the Ledger tab with instant search and a dedicated Filters sheet. Slice entries by Type, Who can see, Month or custom Date range, multiple Categories, and Added by member—or Reset all in one tap.',
    points: [
      'Filter by Type (All, Expense, Income) & visibility',
      'Switch between Month stepper and custom Date range',
      'Multi-category & Added by member filters + Currency & Language in Manage'
    ]
  }
]
</script>
