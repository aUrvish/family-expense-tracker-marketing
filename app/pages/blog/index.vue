<template>
  <main class="font-['Inter',system-ui,sans-serif] leading-[normal] text-[#121815]">
    <!-- Page Header -->
    <section class="border-b border-[#E4E6E1] bg-[radial-gradient(ellipse_60%_55%_at_70%_15%,#FFFFFF_0%,#F4F4F1_70%)]">
      <div class="mx-auto box-border max-w-[1200px] px-5 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-16 min-[1001px]:px-10 min-[1001px]:pt-16 min-[1001px]:pb-20">
        <div class="flex flex-col gap-8 min-[1001px]:flex-row min-[1001px]:items-end min-[1001px]:justify-between">
          <div class="max-w-[680px]">
            <div class="inline-flex items-center gap-2 rounded-full border border-[#E4E6E1] bg-white px-3.5 py-1.5 font-['JetBrains_Mono',monospace] text-[12px] font-medium tracking-[0.12em] text-[#2C5A4D] uppercase">
              <span class="h-2 w-2 rounded-full bg-[#2C5A4D]" />
              <span>Blog · Family finance guides</span>
            </div>

            <h1 class="mt-6 text-[clamp(36px,9vw,48px)] leading-[1.02] font-extrabold tracking-[-0.05em] sm:text-[clamp(46px,6.5vw,58px)] min-[1001px]:text-[64px]">
              Guides for calmer <span class="text-[#2C5A4D]">family finances.</span>
            </h1>

            <p class="mt-5 max-w-[600px] text-[17px] leading-[1.6] text-[#56635D] sm:text-[19px]">
              Practical tips on household budgeting, splitting shared bills, and building healthy money habits together.
            </p>
          </div>

          <!-- Category Filter Pills -->
          <div class="flex flex-wrap gap-2">
            <button
              v-for="cat in categories"
              :key="cat"
              type="button"
              class="cursor-pointer rounded-full px-4 py-2 text-[13.5px] font-semibold transition-colors"
              :class="selectedCategory === cat
                ? 'bg-[#2C5A4D] text-white'
                : 'border border-[#E4E6E1] bg-white text-[#56635D] hover:border-[#2C5A4D] hover:text-[#121815]'"
              @click="selectedCategory = cat"
            >
              {{ cat }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Post + All Posts Grid -->
    <section class="bg-[#F3F3F0]">
      <div class="mx-auto box-border max-w-[1200px] px-5 pt-12 pb-16 sm:px-8 sm:pt-14 sm:pb-20 min-[1001px]:px-10 min-[1001px]:pt-16 min-[1001px]:pb-24">
        <!-- Featured Article (shown on All) -->
        <article
          v-if="selectedCategory === 'All' && featuredPost"
          class="mb-8 box-border grid grid-cols-1 gap-7 rounded-[32px] border border-[#E4E6E1] bg-white p-5 shadow-[0_12px_36px_rgba(18,24,21,0.05)] sm:p-6 min-[1001px]:grid-cols-12 min-[1001px]:items-center min-[1001px]:gap-10 min-[1001px]:p-7"
        >
          <!-- Featured Dark Visual -->
          <div class="relative flex h-64 flex-col justify-between overflow-hidden rounded-[24px] bg-[linear-gradient(145deg,#0F1F1A_0%,#2C5A4D_165%)] p-6 text-white min-[1001px]:col-span-5 min-[1001px]:h-72">
            <div class="flex items-center justify-between gap-2">
              <span class="rounded-full bg-[#8FD6B8] px-3 py-1 font-['JetBrains_Mono',monospace] text-[11px] font-medium tracking-[0.06em] text-[#0F1F1A] uppercase">
                Featured · {{ featuredPost.category }}
              </span>
              <span class="font-['JetBrains_Mono',monospace] text-[11px] text-white/70">
                {{ featuredPost.readTime }}
              </span>
            </div>

            <div class="rounded-[16px] border border-white/15 bg-white/10 p-4">
              <div class="flex justify-between text-[12px] font-semibold">
                <span>Groceries</span>
                <span class="text-[#8FD6B8]">On track · 62%</span>
              </div>
              <div class="mt-1.5 h-1.5 rounded-full bg-white/15">
                <div class="h-full w-[62%] rounded-full bg-[#8FD6B8]" />
              </div>
              <div class="mt-3 flex justify-between text-[12px] font-semibold">
                <span>Utilities</span>
                <span class="text-white/75">Near limit · 88%</span>
              </div>
              <div class="mt-1.5 h-1.5 rounded-full bg-white/15">
                <div class="h-full w-[88%] rounded-full bg-[#E08A2E]" />
              </div>
            </div>
          </div>

          <!-- Featured Text -->
          <div class="px-1 min-[1001px]:col-span-7 min-[1001px]:pr-4">
            <p class="font-['JetBrains_Mono',monospace] text-[12px] tracking-[0.1em] text-[#56635D] uppercase">
              {{ featuredPost.date }} · {{ featuredPost.readTime }}
            </p>
            <h2 class="mt-3 text-[26px] leading-[1.15] font-extrabold tracking-[-0.035em] text-[#121815] sm:text-[32px]">
              {{ featuredPost.title }}
            </h2>
            <p class="mt-3.5 text-[16px] leading-[1.7] text-[#56635D]">
              {{ featuredPost.summary }}
            </p>
            <button
              type="button"
              class="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#2C5A4D] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#23493E]"
              @click="activePost = featuredPost"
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
            </button>
          </div>
        </article>

        <!-- Posts Grid -->
        <div class="grid grid-cols-1 gap-5 min-[1001px]:grid-cols-3">
          <article
            v-for="post in visiblePosts"
            :key="post.id"
            class="group box-border flex flex-col justify-between rounded-[28px] border border-[#E4E6E1] bg-white p-4 transition-all hover:border-[#C7CEC9] hover:shadow-[0_16px_40px_rgba(18,24,21,0.08)]"
          >
            <div>
              <!-- Cover with Minimal UI Snippet -->
              <div
                class="flex h-44 w-full flex-col justify-between rounded-[20px] p-4"
                :class="post.coverBg"
              >
                <div class="flex items-center justify-between">
                  <span class="rounded-full bg-white/95 px-3 py-1 font-['JetBrains_Mono',monospace] text-[11px] font-medium tracking-[0.06em] text-[#2C5A4D] uppercase">
                    {{ post.category }}
                  </span>
                  <span class="font-['JetBrains_Mono',monospace] text-[11px] text-[#56635D]">
                    {{ post.readTime }}
                  </span>
                </div>

                <!-- Visual Snippet per Article -->
                <div v-if="post.id === 1" class="rounded-[14px] bg-white/90 p-3 shadow-2xs">
                  <div class="flex justify-between text-[11px] font-semibold">
                    <span>Groceries limit</span>
                    <span class="text-[#2C5A4D]">62%</span>
                  </div>
                  <div class="mt-1.5 h-1.5 rounded-full bg-[#E9EBE6]">
                    <div class="h-full w-[62%] rounded-full bg-[#2C5A4D]" />
                  </div>
                </div>

                <div v-else-if="post.id === 2" class="flex items-center justify-between rounded-[14px] bg-white/90 px-3 py-2.5 shadow-2xs">
                  <div class="flex pl-2">
                    <span class="-ml-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#DCE8E2] text-[11px] font-semibold">A</span>
                    <span class="-ml-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#DDE3F3] text-[11px] font-semibold">R</span>
                    <span class="-ml-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#F6E8CC] text-[11px] font-semibold">M</span>
                  </div>
                  <span class="font-['JetBrains_Mono',monospace] text-[11px] font-medium text-[#2C5A4D]">₹13,650</span>
                </div>

                <div v-else-if="post.id === 3" class="flex gap-1.5 rounded-[14px] bg-white/90 p-1.5 shadow-2xs">
                  <span class="flex-1 rounded-[10px] bg-[#2C5A4D] py-1.5 text-center text-[11px] font-semibold text-white">Household</span>
                  <span class="flex-1 rounded-[10px] py-1.5 text-center text-[11px] font-semibold text-[#56635D]">Personal</span>
                </div>

                <div v-else-if="post.id === 4" class="flex items-center justify-between rounded-[14px] bg-white/90 px-3 py-2.5 shadow-2xs">
                  <span class="text-[11px] font-semibold text-[#121815]">House Rent · Monthly</span>
                  <span class="font-['JetBrains_Mono',monospace] text-[11px] font-semibold text-[#2C5A4D]">₹18,500</span>
                </div>

                <div v-else-if="post.id === 5" class="grid grid-cols-2 gap-2">
                  <div class="rounded-[12px] bg-white/95 px-2.5 py-2 text-[10px]">
                    <span class="text-[#56635D]">Get</span>
                    <b class="block text-[12px] text-[#2C5A4D]">₹12,500</b>
                  </div>
                  <div class="rounded-[12px] bg-white/95 px-2.5 py-2 text-[10px]">
                    <span class="text-[#7A3A2E]">Give</span>
                    <b class="block text-[12px] text-[#B03A2A]">₹4,000</b>
                  </div>
                </div>

                <div v-else class="flex items-center justify-between rounded-[14px] bg-white/90 px-3 py-2.5 shadow-2xs">
                  <span class="text-[11px] font-semibold text-[#121815]">Sharma Parivar</span>
                  <span class="rounded-full bg-[#DCE8E2] px-2 py-0.5 text-[10px] font-semibold text-[#2C5A4D]">Active</span>
                </div>
              </div>

              <!-- Card Copy -->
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
              <button
                type="button"
                class="inline-flex cursor-pointer items-center gap-1.5 text-[13.5px] font-semibold text-[#2C5A4D] transition-colors group-hover:text-[#121815]"
                @click="activePost = post"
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
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Article Reader Modal -->
    <div
      v-if="activePost"
      class="fixed inset-0 z-50 flex items-center justify-center bg-[#121815]/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      :aria-label="activePost.title"
      @click.self="activePost = null"
    >
      <div class="max-h-[85vh] w-full max-w-[640px] overflow-y-auto rounded-[28px] border border-[#E4E6E1] bg-white p-6 shadow-[0_32px_70px_rgba(18,24,21,0.28)] sm:p-8">
        <div class="flex items-center justify-between gap-4">
          <span class="rounded-full bg-[#DCE8E2] px-3 py-1 font-['JetBrains_Mono',monospace] text-[11px] font-medium tracking-[0.06em] text-[#2C5A4D] uppercase">
            {{ activePost.category }} · {{ activePost.readTime }}
          </span>
          <button
            type="button"
            class="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F3F3F0] text-[#121815] transition-colors hover:bg-[#E4E6E1]"
            aria-label="Close article"
            @click="activePost = null"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <p class="mt-4 font-['JetBrains_Mono',monospace] text-[12px] text-[#56635D] uppercase">
          {{ activePost.date }}
        </p>
        <h2 class="mt-2 text-[26px] leading-[1.18] font-extrabold tracking-[-0.03em] text-[#121815] sm:text-[30px]">
          {{ activePost.title }}
        </h2>
        <p class="mt-4 text-[16px] leading-[1.7] text-[#56635D]">
          {{ activePost.summary }}
        </p>

        <div class="mt-6 space-y-3 border-t border-[#E9EBE6] pt-5 text-[15px] leading-[1.7] text-[#2B2F2D]">
          <p v-for="(para, i) in activePost.content" :key="i">
            {{ para }}
          </p>
        </div>

        <div class="mt-7 flex items-center justify-between border-t border-[#E9EBE6] pt-5">
          <NuxtLink
            to="/features"
            class="text-[14px] font-semibold text-[#2C5A4D] no-underline hover:text-[#121815]"
          >
            Explore features in Kapih Expense Tracker →
          </NuxtLink>
          <button
            type="button"
            class="cursor-pointer rounded-full bg-[#2C5A4D] px-5 py-2 text-[14px] font-semibold text-white transition-colors hover:bg-[#23493E]"
            @click="activePost = null"
          >
            Done reading
          </button>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

interface BlogPost {
  id: number
  category: string
  coverBg: string
  readTime: string
  title: string
  summary: string
  date: string
  content: string[]
}

const categories = ['All', 'Budgeting', 'Families', 'Privacy']
const selectedCategory = ref('All')
const activePost = ref<BlogPost | null>(null)

const allPosts: BlogPost[] = [
  {
    id: 1,
    category: 'Budgeting',
    coverBg: 'bg-[#DCE8E0]',
    readTime: '4 min read',
    title: 'How to set a realistic monthly grocery & utility budget',
    summary: 'A simple 3-step method to review past bills, set calm category limits, and avoid mid-month surprises.',
    date: 'Nov 28, 2026',
    content: [
      'Start by checking your last full month in the Reports tab under By category. Seeing exact percentages—like Medical at 67% or Grocery at 17%—gives you a realistic baseline instead of guessing.',
      'Next, tap your Household spend card on Home to set category limits with a small 10% buffer for seasonal price swings.',
      'Finally, turn on Budget alerts under Manage → Notifications so your household gets an early heads-up when a category reaches ~85% instead of finding out after the month ends.'
    ]
  },
  {
    id: 2,
    category: 'Families',
    coverBg: 'bg-[#E7EDE8]',
    readTime: '3 min read',
    title: 'Tracking shared expenses across parents, partners & joint homes',
    summary: 'Keep daily UPI and cash entries transparent so everyone knows what was spent and what needs settling.',
    date: 'Nov 19, 2026',
    content: [
      'When multiple people buy groceries, pay utility bills, or handle home maintenance via UPI and Cash, small amounts quickly become hard to recall.',
      'Logging each payment in seconds—and choosing Household under Who can see this—puts it straight into the shared family feed and updates Household, by member automatically.',
      'Use Ledger → Filters → Added by whenever you want to review one member’s contributions for the month.'
    ]
  },
  {
    id: 3,
    category: 'Privacy',
    coverBg: 'bg-[#D6E3DC]',
    readTime: '3 min read',
    title: 'Why keeping personal spending private makes family budgets work',
    summary: 'Share rent, groceries, and bills with your household while keeping personal gifts and savings just for you.',
    date: 'Nov 10, 2026',
    content: [
      'Shared budgets break down when people feel every coffee or surprise gift is under scrutiny. Privacy helps households stick with tracking long-term.',
      'In Kapih Expense Tracker, toggling Personal on Add transaction marks the entry visible only to you and leaves it completely out of household totals and family alerts.',
      'Switch between Household and Personal anytime on both the Home dashboard and the Reports screen.'
    ]
  },
  {
    id: 4,
    category: 'Budgeting',
    coverBg: 'bg-[#E3ECE6]',
    readTime: '4 min read',
    title: 'Automating rent, school fees, and monthly bills without spreadsheets',
    summary: 'How recurring transactions save hours every month and keep your upcoming household cash flow predictable.',
    date: 'Nov 2, 2026',
    content: [
      'Fixed monthly commitments like house rent, Internet & Wi-Fi, maid salaries, and school fees rarely change month to month.',
      'Enable Repeat transaction while adding an entry, pick Monthly (or Daily, Weekly, Yearly), set your start date, and let Kapih Expense Tracker record them automatically.',
      'You can pause, edit, or stop any schedule anytime from Manage → Recurring transactions.'
    ]
  },
  {
    id: 5,
    category: 'Families',
    coverBg: 'bg-[#D9E6DE]',
    readTime: '3 min read',
    title: 'Settling Credit & Debit balances cleanly with relatives and neighbors',
    summary: 'Track what you lent and borrowed in one shared ledger so small favors and split purchases stay clear.',
    date: 'Oct 24, 2026',
    content: [
      'Covering a neighbor’s delivery or splitting a bulk order with relatives is common—but forgetting who owes whom leads to awkward conversations.',
      'Use Credit & Debit on the Home screen to log lent or borrowed amounts separately from your monthly spending budget.',
      'Your Home summary keeps "You will get" and "You will give" totals visible until settled.'
    ]
  },
  {
    id: 6,
    category: 'Privacy',
    coverBg: 'bg-[#E8EEEA]',
    readTime: '3 min read',
    title: 'Managing multiple homes with role-based family permissions',
    summary: 'Switch between your own household and your parents’ ledger without mixing budgets or notifications.',
    date: 'Oct 14, 2026',
    content: [
      'Many people manage their own home while also helping parents or sharing expenses with roommates.',
      'In Manage → Families, open My families to create a separate family or join one with an invite code—each with its own ledger, members, and budgets.',
      'Tap any family card to switch your active workspace in one tap.'
    ]
  }
]

const featuredPost = computed(() => allPosts[0])

const visiblePosts = computed(() => {
  if (selectedCategory.value === 'All') {
    return allPosts.slice(1)
  }
  return allPosts.filter(post => post.category === selectedCategory.value)
})
</script>
