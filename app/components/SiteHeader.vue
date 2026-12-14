<template>
  <header class="bg-[#F4F4F1] font-['Inter',system-ui,sans-serif] leading-[normal]">
    <div class="mx-auto box-border flex max-w-[1280px] items-center justify-between gap-4 px-5 py-5 sm:gap-6 sm:px-8 sm:py-6 min-[1001px]:px-10 min-[1001px]:py-7">
      <!-- Brand -->
      <NuxtLink
        to="/"
        class="flex items-center gap-[10px] text-[24px] font-extrabold tracking-[-0.04em] text-[#121815] no-underline sm:text-[26px]"
      >
        <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
          <rect x="3" y="9" width="34" height="26" rx="8" fill="#2C5A4D" />
          <rect x="9" y="4" width="16" height="9" rx="4" fill="#C9553F" />
          <circle cx="29" cy="22" r="3.2" fill="#fff" />
        </svg>
        <span>Kapih</span>
      </NuxtLink>

      <!-- Desktop Navigation -->
      <nav
        class="hidden gap-10 text-[16px] font-medium min-[1001px]:flex"
        aria-label="Primary"
      >
        <NuxtLink
          v-for="link in navLinks"
          :key="link.label"
          :to="link.href"
          class="text-[#2B2F2D] no-underline transition-colors hover:text-[#2C5A4D]"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <!-- CTA + Mobile Menu Toggle -->
      <div class="flex items-center gap-2.5 sm:gap-3">
        <NuxtLink
          to="/#pricing"
          class="inline-flex h-10 items-center rounded-full bg-[#2C5A4D] px-4 text-[14px] font-semibold text-white no-underline transition-colors hover:bg-[#23493E] sm:h-12 sm:px-6 sm:text-[16px]"
        >
          Get the app
        </NuxtLink>

        <button
          type="button"
          class="inline-flex items-center justify-center rounded-lg p-2 text-[#2B2F2D] transition-colors hover:bg-black/5 hover:text-[#121815] min-[1001px]:hidden"
          :aria-expanded="mobileMenuOpen"
          aria-label="Toggle navigation menu"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <svg v-if="!mobileMenuOpen" class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Navigation -->
    <nav
      v-if="mobileMenuOpen"
      class="border-t border-black/5 bg-[#F4F4F1] px-5 py-3 sm:px-8 min-[1001px]:hidden"
      aria-label="Mobile"
    >
      <div class="flex flex-col gap-1 text-[16px] font-medium">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.label"
          :to="link.href"
          class="rounded-lg px-3 py-2 text-[#2B2F2D] no-underline transition-colors hover:bg-black/5 hover:text-[#2C5A4D]"
          @click="mobileMenuOpen = false"
        >
          {{ link.label }}
        </NuxtLink>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const mobileMenuOpen = ref(false)

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Features', href: '/features' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Docs', href: '/docs' },
  { label: 'Blog', href: '/blog' }
]
</script>
