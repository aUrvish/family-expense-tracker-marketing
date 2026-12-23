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
                        >
                          {{ para }}
                        </p>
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
                            {{ bullet.text }}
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
                              >
                                {{ cell }}
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <!-- Mintlify-style Left-Accent Callout Tip -->
                      <div
                        v-if="sec.note"
                        class="mt-5 rounded-r-[12px] border-l-[3px] border-[#2C5A4D] bg-[#F3F8F5] px-4 py-3.5 text-[14px] leading-[1.65] text-[#224237]"
                      >
                        <strong class="font-semibold text-[#1B4A3C]">Tip: </strong>{{ sec.note }}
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

useSeoMeta({
  title: 'Docs & Knowledge Base — Kapih Expense Tracker',
  description:
    'Step-by-step Kapih Knowledge Base: learn how to track Household & Personal expenses, set Category Budgets, automate Recurring transactions, and run Monthly Reports.',
})

type DocBullet = {
  label?: string
  text: string
}

type DocTable = {
  headers: string[]
  rows: string[][]
}

type DocSection = {
  id: string
  heading: string
  paragraphs: string[]
  bullets?: DocBullet[]
  chips?: string[]
  table?: DocTable
  note?: string
}

type DocArticle = {
  id: string
  title: string
  lead: string
  sections: DocSection[]
}

type DocGroup = {
  id: string
  title: string
  articles: DocArticle[]
}

const docGroups: DocGroup[] = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    articles: [
      {
        id: 'introduction',
        title: 'Introduction',
        lead: 'Welcome to the Kapih Expense Tracker Knowledge Base. Here you will find simple, step-by-step guides to track shared family spending, private personal expenses, budgets, and lent or borrowed money in one calm app.',
        sections: [
          {
            id: 'what-is-kapih',
            heading: 'What is Kapih?',
            paragraphs: [
              'Kapih is a mobile expense tracker built for families and households. It replaces scattered notes, spreadsheets, and group-chat messages with one shared place where every family member can log daily expenses and income.',
              'At the same time, every member keeps their own private Personal space inside the same app—so shared bills stay transparent while private spending stays hidden from the family.',
            ],
          },
          {
            id: 'household-vs-personal',
            heading: 'Household vs. Personal spaces',
            paragraphs: [
              'At the top of both the Home and Reports screens, a single switch lets you move between two separate views:',
            ],
            bullets: [
              { label: 'Household', text: 'Shared with everyone in your active family. Ideal for groceries, bills, food, fuel, and medical spending—and it shows who spent what.' },
              { label: 'Personal', text: 'Private to you and clearly marked "Hidden from your family". Other members can never see your personal totals, entries, or reports.' },
            ],
          },
          {
            id: 'core-features',
            heading: 'What you can do with Kapih',
            paragraphs: [
              'Everything in the app is designed to be quick to log and easy to understand:',
            ],
            bullets: [
              { label: 'Daily tracking', text: 'Log any Expense or Income with category, date, optional note, and payment mode (UPI, Cash, Credit Card, Debit Card, or Bank Transfer).' },
              { label: 'Recurring bills', text: 'Turn regular entries like rent, fees, or salary into Daily, Weekly, Monthly, or Yearly repeats with optional end dates.' },
              { label: 'Credit & Debit', text: 'Keep track of money "You will get" and "You will give" with other people so nothing is forgotten.' },
              { label: 'Budgets & Alerts', text: 'Set monthly budgets and receive Family spend alerts and Budget alerts right on your phone.' },
              { label: 'Search & Filters', text: 'Find any past transaction in Ledger by Type, Who can see, Date (Month or Date range), Category, or Added by.' },
              { label: 'Monthly Reports', text: 'See total spend compared with last month, a Week 1–Week 4 chart, and a ranked By category breakdown.' },
              { label: 'Multiple families', text: 'Create a new family with + Add family, join with "I have an invite code", and switch active families anytime.' },
            ],
          },
          {
            id: 'app-tabs',
            heading: 'How the app is organized',
            paragraphs: [
              'The bottom bar stays the same on every screen, with 5 simple tabs:',
            ],
            chips: ['Home', 'Ledger', '+', 'Reports', 'Manage'],
            bullets: [
              { label: 'Home', text: 'Monthly spend card, Credit & Debit preview, Household by member, and recent transactions.' },
              { label: 'Ledger', text: 'Complete transaction list with top-right Search and Filters.' },
              { label: '+', text: 'Center button to quickly open Add transaction from anywhere.' },
              { label: 'Reports', text: 'Weekly bar chart (Week 1 to Week 4) and By category progress bars.' },
              { label: 'Manage', text: 'Account settings, Members, Families, Recurring transactions, Credit & Debit records, Budgets, and Notifications.' },
            ],
          },
          {
            id: 'using-this-kb',
            heading: 'How to use this Knowledge Base',
            paragraphs: [
              'Browse any topic from the menu on the left, jump straight to a section using "On this page" on the right, or press Ctrl + K anytime to search across all guides.',
            ],
            note: 'New to Kapih? Click "Next page" below to follow the 3-step Quick Start Guide.',
          },
        ],
      },
      {
        id: 'quick-start',
        title: 'Quick Start Guide',
        lead: 'Follow these 3 simple steps to start tracking with your family.',
        sections: [
          {
            id: 'step-family',
            heading: '1. Create or join a family',
            paragraphs: [
              'Go to Manage → Families to open My families.',
            ],
            bullets: [
              { label: 'Start a new family', text: 'Tap + Add family and enter your family name.' },
              { label: 'Join a family', text: 'Tap I have an invite code and enter the code shared with you.' },
            ],
          },
          {
            id: 'step-first-entry',
            heading: '2. Add your first expense or income',
            paragraphs: [
              'Tap + Add inside the green card on Home, or tap the center + button from any screen.',
            ],
            bullets: [
              { label: 'Enter amount', text: 'Pick Expense or Income and type the amount.' },
              { label: 'Pick details', text: 'Choose a Category, Date, and how you paid (Paid with).' },
              { label: 'Choose who sees it', text: 'Pick Household to share with family, or Personal for only you.' },
            ],
          },
          {
            id: 'step-budgets-reports',
            heading: '3. Check budgets and reports',
            paragraphs: [
              'Tap "Tap to set budgets" on the green Home card to set monthly limits, or tap Monthly report to see your Week 1–Week 4 chart and top categories.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'home-tracking',
    title: 'Home & Tracking',
    articles: [
      {
        id: 'home-dashboard',
        title: 'Household & Personal Home',
        lead: 'See what your family spent this month—or switch to your own private view with one tap.',
        sections: [
          {
            id: 'household-home',
            heading: 'Household view',
            paragraphs: [
              'When Household is selected on Home, you see:',
            ],
            bullets: [
              { label: 'Header & Bell', text: 'Your greeting ("Welcome, ..."), your active family name, and the notification bell icon on the top right.' },
              { label: 'Monthly Spend Card', text: 'Shows "Household spend · <Month>", total spent, "Tap to set budgets", + Add, and Monthly report.' },
              { label: 'Credit & Debit', text: 'Quick preview of "You will get" and "You will give" with other people. Tap "View details >" to open the full list.' },
              { label: 'Household, by member', text: 'Shows how much each family member spent this month (tap "See all" for more).' },
              { label: 'Recent household', text: 'Latest entries with category icon, note, who added it, date, and amount.' },
            ],
          },
          {
            id: 'personal-home',
            heading: 'Personal view',
            paragraphs: [
              'Tap Personal at the top of Home to open your private dashboard.',
            ],
            bullets: [
              { label: 'Private total', text: 'Shows "My personal spend · <Month>" marked clearly as "Hidden from your family".' },
              { label: 'Quick actions', text: 'Use + Add to log a private entry or Monthly report to see only your personal spending.' },
              { label: 'Recent personal', text: 'Lists only your private transactions. Other family members cannot see them.' },
            ],
          },
        ],
      },
      {
        id: 'add-transaction',
        title: 'Add Transaction',
        lead: 'Record any expense or income in a few quick taps.',
        sections: [
          {
            id: 'type-and-amount',
            heading: 'Expense / Income & Amount',
            paragraphs: [
              'At the top of Add transaction, pick Expense or Income, then enter the Amount spent.',
            ],
          },
          {
            id: 'category-date-mode',
            heading: 'Category, Date, Paid with & Note',
            paragraphs: [
              'Fill in only what you need—everything is fast and clear:',
            ],
            bullets: [
              { label: 'Category', text: 'Tap a colored category pill (swipe right for more), like Bills, Food, Grocery, Maintenance, Education, Fuel, Insurance, Entertainment, Gifts, or Investment.' },
              { label: 'Date', text: 'Pick Today, Yesterday, or Other to choose any date.' },
              { label: 'Paid with', text: 'Choose how you paid: UPI, Cash, Credit Card, Debit Card, or Bank Transfer.' },
              { label: 'Note (optional)', text: 'Add a short reminder such as "Weekly vegetables" or "Dmart".' },
            ],
            chips: ['UPI', 'Cash', 'Credit Card', 'Debit Card', 'Bank Transfer'],
          },
          {
            id: 'who-can-see-this',
            heading: 'Who can see this',
            paragraphs: [
              'Before saving, choose who can view the transaction:',
            ],
            bullets: [
              { label: 'Household', text: 'Everyone in your active family can see this and it counts in household totals.' },
              { label: 'Personal', text: 'Only you can see this. It stays hidden from your family.' },
            ],
          },
        ],
      },
      {
        id: 'recurring-transactions',
        title: 'Recurring Transactions',
        lead: 'Turn regular bills like rent, fees, or salary into automatic repeating entries.',
        sections: [
          {
            id: 'turn-on-repeat',
            heading: 'How to set up a repeat',
            paragraphs: [
              'Inside Add transaction, scroll to Repeat and turn on Repeat transaction.',
            ],
            bullets: [
              { label: 'Frequency', text: 'Pick Daily, Weekly, Monthly, or Yearly.' },
              { label: 'Repeat every', text: 'Use the - and + buttons to choose the gap (for example, every 1 month).' },
              { label: 'Starts', text: 'Pick the first date the transaction should run.' },
              { label: 'Ends', text: 'Keep Never to repeat until you turn it off, or pick Select date to stop on a set day.' },
            ],
            note: 'A green box at the bottom shows a plain sentence summary (for example: "Repeats every month on the 9th, starting 9 Dec 2026. It won\'t stop until you turn it off.").',
          },
          {
            id: 'save-and-manage-repeat',
            heading: 'Saving & managing repeats',
            paragraphs: [
              'Tap Add recurring expense at the bottom to save. Later, go to Manage → Money → Recurring transactions to view or update your repeating entries.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'ledger-filters',
    title: 'Ledger & Filters',
    articles: [
      {
        id: 'search-and-filters',
        title: 'Search & Filters',
        lead: 'Quickly find any past transaction by keyword, type, date, category, or family member.',
        sections: [
          {
            id: 'open-filters',
            heading: 'Opening Search & Filters',
            paragraphs: [
              'Tap Ledger in the bottom bar. At the top right, tap the magnifying glass icon to search, or tap the filter icon beside it to open the Filters sheet.',
            ],
          },
          {
            id: 'filter-options',
            heading: 'Available filter options',
            paragraphs: [
              'Mix any filters you want, then tap Show transactions at the bottom. Tap Reset all anytime to clear your choices.',
            ],
            bullets: [
              { label: 'Type', text: 'Choose All, Expense, or Income.' },
              { label: 'Who can see', text: 'Choose All, Household, or Personal.' },
              { label: 'Date', text: 'Switch between Month (use < and > arrows to change month) or Date range.' },
              { label: 'Category', text: 'Tap one or more colored category pills (swipe for more), including Bills, Entertainment, Fuel, Business, Food, Gift Received, Education, Freelance, Gifts, and more.' },
              { label: 'Added by', text: 'Choose All members, You, or a specific family member.' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'credit-debit',
    title: 'Credit & Debit',
    articles: [
      {
        id: 'credit-debit-guide',
        title: 'Lent & Borrowed Money',
        lead: 'Keep track of money you gave to others or borrowed from others so nothing is forgotten.',
        sections: [
          {
            id: 'home-preview',
            heading: 'You will get & You will give',
            paragraphs: [
              'On the Home screen, the Credit & Debit card shows two simple boxes:',
            ],
            bullets: [
              { label: 'You will get', text: 'Money other people need to pay back to you.' },
              { label: 'You will give', text: 'Money you borrowed and need to pay back.' },
            ],
          },
          {
            id: 'add-credit-debit',
            heading: 'How to add a record',
            paragraphs: [
              'Tap "View details >" on the Home card—or go to Manage → Money → Credit & Debit records—to open the Credit & Debit screen.',
              'Tap + Add on the top right to record money lent or borrowed.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'reports-insights',
    title: 'Reports & Insights',
    articles: [
      {
        id: 'monthly-reports',
        title: 'Monthly Reports',
        lead: 'See which week and which category used the most money this month.',
        sections: [
          {
            id: 'weekly-chart',
            heading: 'Weekly spending chart (Week 1–4)',
            paragraphs: [
              'Tap Reports in the bottom bar (or tap Monthly report on Home). Use the top switch to view either Household or Personal reports.',
              'The summary card shows your total spend for the month, compares it with last month (for example, "No spending in November"), and shows vertical bars with percentages for Week 1, Week 2, Week 3, and Week 4. A small dot marks the highest week.',
            ],
          },
          {
            id: 'by-category',
            heading: 'By category breakdown',
            paragraphs: [
              'Below the weekly chart, By category lists each category from highest to lowest with a colored progress bar, total amount, and share percentage (for example: Medical ₹200.00 · 67%, Grocery ₹50.00 · 17%, Food ₹30.00 · 10%, Fuel ₹20.00 · 7%).',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'manage-families',
    title: 'Manage & Families',
    articles: [
      {
        id: 'my-families',
        title: 'My Families & Members',
        lead: 'Manage your family group, switch between multiple families, or invite others with a code.',
        sections: [
          {
            id: 'switch-family',
            heading: 'Switching families',
            paragraphs: [
              'Go to Manage → Family → Families to open My families. You will see how many families you are in and an Active badge on your current family. Tap any family card to switch to it.',
            ],
          },
          {
            id: 'add-or-join',
            heading: 'Adding or joining a family',
            paragraphs: [
              'At the bottom of My families, you have two buttons:',
            ],
            bullets: [
              { label: '+ Add family', text: 'Create a new separate household group.' },
              { label: 'I have an invite code', text: 'Enter a family invite code to join an existing household.' },
            ],
          },
          {
            id: 'members-count',
            heading: 'Viewing Members',
            paragraphs: [
              'Tap Manage → Family → Members to see the member count and everyone currently inside your active family.',
            ],
          },
        ],
      },
      {
        id: 'account-settings-alerts',
        title: 'Budgets, Alerts & Settings',
        lead: 'Everything inside the Manage tab to control your account, money tools, and notifications.',
        sections: [
          {
            id: 'account-section',
            heading: 'Account',
            paragraphs: [
              'At the top of Manage under ACCOUNT, you can:',
            ],
            bullets: [
              { label: 'Profile', text: 'View your name and email address.' },
              { label: 'Change password', text: 'Update your sign-in password anytime.' },
              { label: 'Language', text: 'Choose your app language (for example, English).' },
              { label: 'Currency', text: 'Set your preferred currency (for example, INR (₹)).' },
            ],
          },
          {
            id: 'money-section',
            heading: 'Money shortcuts',
            paragraphs: [
              'Under MONEY in Manage, jump straight to:',
            ],
            bullets: [
              { label: 'Recurring transactions', text: 'View and manage repeating bills or income.' },
              { label: 'Credit & Debit records', text: 'Open your lent and borrowed money list.' },
              { label: 'Budgets', text: 'Set or edit your monthly spending limits.' },
            ],
          },
          {
            id: 'notifications-and-privacy',
            heading: 'Notifications & Privacy',
            paragraphs: [
              'Turn alerts on or off under NOTIFICATIONS, and view legal documents under PRIVACY & SECURITY:',
            ],
            bullets: [
              { label: 'Family spend alerts', text: 'Notify this device when a family member logs an expense.' },
              { label: 'Budget alerts', text: 'Get warned when spending gets close to your budget.' },
              { label: 'Privacy & Security', text: 'Open Privacy Policy and Terms & Conditions anytime.' },
            ],
          },
        ],
      },
    ],
  },
]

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
