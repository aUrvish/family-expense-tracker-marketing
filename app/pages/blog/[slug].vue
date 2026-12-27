<template>
  <main class="font-['Inter',system-ui,sans-serif] leading-[normal] text-[#121815]">
    <!-- Reading Progress Line -->
    <div class="sticky top-0 z-30 h-[2px] w-full bg-transparent" aria-hidden="true">
      <div
        class="h-full bg-[#2C5A4D] transition-[width] duration-150 ease-out"
        :style="{ width: `${readingProgress}%` }"
      />
    </div>

    <!-- Unified Blog Article Page (2-Column from Top) -->
    <section class="bg-white">
      <div class="mx-auto box-border max-w-[1120px] px-5 pt-8 pb-14 sm:px-8 sm:pt-12 sm:pb-16 min-[1001px]:px-10">
        <div class="grid grid-cols-1 gap-12 min-[1001px]:grid-cols-12">
          <!-- Left Column: Title, Image & Article Content -->
          <article class="min-w-0 min-[1001px]:col-span-8">
            <p class="font-['JetBrains_Mono',monospace] text-[12px] tracking-[0.08em] text-[#56635D] uppercase">
              {{ post.date }}
            </p>

            <h1 class="mt-2.5 text-[clamp(30px,7vw,42px)] leading-[1.08] font-extrabold tracking-[-0.04em] text-[#121815] sm:text-[46px]">
              {{ post.title }}
            </h1>

            <p class="mt-4 text-[17px] leading-[1.65] text-[#56635D] sm:text-[18.5px]">
              {{ post.summary }}
            </p>

            <!-- Blog Cover Image -->
            <div class="mt-7 mb-9 aspect-[16/9] w-full overflow-hidden rounded-[22px] border border-[#E4E6E1] bg-[#DCE8E0]">
              <img
                :src="post.coverImage"
                :alt="post.title"
                class="h-full w-full object-cover"
              >
            </div>
            <!-- Key Takeaways Card -->
            <div v-if="post.takeaways.length" class="rounded-[20px] border border-[#DCE6E0] bg-[#F4F8F5] p-6">
              <p class="font-['JetBrains_Mono',monospace] text-[11px] font-semibold tracking-[0.12em] text-[#2C5A4D] uppercase">
                Key takeaways
              </p>
              <ul class="mt-3.5 space-y-2.5">
                <li
                  v-for="(item, idx) in post.takeaways"
                  :key="idx"
                  class="flex items-start gap-3 text-[14.5px] leading-[1.6] text-[#1F3A31]"
                >
                  <span class="mt-[6px] flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#2C5A4D] text-white">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>

            <!-- Sections -->
            <div class="mt-4 divide-y divide-[#ECEEE9]">
              <section
                v-for="sec in post.sections"
                :key="sec.id"
                :id="sec.id"
                class="scroll-mt-[56px] py-8"
              >
                <h2 class="text-[23px] leading-[1.24] font-extrabold tracking-[-0.025em] text-[#121815] sm:text-[26px]">
                  {{ sec.heading }}
                </h2>

                <div class="mt-4 space-y-4">
                  <p
                    v-for="(para, pIdx) in sec.paragraphs"
                    :key="pIdx"
                    class="text-[16px] leading-[1.8] text-[#3B4641]"
                    v-html="renderInlineMarkdown(para)"
                  ></p>
                </div>

                <ul v-if="sec.bullets && sec.bullets.length" class="mt-5 space-y-3">
                  <li
                    v-for="(bullet, bIdx) in sec.bullets"
                    :key="bIdx"
                    class="flex items-start gap-3.5 text-[15.5px] leading-[1.68] text-[#3B4641]"
                  >
                    <span class="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#2C5A4D] ring-4 ring-[#E6F1EC]" />
                    <span>
                      <strong v-if="bullet.label" class="font-semibold text-[#121815]">
                        {{ bullet.label }}:
                      </strong>
                      <span v-html="renderInlineMarkdown(bullet.text)"></span>
                    </span>
                  </li>
                </ul>

                <div
                  v-if="sec.table && sec.table.rows.length"
                  class="mt-5 overflow-hidden rounded-[14px] border border-[#E4E6E1] bg-white"
                >
                  <table class="w-full border-collapse text-left text-[14px]">
                    <thead>
                      <tr class="border-b border-[#E4E6E1] bg-[#F7F7F4]">
                        <th v-for="col in sec.table.headers" :key="col" class="px-4 py-3 font-semibold text-[#121815]">
                          {{ col }}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr
                        v-for="(row, rIdx) in sec.table.rows"
                        :key="rIdx"
                        class="border-b border-[#ECEEE9] last:border-b-0"
                      >
                        <td
                          v-for="(cell, cIdx) in row"
                          :key="cIdx"
                          :class="['px-4 py-3', cIdx === 0 ? 'font-medium text-[#121815]' : 'text-[#56635D]']"
                          v-html="renderInlineMarkdown(cell)"
                        ></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div v-if="sec.codeBlocks && sec.codeBlocks.length" class="mt-5 space-y-3">
                  <pre
                    v-for="(block, cIdx) in sec.codeBlocks"
                    :key="cIdx"
                    class="overflow-x-auto rounded-[12px] border border-[#E4E6E1] bg-[#0F1F1A] px-4 py-3.5 font-['JetBrains_Mono',monospace] text-[13px] leading-[1.6] text-[#E6F1EC]"
                  ><code>{{ block.code }}</code></pre>
                </div>

                <div
                  v-if="sec.tip"
                  class="mt-6 rounded-r-[14px] border-l-[3px] border-[#2C5A4D] bg-[#F3F8F5] px-5 py-4 text-[14.5px] leading-[1.68] text-[#224237]"
                >
                  <strong class="font-semibold text-[#1B4A3C]">Tip: </strong><span v-html="renderInlineMarkdown(sec.tip)"></span>
                </div>
              </section>
            </div>
          </article>

          <!-- Sticky Right Rail (TOC + Docs Shortcut) -->
          <aside class="hidden min-[1001px]:col-span-4 min-[1001px]:block">
            <div class="sticky top-[56px] space-y-6 pl-4">
              <div>
                <p class="font-['JetBrains_Mono',monospace] text-[10.5px] font-semibold tracking-[0.1em] text-[#66736D] uppercase">
                  On this page
                </p>
                <ul class="mt-3.5 space-y-1 border-l border-[#EAECE7]">
                  <li v-for="sec in post.sections" :key="sec.id">
                    <a
                      :href="`#${sec.id}`"
                      class="-ml-[1px] block border-l-2 py-1.5 pl-3.5 text-[13.5px] leading-[1.4] no-underline transition-all duration-200"
                      :class="
                        activeSectionId === sec.id
                          ? 'border-[#2C5A4D] font-semibold text-[#1B4A3C]'
                          : 'border-transparent text-[#66736D] hover:border-[#C2D1C9] hover:text-[#121815]'
                      "
                      @click="activeSectionId = sec.id"
                    >
                      {{ sec.heading }}
                    </a>
                  </li>
                </ul>
              </div>

              <!-- Related Posts in Sidebar -->
              <div v-if="relatedPosts.length" class="border-t border-[#EAECE7] pt-5">
                <div class="flex items-center justify-between">
                  <p class="font-['JetBrains_Mono',monospace] text-[10.5px] font-semibold tracking-[0.1em] text-[#66736D] uppercase">
                    Related posts
                  </p>
                  <NuxtLink
                    to="/blog"
                    class="text-[12px] font-semibold text-[#2C5A4D] no-underline hover:text-[#121815]"
                  >
                    All →
                  </NuxtLink>
                </div>
                <ul class="mt-3 space-y-2.5">
                  <li v-for="item in relatedPosts" :key="item.id">
                    <NuxtLink
                      :to="`/blog/${item.slug}`"
                      class="group block no-underline"
                    >
                      <span class="block text-[13.5px] leading-[1.4] font-semibold text-[#121815] transition-colors group-hover:text-[#2C5A4D]">
                        {{ item.title }}
                      </span>
                      <span class="mt-0.5 block font-['JetBrains_Mono',monospace] text-[11px] text-[#56635D]">
                        {{ item.date }}
                      </span>
                    </NuxtLink>
                  </li>
                </ul>
              </div>

              <!-- Compact App CTA at end of Sidebar -->
              <div class="rounded-[18px] bg-[linear-gradient(145deg,#0F1F1A_0%,#2C5A4D_165%)] p-5 text-white">
                <p class="font-['JetBrains_Mono',monospace] text-[10px] tracking-[0.14em] text-[#8FD6B8] uppercase">
                  Kapih Expense Tracker
                </p>
                <p class="mt-1.5 text-[15px] leading-[1.3] font-bold">
                  Try this in your family ledger
                </p>
                <p class="mt-1.5 text-[12.5px] leading-[1.5] text-white/75">
                  Shared household tracking and private spending in one calm Android app.
                </p>
                <NuxtLink
                  to="/#pricing"
                  class="mt-3.5 inline-flex h-9 w-full items-center justify-center gap-2 rounded-full bg-[#8FD6B8] px-4 text-[12.5px] font-semibold text-[#0F1F1A] no-underline transition-colors hover:bg-white"
                >
                  <svg class="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.335V3.149c0-.517.224-.998.61-1.335zm11.24 11.243l2.63 2.63-9.95 5.667 7.32-8.297zm3.666-2.088l2.587 1.473c.796.453.796 1.663 0 2.116l-2.587 1.473-2.912-2.531 2.912-2.531zM7.53 2.646l9.95 5.667-2.63 2.63-7.32-8.297z" />
                  </svg>
                  <span>Download on Google Play</span>
                </NuxtLink>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { getAdjacentPosts, getPostBySlug, getRelatedPosts } from '~/utils/blogPosts'
import { renderInlineMarkdown } from '~/utils/docsMarkdown'

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))

const post = computed(() => {
  const found = getPostBySlug(slug.value)
  if (!found) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Blog post not found',
    })
  }
  return found
})

const adjacent = computed(() => getAdjacentPosts(post.value.slug))
const relatedPosts = computed(() => getRelatedPosts(post.value.slug, 3))

const activeSectionId = ref(post.value.sections[0]?.id ?? '')
const readingProgress = ref(0)
const copied = ref(false)

watch(
  () => post.value.slug,
  () => {
    activeSectionId.value = post.value.sections[0]?.id ?? ''
    readingProgress.value = 0
    copied.value = false
  },
)

useSeoMeta({
  title: () => `${post.value.title} — Kapih Blog`,
  description: () => post.value.summary,
  ogTitle: () => `${post.value.title} — Kapih Blog`,
  ogDescription: () => post.value.summary,
})

const copyArticleLink = async () => {
  if (typeof window === 'undefined') return
  try {
    await navigator.clipboard.writeText(window.location.href)
    copied.value = true
    window.setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    copied.value = false
  }
}

const handleScroll = () => {
  const scrollTop = window.scrollY
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  readingProgress.value = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0

  let current = post.value.sections[0]?.id ?? ''
  for (const sec of post.value.sections) {
    const el = document.getElementById(sec.id)
    if (el && el.getBoundingClientRect().top <= 120) {
      current = sec.id
    }
  }
  activeSectionId.value = current
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
