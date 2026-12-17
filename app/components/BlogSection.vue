<template>
  <section
    id="blog"
    class="border-t border-[#E4E6E1] bg-white font-['Inter',system-ui,sans-serif] leading-[normal] text-[#121815]"
  >
    <div class="mx-auto box-border max-w-[1200px] px-5 pt-14 pb-16 sm:px-8 sm:pt-[72px] sm:pb-20 min-[1001px]:px-10 min-[1001px]:pt-[88px] min-[1001px]:pb-24">
      <!-- Header Row -->
      <div class="flex flex-col gap-6 min-[1001px]:flex-row min-[1001px]:items-end min-[1001px]:justify-between">
        <div class="max-w-[600px]">
          <div class="font-['JetBrains_Mono',monospace] text-[13px] tracking-[0.16em] text-[#56635D] uppercase">
            Blog
          </div>
          <h2 class="mt-[18px] text-[clamp(34px,8.5vw,44px)] leading-[1.02] font-extrabold tracking-[-0.05em] sm:text-[clamp(42px,6vw,52px)] min-[1001px]:text-[56px]">
            From the <span class="text-[#2C5A4D]">blog.</span>
          </h2>
          <p class="mt-4 text-[17px] leading-[1.6] text-[#56635D] sm:text-[19px]">
            Practical guides on calm household budgeting, splitting bills, and family money habits.
          </p>
        </div>

        <NuxtLink
          to="/blog"
          class="inline-flex h-11 w-fit items-center gap-2 rounded-full border border-[#E4E6E1] bg-white px-5 text-[14px] font-semibold text-[#121815] no-underline transition-colors hover:border-[#2C5A4D] hover:text-[#2C5A4D]"
        >
          <span>View all posts</span>
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </NuxtLink>
      </div>

      <!-- Blog Cards -->
      <div class="mt-12 grid grid-cols-1 gap-5 min-[1001px]:mt-14 min-[1001px]:grid-cols-3">
        <article
          v-for="post in posts"
          :key="post.id"
          class="group box-border flex flex-col justify-between rounded-[28px] border border-[#E4E6E1] bg-[#F7F7F4] p-4 transition-all hover:border-[#C7CEC9] hover:bg-white hover:shadow-[0_16px_40px_rgba(18,24,21,0.08)]"
        >
          <div>
            <!-- Visual Cover Header -->
            <div
              class="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-[20px] p-4"
              :class="post.coverBg"
            >
              <span class="w-fit rounded-full bg-white/95 px-3 py-1 font-['JetBrains_Mono',monospace] text-[11px] font-medium tracking-[0.06em] text-[#2C5A4D] uppercase">
                {{ post.category }}
              </span>

              <!-- Minimal In-Card UI Preview -->
              <div
                v-if="post.id === 1"
                class="rounded-[14px] bg-white/90 p-3 shadow-2xs"
              >
                <div class="flex justify-between text-[11px] font-semibold text-[#121815]">
                  <span>Groceries limit</span>
                  <span class="text-[#2C5A4D]">62%</span>
                </div>
                <div class="mt-1.5 h-1.5 rounded-full bg-[#E9EBE6]">
                  <div class="h-full w-[62%] rounded-full bg-[#2C5A4D]" />
                </div>
              </div>

              <div
                v-else-if="post.id === 2"
                class="flex items-center justify-between rounded-[14px] bg-white/90 px-3 py-2.5 shadow-2xs"
              >
                <div class="flex pl-2">
                  <span class="-ml-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#DCE8E2] text-[11px] font-semibold text-[#121815]">A</span>
                  <span class="-ml-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#DDE3F3] text-[11px] font-semibold text-[#121815]">R</span>
                  <span class="-ml-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#F6E8CC] text-[11px] font-semibold text-[#121815]">M</span>
                </div>
                <span class="font-['JetBrains_Mono',monospace] text-[11px] font-medium text-[#2C5A4D]">₹13,650</span>
              </div>

              <div
                v-else
                class="flex gap-1.5 rounded-[14px] bg-white/90 p-1.5 shadow-2xs"
              >
                <span class="flex-1 rounded-[10px] bg-[#2C5A4D] py-1.5 text-center text-[11px] font-semibold text-white">Household</span>
                <span class="flex-1 rounded-[10px] py-1.5 text-center text-[11px] font-semibold text-[#56635D]">Personal</span>
              </div>
            </div>

            <!-- Copy -->
            <div class="px-2 pt-5">
              <p class="font-['JetBrains_Mono',monospace] text-[12px] tracking-[0.08em] text-[#56635D] uppercase">
                {{ post.date }}
              </p>
              <h3 class="mt-2.5 text-[20px] leading-[1.3] font-bold tracking-[-0.025em] text-[#121815]">
                {{ post.title }}
              </h3>
              <p class="mt-2.5 text-[15px] leading-[1.6] text-[#56635D]">
                {{ post.summary }}
              </p>
            </div>
          </div>

          <div class="px-2 pt-5 pb-1">
            <NuxtLink
              to="/blog"
              class="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#2C5A4D] no-underline transition-colors group-hover:text-[#121815]"
            >
              <span>Read guide</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </NuxtLink>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const posts = [
  {
    id: 1,
    category: 'Budgeting',
    coverBg: 'bg-[#DCE8E0]',
    title: 'How to set a realistic monthly grocery & utility budget',
    summary: 'A simple 3-step method to review past bills, set calm category limits, and avoid mid-month surprises.',
    date: 'Nov 28, 2026'
  },
  {
    id: 2,
    category: 'Families',
    coverBg: 'bg-[#E7EDE8]',
    title: 'Tracking shared expenses across parents, partners & joint homes',
    summary: 'Keep daily UPI and cash entries transparent so everyone knows what was spent and what needs settling.',
    date: 'Nov 19, 2026'
  },
  {
    id: 3,
    category: 'Privacy',
    coverBg: 'bg-[#D6E3DC]',
    title: 'Why keeping personal spending private makes family budgets work',
    summary: 'Share rent, groceries, and bills with your household while keeping personal gifts and savings just for you.',
    date: 'Nov 10, 2026'
  }
]
</script>
