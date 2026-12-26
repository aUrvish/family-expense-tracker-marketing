<template>
  <main class="border-t border-[#E6E8E2] bg-white font-['Inter',system-ui,sans-serif] leading-[normal] text-[#121815]">
    <div class="flex w-full">
      <!-- Left Navigation Sidebar (Desktop) -->
      <aside class="hidden w-[264px] shrink-0 border-r border-[#EAECE7] bg-[#F7F7F4] lg:block">
        <div class="sticky top-0 flex max-h-screen flex-col overflow-y-auto px-4 py-6">
          <!-- Brand Header -->
          <div class="mb-6 flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              <div class="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#2C5A4D] text-white shadow-[0_2px_8px_rgba(44,90,77,0.22)]">
                <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                </svg>
              </div>
              <div>
                <p class="text-[14px] font-bold tracking-[-0.015em] text-[#121815]">Kapih Docs</p>
                <p class="font-['JetBrains_Mono',monospace] text-[10px] uppercase tracking-[0.07em] text-[#66736D]">Knowledge Base</p>
              </div>
            </div>
            <span class="rounded-full border border-[#D4E2DB] bg-[#EAF3EE] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[10px] font-medium text-[#2C5A4D]">
              App
            </span>
          </div>

          <!-- Sidebar Search Shortcut -->
          <button
            type="button"
            class="mb-6 flex w-full items-center justify-between rounded-[10px] border border-[#E0E3DC] bg-white px-3 py-2 text-[12.5px] text-[#66736D] shadow-[0_1px_2px_rgba(18,24,21,0.03)] transition-all duration-150 hover:border-[#2C5A4D]/50 hover:text-[#121815]"
            @click="openSearch"
          >
            <span class="flex items-center gap-2">
              <svg viewBox="0 0 24 24" class="h-3.5 w-3.5 text-[#7A8680]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <span>Quick search...</span>
            </span>
            <kbd class="rounded-[5px] border border-[#E6E8E2] bg-[#F7F7F4] px-1.5 py-0.5 font-['JetBrains_Mono',monospace] text-[9.5px] font-medium text-[#66736D]">
              ⌘K
            </kbd>
          </button>

          <!-- Collapsible Category Groups -->
          <nav aria-label="Knowledge Base categories" class="space-y-1">
            <div v-for="group in docGroups" :key="group.id" class="pb-2">
              <button
                type="button"
                class="group flex w-full items-center justify-between rounded-[8px] px-2 py-1.5 text-left transition-colors duration-150 hover:bg-[#ECEEE9]/70"
                @click="toggleGroup(group.id)"
              >
                <span class="text-[12.5px] font-bold tracking-[0.01em] text-[#222D28]">
                  {{ group.title }}
                </span>
                <svg
                  viewBox="0 0 24 24"
                  class="h-3.5 w-3.5 shrink-0 text-[#7A8680] transition-transform duration-200 ease-out"
                  :class="expandedGroups.includes(group.id) ? 'rotate-90 text-[#2C5A4D]' : ''"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>

              <div
                class="grid transition-[grid-template-rows,opacity] duration-250 ease-out"
                :class="expandedGroups.includes(group.id) ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"
              >
                <div class="overflow-hidden">
                  <ul class="ml-2 mt-1 space-y-0.5 border-l border-[#DFE3DC] pl-2.5">
                    <li v-for="item in group.articles" :key="item.id">
                      <button
                        type="button"
                        class="relative flex w-full items-center rounded-[8px] px-2.5 py-1.5 text-left text-[13.5px] transition-all duration-150"
                        :class="
                          activeArticleId === item.id
                            ? 'bg-[#E6F1EC] font-semibold text-[#1B4A3C]'
                            : 'text-[#56635D] hover:bg-[#ECEEE9]/70 hover:text-[#121815]'
                        "
                        @click="selectArticle(item.id)"
                      >
                        <span
                          v-if="activeArticleId === item.id"
                          class="absolute -left-[11px] top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-full bg-[#2C5A4D]"
                        ></span>
                        <span class="truncate">{{ item.title }}</span>
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </nav>

          <!-- Subtle Bottom Support Link -->
          <div class="mt-6 border-t border-[#E6E8E2] pt-4">
            <a
              href="mailto:support@kapihexpence.com"
              class="group flex items-center justify-between rounded-[10px] px-2.5 py-2 text-[12.5px] font-medium text-[#56635D] transition-colors hover:bg-[#ECEEE9]/80 hover:text-[#121815]"
            >
              <span class="flex items-center gap-2">
                <svg viewBox="0 0 24 24" class="h-3.5 w-3.5 text-[#2C5A4D]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>Email support</span>
              </span>
              <span class="text-[#8E9A94] transition-transform duration-150 group-hover:translate-x-0.5">→</span>
            </a>
          </div>
        </div>
      </aside>

      <!-- Main Column Wrapper -->
      <div class="flex min-w-0 flex-1 flex-col bg-white">
        <!-- Crisp Sticky Docs Top Bar -->
        <div class="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-[#EAECE7] bg-white/95 px-5 py-3 backdrop-blur-md sm:px-10">
          <div class="flex min-w-0 flex-1 items-center gap-3">
            <!-- Mobile Sidebar Toggle -->
            <button
              type="button"
              class="inline-flex h-8.5 items-center gap-1.5 rounded-[8px] border border-[#DDE1DA] bg-[#F7F7F4] px-2.5 text-[12.5px] font-semibold text-[#121815] transition-colors hover:border-[#2C5A4D] lg:hidden"
              @click="mobileNavOpen = true"
            >
              <svg viewBox="0 0 24 24" class="h-4 w-4 text-[#2C5A4D]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
              <span>Menu</span>
            </button>

            <!-- Breadcrumb in Sticky Bar -->
            <div class="hidden min-w-0 items-center gap-2 text-[12.5px] sm:flex">
              <span class="truncate text-[#66736D]">{{ activeGroup?.title }}</span>
              <svg viewBox="0 0 24 24" class="h-3 w-3 shrink-0 text-[#B0B8B3]" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
              <span class="truncate font-semibold text-[#121815]">{{ activeArticle.title }}</span>
            </div>

            <!-- Mobile Search Button -->
            <button
              type="button"
              class="flex h-8.5 flex-1 items-center gap-2 rounded-[8px] border border-[#DDE1DA] bg-[#F7F7F4] px-3 text-[12.5px] text-[#66736D] lg:hidden"
              @click="openSearch"
            >
              <svg viewBox="0 0 24 24" class="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <span>Search docs...</span>
            </button>
          </div>

          <!-- Top Right Quiet Links -->
          <div class="hidden items-center gap-5 text-[13px] sm:flex">
            <NuxtLink to="/features" class="font-medium text-[#56635D] transition-colors hover:text-[#2C5A4D]">
              Features
            </NuxtLink>
            <NuxtLink to="/pricing" class="font-medium text-[#56635D] transition-colors hover:text-[#2C5A4D]">
              Pricing
            </NuxtLink>
            <NuxtLink to="/blog" class="font-medium text-[#56635D] transition-colors hover:text-[#2C5A4D]">
              Blog
            </NuxtLink>
            <button
              type="button"
              class="inline-flex h-8 items-center gap-1.5 rounded-[8px] border border-[#E0E3DC] bg-[#F7F7F4] px-2.5 text-[12px] font-medium text-[#56635D] transition-colors hover:border-[#2C5A4D]/50 hover:text-[#121815]"
              @click="openSearch"
            >
              <svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <span>Search</span>
              <kbd class="ml-0.5 rounded bg-white px-1 py-0.5 font-['JetBrains_Mono',monospace] text-[9.5px] text-[#66736D]">Ctrl K</kbd>
            </button>
          </div>

          <!-- Smooth Reading Progress Line -->
          <div class="pointer-events-none absolute inset-x-0 bottom-0 h-[2px]" aria-hidden="true">
            <div
              class="h-full bg-[#2C5A4D] transition-[width] duration-150 ease-out"
              :style="{ width: `${readingProgress}%` }"
            ></div>
          </div>
        </div>

        <!-- Article + Right TOC -->
        <div class="flex flex-1 flex-col xl:flex-row">
          <article class="min-w-0 flex-1 px-5 py-7 sm:px-8 lg:px-10 lg:py-9">
            <div class="mx-auto max-w-[820px]">
              <Transition
                mode="out-in"
                enter-active-class="transition-all duration-250 ease-out"
                enter-from-class="opacity-0 translate-y-2.5"
                enter-to-class="opacity-100 translate-y-0"
                leave-active-class="transition-all duration-150 ease-in"
                leave-from-class="opacity-100 translate-y-0"
                leave-to-class="opacity-0 -translate-y-1.5"
              >
                <div :key="activeArticle.id">
                  <!-- Category Eyebrow -->
                  <p class="inline-flex items-center gap-2 font-['JetBrains_Mono',monospace] text-[11px] font-medium uppercase tracking-[0.09em] text-[#2C5A4D]">
                    <span class="h-1.5 w-1.5 rounded-full bg-[#2C5A4D]"></span>
                    <span>{{ activeGroup?.title }}</span>
                  </p>

                  <!-- Title -->
                  <h1 class="mt-3 text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#121815] sm:text-[40px]">
                    {{ activeArticle.title }}
                  </h1>

                  <!-- Lead Paragraph -->
                  <p
                    v-if="activeArticle.lead"
                    class="mt-4 text-[16.5px] leading-[1.68] text-[#52605A]"
                  >
                    {{ activeArticle.lead }}
                  </p>

                  <!-- Subtle Meta Bar -->
                  <div class="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[#EAECE7] pb-5 text-[12.5px] text-[#66736D]">
                    <span class="flex items-center gap-1.5">
                      <svg viewBox="0 0 24 24" class="h-3.5 w-3.5 text-[#2C5A4D]" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      <span>{{ readTimeLabel }}</span>
                    </span>
                    <span class="flex items-center gap-1.5">
                      <svg viewBox="0 0 24 24" class="h-3.5 w-3.5 text-[#2C5A4D]" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                        <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
                        <path d="M12 18h.01" />
                      </svg>
                      <span>Kapih Android App</span>
                    </span>
                    <button
                      v-if="activeArticle.id === 'introduction'"
                      type="button"
                      class="ml-auto inline-flex items-center gap-1 font-semibold text-[#2C5A4D] transition-colors hover:text-[#121815]"
                      @click="selectArticle('quick-start')"
                    >
                      <span>Start with Quick Guide</span>
                      <span>→</span>
                    </button>
                  </div>

                  <!-- Introduction Featured Highlights (Only on Intro Page) -->
                  <div v-if="activeArticle.id === 'introduction'" class="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <button
                      v-for="card in introCards"
                      :key="card.targetId"
                      type="button"
                      class="group flex flex-col items-start rounded-[14px] border border-[#E6E8E2] bg-[#FAFBF9] p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2C5A4D]/45 hover:bg-white hover:shadow-[0_10px_24px_-16px_rgba(44,90,77,0.3)]"
                      @click="selectArticle(card.targetId)"
                    >
                      <span class="flex h-8 w-8 items-center justify-center rounded-[9px] bg-[#E6F1EC] text-[#2C5A4D] transition-colors group-hover:bg-[#2C5A4D] group-hover:text-white">
                        <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <path :d="card.iconPath" />
                        </svg>
                      </span>
                      <p class="mt-3 text-[14px] font-bold text-[#121815]">{{ card.title }}</p>
                      <p class="mt-1 text-[12.5px] leading-[1.5] text-[#606E68]">{{ card.desc }}</p>
                    </button>
                  </div>

                  <!-- Article Sections -->
                  <div class="mt-1">
                    <section
                      v-for="(sec, idx) in activeArticle.sections"
                      :key="sec.id"
                      :id="sec.id"
                      :class="[
                        'scroll-mt-[84px] py-6',
                        idx < activeArticle.sections.length - 1 ? 'border-b border-[#ECEEE9]' : '',
                      ]"
                    >
                      <h2 class="group flex items-center gap-2 text-[22px] font-bold leading-[1.28] tracking-[-0.02em] text-[#121815]">
                        <span>{{ sec.heading }}</span>
                        <a
                          :href="`#${sec.id}`"
                          class="text-[16px] font-medium text-[#B8C0BC] opacity-0 transition-all duration-150 hover:text-[#2C5A4D] group-hover:opacity-100"
                          :aria-label="`Jump to ${sec.heading}`"
                        >
                          #
                        </a>
                      </h2>

                      <div class="mt-3.5 space-y-3.5">
                        <p
                          v-for="(para, pIdx) in sec.paragraphs"
                          :key="pIdx"
                          class="text-[15.5px] leading-[1.78] text-[#3F4B46]"
                          v-html="renderInlineMarkdown(para)"
                        ></p>
                      </div>

                      <!-- Clean UI Chips -->
                      <div v-if="sec.chips && sec.chips.length" class="mt-4 flex flex-wrap gap-2">
                        <span
                          v-for="chip in sec.chips"
                          :key="chip"
                          class="rounded-full border border-[#DFE4DD] bg-[#F6F8F5] px-3.5 py-1 font-['JetBrains_Mono',monospace] text-[11.5px] font-medium text-[#1F473A] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#2C5A4D]/40 hover:bg-[#E6F1EC]"
                        >
                          {{ chip }}
                        </span>
                      </div>

                      <!-- Crisp Minimal Bullet List -->
                      <ul v-if="sec.bullets && sec.bullets.length" class="mt-5 space-y-3">
                        <li
                          v-for="(bullet, bIdx) in sec.bullets"
                          :key="bIdx"
                          class="flex items-start gap-3.5 text-[15px] leading-[1.68] text-[#3F4B46]"
                        >
                          <span class="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#2C5A4D] ring-4 ring-[#E6F1EC]"></span>
                          <span>
                            <strong v-if="bullet.label" class="font-semibold text-[#121815]">
                              {{ bullet.label }}:
                            </strong>
                            <span v-html="renderInlineMarkdown(bullet.text)"></span>
                          </span>
                        </li>
                      </ul>

                      <!-- Clean Table -->
                      <div
                        v-if="sec.table && sec.table.rows.length"
                        class="mt-5 overflow-hidden rounded-[12px] border border-[#E4E6E1] bg-white"
                      >
                        <table class="w-full border-collapse text-left text-[13.5px]">
                          <thead>
                            <tr class="border-b border-[#E4E6E1] bg-[#F7F7F4]">
                              <th
                                v-for="col in sec.table.headers"
                                :key="col"
                                class="px-4 py-3 font-semibold text-[#121815]"
                              >
                                {{ col }}
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr
                              v-for="(row, rIdx) in sec.table.rows"
                              :key="rIdx"
                              class="border-b border-[#ECEEE9] transition-colors last:border-b-0 hover:bg-[#FAFBF9]"
                            >
                              <td
                                v-for="(cell, cIdx) in row"
                                :key="cIdx"
                                :class="[
                                  'px-4 py-3',
                                  cIdx === 0 ? 'font-medium text-[#121815]' : 'text-[#56635D]',
                                ]"
                                v-html="renderInlineMarkdown(cell)"
                              ></td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <!-- Optional Fenced Code Blocks -->
                      <div
                        v-if="sec.codeBlocks && sec.codeBlocks.length"
                        class="mt-5 space-y-3"
                      >
                        <pre
                          v-for="(block, cIdx) in sec.codeBlocks"
                          :key="cIdx"
                          class="overflow-x-auto rounded-[12px] border border-[#E4E6E1] bg-[#0F1F1A] px-4 py-3.5 font-['JetBrains_Mono',monospace] text-[13px] leading-[1.6] text-[#E6F1EC]"
                        ><code>{{ block.code }}</code></pre>
                      </div>

                      <!-- Mintlify-style Left-Accent Callout Tip -->
                      <div
                        v-if="sec.note"
                        class="mt-5 rounded-r-[12px] border-l-[3px] border-[#2C5A4D] bg-[#F3F8F5] px-4 py-3.5 text-[14px] leading-[1.65] text-[#224237]"
                      >
                        <strong class="font-semibold text-[#1B4A3C]">Tip: </strong><span v-html="renderInlineMarkdown(sec.note)"></span>
                      </div>
                    </section>
                  </div>

                  <!-- Helpful Feedback Strip -->
                  <div class="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#EAECE7] pt-6">
                    <div class="flex items-center gap-3">
                      <span class="text-[13px] font-medium text-[#56635D]">Was this guide helpful?</span>
                      <div v-if="!feedbackGiven" class="flex items-center gap-1.5">
                        <button
                          type="button"
                          class="rounded-full border border-[#DDE1DA] bg-white px-3 py-1 text-[12px] font-medium text-[#121815] transition-all duration-150 hover:border-[#2C5A4D] hover:bg-[#E6F1EC] hover:text-[#1B4A3C]"
                          @click="giveFeedback('yes')"
                        >
                          Yes
                        </button>
                        <button
                          type="button"
                          class="rounded-full border border-[#DDE1DA] bg-white px-3 py-1 text-[12px] font-medium text-[#56635D] transition-all duration-150 hover:border-[#121815] hover:text-[#121815]"
                          @click="giveFeedback('no')"
                        >
                          No
                        </button>
                      </div>
                      <span v-else class="text-[12.5px] font-medium text-[#2C5A4D]">
                        Thanks for your feedback!
                      </span>
                    </div>

                    <a
                      href="https://play.google.com/store/apps/details?id=com.kapihexpense.tracker"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="text-[12.5px] font-semibold text-[#2C5A4D] transition-colors hover:text-[#121815]"
                    >
                      Get Kapih on Google Play →
                    </a>
                  </div>

                  <!-- Previous / Next Page Navigation -->
                  <div class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <button
                        v-if="prevArticle"
                        type="button"
                        class="group flex w-full flex-col items-start rounded-[14px] border border-[#E4E6E1] bg-[#FAFBF9] px-5 py-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2C5A4D]/60 hover:bg-white hover:shadow-[0_10px_24px_-18px_rgba(44,90,77,0.35)]"
                        @click="selectArticle(prevArticle.id)"
                      >
                        <span class="flex items-center gap-1.5 text-[11.5px] font-medium text-[#66736D]">
                          <span class="transition-transform duration-200 group-hover:-translate-x-1">←</span>
                          <span>Previous</span>
                        </span>
                        <span class="mt-1.5 text-[14.5px] font-bold text-[#121815] group-hover:text-[#2C5A4D]">
                          {{ prevArticle.title }}
                        </span>
                      </button>
                    </div>

                    <div>
                      <button
                        v-if="nextArticle"
                        type="button"
                        class="group flex w-full flex-col items-end rounded-[14px] border border-[#E4E6E1] bg-[#FAFBF9] px-5 py-4 text-right transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2C5A4D]/60 hover:bg-white hover:shadow-[0_10px_24px_-18px_rgba(44,90,77,0.35)]"
                        @click="selectArticle(nextArticle.id)"
                      >
                        <span class="flex items-center gap-1.5 text-[11.5px] font-medium text-[#66736D]">
                          <span>Next page</span>
                          <span class="transition-transform duration-200 group-hover:translate-x-1">→</span>
                        </span>
                        <span class="mt-1.5 text-[14.5px] font-bold text-[#121815] group-hover:text-[#2C5A4D]">
                          {{ nextArticle.title }}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </Transition>
            </div>
          </article>

          <!-- Right Sticky "On this page" TOC -->
          <aside class="hidden w-[228px] shrink-0 px-5 py-9 xl:block">
            <div class="sticky top-[84px]">
              <p class="font-['JetBrains_Mono',monospace] text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#66736D]">
                On this page
              </p>
              <ul class="mt-3.5 space-y-1 border-l border-[#EAECE7]">
                <li v-for="sec in activeArticle.sections" :key="sec.id">
                  <a
                    :href="`#${sec.id}`"
                    class="-ml-[1px] block border-l-2 py-1.5 pl-3.5 text-[13px] leading-[1.4] transition-all duration-200"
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
          </aside>
        </div>
      </div>
    </div>

    <!-- Mobile Topics Drawer -->
    <Transition
      enter-active-class="transition-opacity duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="mobileNavOpen"
        class="fixed inset-0 z-50 flex lg:hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Knowledge Base topics"
      >
        <div class="fixed inset-0 bg-[#0F1F1A]/40 backdrop-blur-[2px]" @click="mobileNavOpen = false"></div>
        <Transition
          appear
          enter-active-class="transition-transform duration-250 ease-out"
          enter-from-class="-translate-x-full"
          enter-to-class="translate-x-0"
        >
          <div class="relative z-10 flex h-full w-[300px] max-w-[85vw] flex-col overflow-y-auto bg-[#F7F7F4] px-5 py-6 text-[#121815] shadow-2xl">
            <div class="mb-5 flex items-center justify-between border-b border-[#E6E8E2] pb-3.5">
              <span class="text-[15px] font-bold">Kapih Docs</span>
              <button
                type="button"
                class="flex h-8 w-8 items-center justify-center rounded-full border border-[#DDE1DA] bg-white text-[#121815] transition-colors hover:border-[#2C5A4D]"
                aria-label="Close topics menu"
                @click="mobileNavOpen = false"
              >
                ✕
              </button>
            </div>

            <nav class="space-y-1.5">
              <div v-for="group in docGroups" :key="group.id" class="pb-1">
                <button
                  type="button"
                  class="flex w-full items-center justify-between rounded-[8px] px-2 py-1.5 text-left hover:bg-[#ECEEE9]"
                  @click="toggleGroup(group.id)"
                >
                  <span class="text-[13px] font-bold">{{ group.title }}</span>
                  <svg
                    viewBox="0 0 24 24"
                    class="h-3.5 w-3.5 text-[#66736D] transition-transform duration-200"
                    :class="expandedGroups.includes(group.id) ? 'rotate-90 text-[#2C5A4D]' : ''"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.2"
                    aria-hidden="true"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
                <div
                  class="grid transition-[grid-template-rows,opacity] duration-200 ease-out"
                  :class="expandedGroups.includes(group.id) ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"
                >
                  <div class="overflow-hidden">
                    <ul class="mt-1 space-y-0.5 pl-3 pb-1">
                      <li v-for="item in group.articles" :key="item.id">
                        <button
                          type="button"
                          class="w-full rounded-[8px] px-2.5 py-1.5 text-left text-[13px] transition-colors"
                          :class="
                            activeArticleId === item.id
                              ? 'bg-[#E6F1EC] font-semibold text-[#1B4A3C]'
                              : 'text-[#56635D] hover:bg-white'
                          "
                          @click="selectArticle(item.id)"
                        >
                          {{ item.title }}
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </nav>
          </div>
        </Transition>
      </div>
    </Transition>

    <!-- Search Modal (Ctrl + K) -->
    <Transition
      enter-active-class="transition-opacity duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="searchOpen"
        class="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28"
        role="dialog"
        aria-modal="true"
        aria-label="Search Knowledge Base"
      >
        <div class="fixed inset-0 bg-[#0F1F1A]/45 backdrop-blur-[3px]" @click="searchOpen = false"></div>
        <Transition
          appear
          enter-active-class="transition-all duration-200 ease-out"
          enter-from-class="opacity-0 scale-95 translate-y-2"
          enter-to-class="opacity-100 scale-100 translate-y-0"
        >
          <div class="relative z-10 w-full max-w-[600px] overflow-hidden rounded-[18px] border border-[#E4E6E1] bg-white text-[#121815] shadow-2xl">
            <div class="flex items-center gap-3 border-b border-[#ECEEE9] px-4 py-3.5">
              <svg viewBox="0 0 24 24" class="h-4 w-4 shrink-0 text-[#2C5A4D]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                ref="searchInputRef"
                v-model="searchQuery"
                type="text"
                placeholder="Search guides (e.g. Personal, UPI, Recurring, Filters, Reports)..."
                class="w-full bg-transparent text-[14.5px] outline-none placeholder:text-[#8A958F]"
              />
              <button
                type="button"
                class="rounded-[6px] border border-[#E4E6E1] bg-[#F7F7F4] px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[10.5px] text-[#66736D] transition-colors hover:border-[#2C5A4D] hover:text-[#121815]"
                @click="searchOpen = false"
              >
                Esc
              </button>
            </div>

            <div class="max-h-[380px] overflow-y-auto p-2.5">
              <div v-if="searchResults.length === 0" class="py-10 text-center text-[13.5px] text-[#66736D]">
                No matching guides found for "{{ searchQuery }}".
              </div>
              <ul v-else class="space-y-0.5">
                <li v-for="hit in searchResults" :key="`${hit.articleId}-${hit.sectionId || 'top'}`">
                  <button
                    type="button"
                    class="group flex w-full items-center justify-between rounded-[11px] px-3.5 py-2.5 text-left transition-colors hover:bg-[#F3F8F5]"
                    @click="jumpToSearchResult(hit.articleId, hit.sectionId)"
                  >
                    <div class="min-w-0 pr-3">
                      <p class="truncate text-[14px] font-semibold text-[#121815]">
                        {{ hit.sectionHeading || hit.articleTitle }}
                      </p>
                      <p class="truncate text-[12px] text-[#66736D]">
                        {{ hit.groupTitle }} · {{ hit.articleTitle }}
                      </p>
                    </div>
                    <span class="shrink-0 text-[12px] font-medium text-[#2C5A4D] transition-transform duration-150 group-hover:translate-x-0.5">
                      Open →
                    </span>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </main>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { loadDocGroups, renderInlineMarkdown } from '~/utils/docsMarkdown'

useSeoMeta({
  title: 'Docs & Knowledge Base — Kapih Expense Tracker',
  description:
    'Step-by-step Kapih Knowledge Base: learn how to track Household & Personal expenses, set Category Budgets, automate Recurring transactions, and run Monthly Reports.',
})

const docGroups = loadDocGroups()

const flatArticles = computed(() =>
  docGroups.flatMap((g) => g.articles.map((a) => ({ groupId: g.id, groupTitle: g.title, article: a })))
)

const introCards = [
  {
    targetId: 'add-transaction',
    title: 'Add Transaction',
    desc: 'Log expenses, income, UPI/cards & visibility.',
    iconPath: 'M12 5v14M5 12h14',
  },
  {
    targetId: 'search-and-filters',
    title: 'Ledger & Filters',
    desc: 'Filter by type, date, category & member.',
    iconPath: 'M3 6h18M7 12h10M10 18h4',
  },
  {
    targetId: 'monthly-reports',
    title: 'Monthly Reports',
    desc: 'Week 1–4 chart and category breakdown.',
    iconPath: 'M3 3v18h18M7 16v-4M12 16V8M17 16v-6',
  },
]

const activeArticleId = ref<string>('introduction')
const activeSectionId = ref<string>('what-is-kapih')
const readingProgress = ref<number>(0)
const feedbackGiven = ref<'yes' | 'no' | null>(null)
const expandedGroups = ref<string[]>(['getting-started', 'home-tracking'])
const mobileNavOpen = ref<boolean>(false)
const searchOpen = ref<boolean>(false)
const searchQuery = ref<string>('')
const searchInputRef = ref<HTMLInputElement | null>(null)

const activeEntry = computed(
  () => flatArticles.value.find((entry) => entry.article.id === activeArticleId.value) ?? flatArticles.value[0]
)

const activeArticle = computed(() => activeEntry.value.article)
const activeGroup = computed(() => docGroups.find((g) => g.id === activeEntry.value.groupId))

const readTimeLabel = computed(() => {
  const words = activeArticle.value.sections
    .flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets?.map((b) => `${b.label ?? ''} ${b.text}`) ?? [])])
    .join(' ')
    .trim()
    .split(/\s+/).length
  const mins = Math.max(1, Math.round(words / 180))
  return `${mins} min read`
})

const giveFeedback = (val: 'yes' | 'no') => {
  feedbackGiven.value = val
}

const activeIndex = computed(() =>
  flatArticles.value.findIndex((entry) => entry.article.id === activeArticleId.value)
)

const prevArticle = computed(() =>
  activeIndex.value > 0 ? flatArticles.value[activeIndex.value - 1].article : null
)

const nextArticle = computed(() =>
  activeIndex.value < flatArticles.value.length - 1
    ? flatArticles.value[activeIndex.value + 1].article
    : null
)

const toggleGroup = (groupId: string) => {
  if (expandedGroups.value.includes(groupId)) {
    expandedGroups.value = expandedGroups.value.filter((id) => id !== groupId)
  } else {
    expandedGroups.value = [...expandedGroups.value, groupId]
  }
}

const selectArticle = (articleId: string, sectionId?: string) => {
  activeArticleId.value = articleId
  mobileNavOpen.value = false

  const owner = flatArticles.value.find((e) => e.article.id === articleId)
  if (owner && !expandedGroups.value.includes(owner.groupId)) {
    expandedGroups.value = [...expandedGroups.value, owner.groupId]
  }
  activeSectionId.value = sectionId ?? owner?.article.sections[0]?.id ?? ''
  readingProgress.value = 0
  feedbackGiven.value = null

  if (typeof window !== 'undefined') {
    nextTick(() => {
      if (sectionId) {
        const el = document.getElementById(sectionId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          return
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    })
  }
}

const openSearch = () => {
  searchOpen.value = true
  searchQuery.value = ''
  nextTick(() => {
    searchInputRef.value?.focus()
  })
}

const jumpToSearchResult = (articleId: string, sectionId?: string) => {
  searchOpen.value = false
  selectArticle(articleId, sectionId)
}

type SearchHit = {
  articleId: string
  articleTitle: string
  groupTitle: string
  sectionId?: string
  sectionHeading?: string
}

const searchResults = computed<SearchHit[]>(() => {
  const q = searchQuery.value.trim().toLowerCase()
  const hits: SearchHit[] = []

  for (const entry of flatArticles.value) {
    const a = entry.article
    const articleMatches =
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.lead.toLowerCase().includes(q) ||
      entry.groupTitle.toLowerCase().includes(q)

    if (articleMatches) {
      hits.push({
        articleId: a.id,
        articleTitle: a.title,
        groupTitle: entry.groupTitle,
      })
    }

    for (const sec of a.sections) {
      const secText = [
        sec.heading,
        ...sec.paragraphs,
        ...(sec.bullets?.map((b) => `${b.label ?? ''} ${b.text}`) ?? []),
        ...(sec.chips ?? []),
        ...(sec.note ? [sec.note] : []),
        ...(sec.table ? [...sec.table.headers, ...sec.table.rows.flat()] : []),
      ]
        .join(' ')
        .toLowerCase()

      if (q && secText.includes(q)) {
        hits.push({
          articleId: a.id,
          articleTitle: a.title,
          groupTitle: entry.groupTitle,
          sectionId: sec.id,
          sectionHeading: sec.heading,
        })
      }
    }
  }

  return hits.slice(0, 14)
})

const handleKeydown = (e: KeyboardEvent) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    if (searchOpen.value) {
      searchOpen.value = false
    } else {
      openSearch()
    }
  } else if (e.key === 'Escape') {
    searchOpen.value = false
    mobileNavOpen.value = false
  }
}

const handleScroll = () => {
  const scrollTop = window.scrollY
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  readingProgress.value = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0

  const sections = activeArticle.value.sections
  let current = sections[0]?.id ?? ''
  for (const sec of sections) {
    const el = document.getElementById(sec.id)
    if (el && el.getBoundingClientRect().top <= 140) {
      current = sec.id
    }
  }
  activeSectionId.value = current
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  window.removeEventListener('scroll', handleScroll)
})
</script>
