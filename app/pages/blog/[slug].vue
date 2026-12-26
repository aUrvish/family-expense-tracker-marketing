<template>
  <main class="font-['Inter',system-ui,sans-serif] leading-[normal] text-[#121815]">
    <!-- Reading Progress Line -->
    <div class="sticky top-0 z-30 h-[2px] w-full bg-transparent" aria-hidden="true">
      <div
        class="h-full bg-[#2C5A4D] transition-[width] duration-150 ease-out"
        :style="{ width: `${readingProgress}%` }"
      />
    </div>

    <!-- Article Header -->
    <section class="border-b border-[#E4E6E1] bg-[radial-gradient(ellipse_65%_55%_at_75%_15%,#FFFFFF_0%,#F4F4F1_70%)]">
      <div class="mx-auto box-border max-w-[1120px] px-5 pt-8 pb-12 sm:px-8 sm:pt-12 sm:pb-14 min-[1001px]:px-10 min-[1001px]:pt-14 min-[1001px]:pb-16">
        <!-- Back Breadcrumb -->
        <div class="flex flex-wrap items-center justify-between gap-4">
          <NuxtLink
            to="/blog"
            class="group inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#56635D] no-underline transition-colors hover:text-[#2C5A4D]"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="transition-transform duration-150 group-hover:-translate-x-0.5"
              aria-hidden="true"
            >
              <path d="M19 12H5M11 18l-6-6 6-6" />
            </svg>
            <span>Back to blog</span>
          </NuxtLink>

          <button
            type="button"
            class="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DDE1DA] bg-white px-3.5 py-1.5 text-[12.5px] font-medium text-[#56635D] transition-colors hover:border-[#2C5A4D] hover:text-[#2C5A4D]"
            @click="copyArticleLink"
          >
            <svg
              v-if="!copied"
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
            <svg
              v-else
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="text-[#2C5A4D]"
              aria-hidden="true"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
            <span>{{ copied ? 'Link copied' : 'Copy link' }}</span>
          </button>
        </div>

        <div class="mt-8 grid grid-cols-1 gap-8 min-[1001px]:grid-cols-12 min-[1001px]:items-center min-[1001px]:gap-10">
          <!-- Title & Meta -->
          <div class="min-[1001px]:col-span-7">
            <div class="flex flex-wrap items-center gap-3">
              <span class="rounded-full border border-[#CFE0D8] bg-[#EAF3EE] px-3 py-1 font-['JetBrains_Mono',monospace] text-[11px] font-medium tracking-[0.08em] text-[#2C5A4D] uppercase">
                {{ post.category }}
              </span>
              <span class="font-['JetBrains_Mono',monospace] text-[12px] text-[#56635D]">
                {{ post.date }} · {{ post.readTime }}
              </span>
            </div>

            <h1 class="mt-5 text-[clamp(30px,7vw,40px)] leading-[1.08] font-extrabold tracking-[-0.04em] text-[#121815] sm:text-[44px]">
              {{ post.title }}
            </h1>

            <p class="mt-4 max-w-[600px] text-[17px] leading-[1.65] text-[#56635D] sm:text-[18.5px]">
              {{ post.summary }}
            </p>

            <div class="mt-6 flex items-center gap-3">
              <div class="flex h-9 w-9 items-center justify-center rounded-full bg-[#2C5A4D] text-[13px] font-bold text-white">
                K
              </div>
              <div class="text-[13.5px]">
                <p class="font-semibold text-[#121815]">{{ post.author }}</p>
                <p class="text-[12px] text-[#56635D]">Kapih Expense Tracker Guide</p>
              </div>
            </div>
          </div>

          <!-- Article Visual Banner -->
          <div class="min-[1001px]:col-span-5">
            <div
              class="flex h-56 flex-col justify-between rounded-[28px] border border-[#E4E6E1] p-5 shadow-[0_14px_36px_rgba(18,24,21,0.06)] sm:h-64"
              :class="post.id === 1 ? 'bg-[linear-gradient(145deg,#0F1F1A_0%,#2C5A4D_165%)] border-transparent text-white' : post.coverBg"
            >
              <div class="flex items-center justify-between gap-2">
                <span
                  class="rounded-full px-3 py-1 font-['JetBrains_Mono',monospace] text-[10.5px] font-medium tracking-[0.06em] uppercase"
                  :class="post.id === 1 ? 'bg-[#8FD6B8] text-[#0F1F1A]' : 'bg-white/95 text-[#2C5A4D]'"
                >
                  {{ post.category }}
                </span>
                <span
                  class="font-['JetBrains_Mono',monospace] text-[11px]"
                  :class="post.id === 1 ? 'text-white/75' : 'text-[#56635D]'"
                >
                  {{ post.readTime }}
                </span>
              </div>

              <div v-if="post.id === 1" class="rounded-[18px] border border-white/15 bg-white/10 p-4">
                <div class="flex justify-between text-[12px] font-semibold">
                  <span>Groceries</span>
                  <span class="text-[#8FD6B8]">On track · 62%</span>
                </div>
                <div class="mt-1.5 h-1.5 rounded-full bg-white/15">
                  <div class="h-full w-[62%] rounded-full bg-[#8FD6B8]" />
                </div>
                <div class="mt-3 flex justify-between text-[12px] font-semibold">
                  <span>Utilities</span>
                  <span class="text-white/80">Near limit · 88%</span>
                </div>
                <div class="mt-1.5 h-1.5 rounded-full bg-white/15">
                  <div class="h-full w-[88%] rounded-full bg-[#E08A2E]" />
                </div>
              </div>

              <div v-else-if="post.id === 2" class="flex items-center justify-between rounded-[16px] bg-white/95 px-4 py-3.5 shadow-2xs">
                <div class="flex pl-2">
                  <span class="-ml-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#DCE8E2] text-[12px] font-semibold">A</span>
                  <span class="-ml-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#DDE3F3] text-[12px] font-semibold">R</span>
                  <span class="-ml-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#F6E8CC] text-[12px] font-semibold">M</span>
                </div>
                <span class="font-['JetBrains_Mono',monospace] text-[13px] font-semibold text-[#2C5A4D]">₹13,650</span>
              </div>

              <div v-else-if="post.id === 3" class="flex gap-2 rounded-[16px] bg-white/95 p-2 shadow-2xs">
                <span class="flex-1 rounded-[12px] bg-[#2C5A4D] py-2.5 text-center text-[12.5px] font-semibold text-white">Household</span>
                <span class="flex-1 rounded-[12px] py-2.5 text-center text-[12.5px] font-semibold text-[#56635D]">Personal</span>
              </div>

              <div v-else-if="post.id === 4" class="flex items-center justify-between rounded-[16px] bg-white/95 px-4 py-3.5 shadow-2xs">
                <div>
                  <span class="block text-[12.5px] font-bold text-[#121815]">House Rent · Monthly</span>
                  <span class="text-[11px] text-[#56635D]">Repeats automatically</span>
                </div>
                <span class="font-['JetBrains_Mono',monospace] text-[13px] font-semibold text-[#2C5A4D]">₹18,500</span>
              </div>

              <div v-else-if="post.id === 5" class="grid grid-cols-2 gap-2.5">
                <div class="rounded-[14px] bg-white/95 px-3.5 py-3 text-[11px]">
                  <span class="text-[#56635D]">You will get</span>
                  <b class="mt-0.5 block text-[15px] text-[#2C5A4D]">₹12,500</b>
                </div>
                <div class="rounded-[14px] bg-white/95 px-3.5 py-3 text-[11px]">
                  <span class="text-[#7A3A2E]">You will give</span>
                  <b class="mt-0.5 block text-[15px] text-[#B03A2A]">₹4,000</b>
                </div>
              </div>

              <div v-else-if="post.id === 6" class="flex items-center justify-between rounded-[16px] bg-white/95 px-4 py-3.5 shadow-2xs">
                <div>
                  <span class="block text-[13px] font-bold text-[#121815]">Sharma Parivar</span>
                  <span class="text-[11px] text-[#56635D]">Tap to switch workspace</span>
                </div>
                <span class="rounded-full bg-[#DCE8E2] px-2.5 py-1 text-[11px] font-semibold text-[#2C5A4D]">Active</span>
              </div>

              <div v-else class="flex items-center justify-between rounded-[16px] bg-white/95 px-4 py-3.5 shadow-2xs">
                <div>
                  <span class="block text-[13px] font-bold text-[#121815]">{{ post.category }} guide</span>
                  <span class="text-[11px] text-[#56635D]">{{ post.date }}</span>
                </div>
                <span class="rounded-full bg-[#DCE8E2] px-2.5 py-1 font-['JetBrains_Mono',monospace] text-[10.5px] font-semibold text-[#2C5A4D]">{{ post.readTime }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Main Article Body + Right Sticky Rail -->
    <section class="bg-white">
      <div class="mx-auto box-border max-w-[1120px] px-5 py-12 sm:px-8 sm:py-16 min-[1001px]:px-10">
        <div class="grid grid-cols-1 gap-12 min-[1001px]:grid-cols-12">
          <!-- Article Content -->
          <article class="min-w-0 min-[1001px]:col-span-8">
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

            <!-- In-Article App CTA -->
            <div class="mt-4 flex flex-col justify-between gap-5 rounded-[24px] bg-[linear-gradient(135deg,#0F1F1A_0%,#2C5A4D_165%)] p-7 text-white sm:flex-row sm:items-center">
              <div class="max-w-[400px]">
                <p class="font-['JetBrains_Mono',monospace] text-[10.5px] tracking-[0.14em] text-[#8FD6B8] uppercase">
                  Kapih Expense Tracker
                </p>
                <h3 class="mt-2 text-[21px] leading-[1.2] font-extrabold tracking-[-0.025em]">
                  Try this workflow in your own family ledger
                </h3>
                <p class="mt-2 text-[14px] leading-[1.6] text-white/75">
                  Shared household tracking and private personal spending in one calm Android app.
                </p>
              </div>
              <div class="flex shrink-0 flex-wrap gap-2.5">
                <a
                  href="https://play.google.com/store/apps/details?id=com.kapihexpense.tracker"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex h-10 items-center rounded-full bg-[#8FD6B8] px-5 text-[13.5px] font-semibold text-[#0F1F1A] no-underline transition-colors hover:bg-white"
                >
                  Get on Google Play
                </a>
                <NuxtLink
                  to="/features"
                  class="inline-flex h-10 items-center rounded-full border border-white/25 px-4 text-[13.5px] font-semibold text-white no-underline transition-colors hover:border-[#8FD6B8] hover:text-[#8FD6B8]"
                >
                  Explore features
                </NuxtLink>
              </div>
            </div>

            <!-- Previous / Next Article Cards -->
            <div class="mt-8 grid grid-cols-1 gap-4 border-t border-[#ECEEE9] pt-8 sm:grid-cols-2">
              <div>
                <NuxtLink
                  v-if="adjacent.prev"
                  :to="`/blog/${adjacent.prev.slug}`"
                  class="group flex h-full flex-col justify-between rounded-[18px] border border-[#E4E6E1] bg-[#FAFBF9] p-5 no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2C5A4D] hover:bg-white hover:shadow-[0_10px_24px_-16px_rgba(44,90,77,0.3)]"
                >
                  <span class="flex items-center gap-1.5 text-[11.5px] font-medium text-[#66736D]">
                    <span class="transition-transform duration-200 group-hover:-translate-x-1">←</span>
                    <span>Previous guide</span>
                  </span>
                  <span class="mt-2 text-[15px] leading-[1.35] font-bold text-[#121815] group-hover:text-[#2C5A4D]">
                    {{ adjacent.prev.title }}
                  </span>
                </NuxtLink>
              </div>

              <div>
                <NuxtLink
                  v-if="adjacent.next"
                  :to="`/blog/${adjacent.next.slug}`"
                  class="group flex h-full flex-col items-end justify-between rounded-[18px] border border-[#E4E6E1] bg-[#FAFBF9] p-5 text-right no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2C5A4D] hover:bg-white hover:shadow-[0_10px_24px_-16px_rgba(44,90,77,0.3)]"
                >
                  <span class="flex items-center gap-1.5 text-[11.5px] font-medium text-[#66736D]">
                    <span>Next guide</span>
                    <span class="transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </span>
                  <span class="mt-2 text-[15px] leading-[1.35] font-bold text-[#121815] group-hover:text-[#2C5A4D]">
                    {{ adjacent.next.title }}
                  </span>
                </NuxtLink>
              </div>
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

              <div class="rounded-[18px] border border-[#E4E6E1] bg-[#F7F7F4] p-5">
                <p class="text-[13.5px] font-bold text-[#121815]">Need step-by-step help?</p>
                <p class="mt-1.5 text-[13px] leading-[1.55] text-[#56635D]">
                  Browse screen-by-screen guides for every tab in our Knowledge Base.
                </p>
                <NuxtLink
                  to="/docs"
                  class="mt-3.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#2C5A4D] no-underline hover:text-[#121815]"
                >
                  <span>Open Kapih Docs</span>
                  <span>→</span>
                </NuxtLink>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <!-- Related Guides -->
    <section class="border-t border-[#E4E6E1] bg-[#F3F3F0]">
      <div class="mx-auto box-border max-w-[1120px] px-5 py-14 sm:px-8 sm:py-16 min-[1001px]:px-10">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p class="font-['JetBrains_Mono',monospace] text-[11.5px] tracking-[0.14em] text-[#56635D] uppercase">
              Keep reading
            </p>
            <h2 class="mt-2 text-[28px] leading-[1.1] font-extrabold tracking-[-0.035em] text-[#121815] sm:text-[32px]">
              More family finance guides
            </h2>
          </div>
          <NuxtLink
            to="/blog"
            class="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#DDE1DA] bg-white px-4 text-[13.5px] font-semibold text-[#121815] no-underline transition-colors hover:border-[#2C5A4D] hover:text-[#2C5A4D]"
          >
            <span>All articles</span>
            <span>→</span>
          </NuxtLink>
        </div>

        <div class="mt-8 grid grid-cols-1 gap-5 min-[1001px]:grid-cols-3">
          <NuxtLink
            v-for="item in relatedPosts"
            :key="item.id"
            :to="`/blog/${item.slug}`"
            class="group flex flex-col justify-between rounded-[24px] border border-[#E4E6E1] bg-white p-5 no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C7CEC9] hover:shadow-[0_14px_34px_rgba(18,24,21,0.07)]"
          >
            <div>
              <div class="flex items-center justify-between gap-2">
                <span class="rounded-full bg-[#EAF3EE] px-2.5 py-0.5 font-['JetBrains_Mono',monospace] text-[10.5px] font-medium text-[#2C5A4D] uppercase">
                  {{ item.category }}
                </span>
                <span class="font-['JetBrains_Mono',monospace] text-[11px] text-[#56635D]">
                  {{ item.readTime }}
                </span>
              </div>
              <h3 class="mt-3.5 text-[18px] leading-[1.3] font-bold tracking-[-0.02em] text-[#121815] group-hover:text-[#2C5A4D]">
                {{ item.title }}
              </h3>
              <p class="mt-2 text-[14px] leading-[1.6] text-[#56635D]">
                {{ item.summary }}
              </p>
            </div>
            <span class="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#2C5A4D]">
              <span>Read guide</span>
              <span class="transition-transform duration-150 group-hover:translate-x-0.5">→</span>
            </span>
          </NuxtLink>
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
