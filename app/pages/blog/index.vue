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
        <NuxtLink
          v-if="selectedCategory === 'All' && featuredPost"
          :to="`/blog/${featuredPost.slug}`"
          class="group mb-8 box-border grid grid-cols-1 gap-7 rounded-[32px] border border-[#E4E6E1] bg-white p-5 no-underline shadow-[0_12px_36px_rgba(18,24,21,0.05)] transition-all duration-200 hover:border-[#C7CEC9] hover:shadow-[0_18px_44px_rgba(18,24,21,0.09)] sm:p-6 min-[1001px]:grid-cols-12 min-[1001px]:items-center min-[1001px]:gap-10 min-[1001px]:p-7"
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

            <div v-if="featuredPost.id === 1" class="rounded-[16px] border border-white/15 bg-white/10 p-4">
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

            <div v-else class="rounded-[16px] border border-white/15 bg-white/10 p-4">
              <p class="font-['JetBrains_Mono',monospace] text-[10.5px] tracking-[0.08em] text-[#8FD6B8] uppercase">
                Latest · {{ featuredPost.date }}
              </p>
              <ul v-if="featuredPost.takeaways.length" class="mt-2.5 space-y-1.5 text-[12.5px] leading-[1.45] text-white/90">
                <li
                  v-for="(item, idx) in featuredPost.takeaways.slice(0, 2)"
                  :key="idx"
                  class="flex items-start gap-2"
                >
                  <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8FD6B8]" />
                  <span class="line-clamp-2">{{ item }}</span>
                </li>
              </ul>
              <p v-else class="mt-2 line-clamp-3 text-[13px] leading-[1.5] text-white/85">
                {{ featuredPost.summary }}
              </p>
            </div>
          </div>

          <!-- Featured Text -->
          <div class="px-1 min-[1001px]:col-span-7 min-[1001px]:pr-4">
            <p class="font-['JetBrains_Mono',monospace] text-[12px] tracking-[0.1em] text-[#56635D] uppercase">
              {{ featuredPost.date }} · {{ featuredPost.readTime }}
            </p>
            <h2 class="mt-3 text-[26px] leading-[1.15] font-extrabold tracking-[-0.035em] text-[#121815] transition-colors group-hover:text-[#2C5A4D] sm:text-[32px]">
              {{ featuredPost.title }}
            </h2>
            <p class="mt-3.5 text-[16px] leading-[1.7] text-[#56635D]">
              {{ featuredPost.summary }}
            </p>
            <span class="mt-6 inline-flex items-center gap-2 rounded-full bg-[#2C5A4D] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors group-hover:bg-[#23493E]">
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

        <!-- Posts Grid -->
        <div class="grid grid-cols-1 gap-5 min-[1001px]:grid-cols-3">
          <NuxtLink
            v-for="post in visiblePosts"
            :key="post.id"
            :to="`/blog/${post.slug}`"
            class="group box-border flex flex-col justify-between rounded-[28px] border border-[#E4E6E1] bg-white p-4 no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C7CEC9] hover:shadow-[0_16px_40px_rgba(18,24,21,0.08)]"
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

                <div v-else-if="post.id === 6" class="flex items-center justify-between rounded-[14px] bg-white/90 px-3 py-2.5 shadow-2xs">
                  <span class="text-[11px] font-semibold text-[#121815]">Sharma Parivar</span>
                  <span class="rounded-full bg-[#DCE8E2] px-2 py-0.5 text-[10px] font-semibold text-[#2C5A4D]">Active</span>
                </div>

                <div v-else class="flex items-center justify-between rounded-[14px] bg-white/90 px-3 py-2.5 shadow-2xs">
                  <span class="truncate pr-2 text-[11px] font-semibold text-[#121815]">{{ post.category }} guide</span>
                  <span class="shrink-0 font-['JetBrains_Mono',monospace] text-[10.5px] font-medium text-[#2C5A4D]">{{ post.date }}</span>
                </div>
              </div>

              <!-- Card Copy -->
              <div class="px-2 pt-5">
                <p class="font-['JetBrains_Mono',monospace] text-[12px] tracking-[0.08em] text-[#56635D] uppercase">
                  {{ post.date }}
                </p>
                <h3 class="mt-2.5 text-[20px] leading-[1.3] font-bold tracking-[-0.025em] text-[#121815] transition-colors group-hover:text-[#2C5A4D]">
                  {{ post.title }}
                </h3>
                <p class="mt-2.5 text-[15px] leading-[1.6] text-[#56635D]">
                  {{ post.summary }}
                </p>
              </div>
            </div>

            <div class="px-2 pt-5 pb-1">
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
import { computed, ref } from 'vue'
import { blogCategories, blogPosts, getFeaturedPost } from '~/utils/blogPosts'

useSeoMeta({
  title: 'Blog — Kapih Expense Tracker',
  description:
    'Practical tips on household budgeting, splitting shared bills, keeping personal spending private, and building healthy family money habits.',
})

const categories = blogCategories
const selectedCategory = ref<string>('All')

const featuredPost = computed(() => getFeaturedPost())

const visiblePosts = computed(() => {
  if (selectedCategory.value === 'All') {
    return blogPosts.filter((post) => post.slug !== featuredPost.value?.slug)
  }
  return blogPosts.filter((post) => post.category === selectedCategory.value)
})
</script>
