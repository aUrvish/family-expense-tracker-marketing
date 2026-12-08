<template>
  <main class="py-12 sm:py-16">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Page Header -->
      <div class="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div class="max-w-2xl">
          <span class="inline-block rounded-full bg-sage-light px-3 py-1 text-xs font-semibold text-forest">
            Blog
          </span>
          <h1 class="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Guides for calmer family finances
          </h1>
          <p class="mt-2.5 text-base text-ink-muted">
            Practical tips on household budgeting, splitting shared bills, and building healthy money habits together.
          </p>
        </div>

        <!-- Category Filter Pills -->
        <div class="flex flex-wrap gap-2">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="rounded-full px-4 py-1.5 text-xs font-semibold transition-colors"
            :class="selectedCategory === cat ? 'bg-forest text-white' : 'border border-black/8 bg-white text-ink-muted hover:text-ink'"
            @click="selectedCategory = cat"
          >
            {{ cat }}
          </button>
        </div>
      </div>

      <!-- Featured Article -->
      <article
        v-if="featuredPost"
        class="mt-10 grid grid-cols-1 gap-6 rounded-2xl border border-black/6 bg-white p-5 shadow-2xs md:grid-cols-12 md:items-center md:p-6"
      >
        <div class="h-52 w-full rounded-xl p-4 md:col-span-5 md:h-60" :class="featuredPost.coverBg">
          <span class="inline-block rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-forest shadow-2xs">
            {{ featuredPost.category }}
          </span>
        </div>
        <div class="px-1 md:col-span-7 md:px-4">
          <p class="text-xs font-medium text-ink-muted">{{ featuredPost.date }}</p>
          <h2 class="mt-2 text-2xl font-bold leading-snug text-ink">
            {{ featuredPost.title }}
          </h2>
          <p class="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            {{ featuredPost.summary }}
          </p>
        </div>
      </article>

      <!-- All Posts Grid -->
      <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        <article
          v-for="post in filteredPosts"
          :key="post.id"
          class="rounded-2xl border border-black/5 bg-white p-4 transition-shadow hover:shadow-md"
        >
          <div class="h-40 w-full rounded-xl p-3.5" :class="post.coverBg">
            <span class="inline-block rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-forest shadow-2xs">
              {{ post.category }}
            </span>
          </div>

          <div class="mt-4 px-1 pb-1">
            <p class="text-xs font-medium text-ink-muted">
              {{ post.date }}
            </p>
            <h3 class="mt-1.5 text-base font-bold leading-snug text-ink">
              {{ post.title }}
            </h3>
            <p class="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
              {{ post.summary }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

const categories = ['All', 'Budgeting', 'Families', 'Privacy']
const selectedCategory = ref('All')

const allPosts = [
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
  },
  {
    id: 4,
    category: 'Budgeting',
    coverBg: 'bg-[#E3ECE6]',
    title: 'Automating rent, school fees, and monthly bills without spreadsheets',
    summary: 'How recurring transactions save hours every month and keep your upcoming household cash flow predictable.',
    date: 'Nov 2, 2026'
  },
  {
    id: 5,
    category: 'Families',
    coverBg: 'bg-[#D9E6DE]',
    title: 'Settling Credit & Debit balances cleanly with relatives and neighbors',
    summary: 'Track what you lent and borrowed in one shared ledger so small favors and split purchases stay clear.',
    date: 'Oct 24, 2026'
  },
  {
    id: 6,
    category: 'Privacy',
    coverBg: 'bg-[#E8EEEA]',
    title: 'Managing multiple homes with role-based family permissions',
    summary: 'Switch between your own household and your parents’ ledger without mixing budgets or notifications.',
    date: 'Oct 14, 2026'
  }
]

const featuredPost = computed(() => allPosts[0])

const filteredPosts = computed(() => {
  const list = allPosts.slice(1)
  if (selectedCategory.value === 'All') return allPosts
  return allPosts.filter(post => post.category === selectedCategory.value)
})
</script>
