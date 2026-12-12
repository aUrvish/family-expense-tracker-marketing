<template>
  <section id="blog" class="py-12 sm:py-16">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Header Row -->
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 class="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            From the blog
          </h2>
          <p class="mt-1.5 text-sm text-ink-muted sm:text-base">
            Practical guides on calm household budgeting, splitting bills, and family money habits.
          </p>
        </div>
        <!-- TODO: Re-enable the Blog link when the blog is ready. -->
        <!-- <NuxtLink
          to="/blog"
          class="inline-flex items-center justify-center rounded-full bg-forest px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-forest-hover sm:px-5 sm:py-2.5"
        >
          View all posts
        </NuxtLink> -->
      </div>

      <!-- Blog Cards -->
      <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        <article
          v-for="post in posts"
          :key="post.id"
          class="rounded-2xl border border-black/5 bg-white p-4 transition-shadow hover:shadow-md"
        >
          <!-- Image Header with Category Pill -->
          <div class="h-40 w-full rounded-xl p-3.5" :class="post.coverBg">
            <span class="inline-block rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-forest shadow-2xs">
              {{ post.category }}
            </span>
          </div>

          <!-- Date on top of Title + Summary -->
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
