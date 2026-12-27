<template>
  <main class="font-['Inter',system-ui,sans-serif] leading-[normal] text-[#121815]">
    <!-- Page Header -->
    <section class="border-b border-[#E4E6E1] bg-[radial-gradient(ellipse_60%_55%_at_70%_15%,#FFFFFF_0%,#F4F4F1_70%)]">
      <div class="mx-auto box-border max-w-[1200px] px-5 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-16 min-[1001px]:px-10 min-[1001px]:pt-16 min-[1001px]:pb-20">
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
      </div>
    </section>

    <!-- 3-Column Masonry Blog Grid (Latest First) -->
    <section class="bg-[#F3F3F0]">
      <div class="mx-auto box-border max-w-[1200px] px-5 pt-12 pb-16 sm:px-8 sm:pt-14 sm:pb-20 min-[1001px]:px-10 min-[1001px]:pt-16 min-[1001px]:pb-24">
        <div class="columns-1 gap-6 space-y-6 md:columns-2 lg:columns-3">
          <NuxtLink
            v-for="(post, idx) in posts"
            :key="post.id"
            :to="`/blog/${post.slug}`"
            class="group block break-inside-avoid rounded-[26px] border border-[#E4E6E1] bg-white p-4 no-underline shadow-[0_8px_24px_rgba(18,24,21,0.03)] transition-all duration-200 hover:-translate-y-1 hover:border-[#C7CEC9] hover:shadow-[0_20px_44px_rgba(18,24,21,0.08)]"
          >
            <!-- Editorial Cover Image -->
            <div
              class="w-full overflow-hidden rounded-[18px] bg-[#DCE8E0]"
              :class="idx % 3 === 1 ? 'aspect-[4/3]' : 'aspect-[16/9]'"
            >
              <img
                :src="post.coverImage"
                :alt="post.title"
                class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                loading="lazy"
              >
            </div>

            <!-- Card Copy -->
            <div class="px-2 pt-4">
              <p class="font-['JetBrains_Mono',monospace] text-[11.5px] tracking-[0.08em] text-[#56635D] uppercase">
                {{ post.date }}
              </p>

              <h2 class="mt-2 text-[20px] leading-[1.3] font-bold tracking-[-0.025em] text-[#121815] transition-colors group-hover:text-[#2C5A4D]">
                {{ post.title }}
              </h2>

              <p class="mt-2.5 text-[14.5px] leading-[1.65] text-[#56635D]">
                {{ post.summary }}
              </p>
            </div>

            <div class="px-2 pt-4 pb-1">
              <span class="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#2C5A4D] transition-colors group-hover:text-[#121815]">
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
                  class="transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { blogPosts } from '~/utils/blogPosts'

useSeoMeta({
  title: 'Blog — Kapih Expense Tracker',
  description:
    'Practical tips on household budgeting, splitting shared bills, keeping personal spending private, and building healthy family money habits.',
})

// Already sorted newest-first in blogPosts
const posts = blogPosts
</script>
