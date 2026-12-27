<template>
  <header class="bg-[#F4F4F1] font-['Inter',system-ui,sans-serif] leading-[normal]">
    <div class="mx-auto box-border flex max-w-[1280px] items-center justify-between gap-4 px-5 py-3 sm:gap-6 sm:px-8 sm:py-3.5 min-[1001px]:px-10 min-[1001px]:py-4">
      <!-- Brand -->
      <NuxtLink
        to="/"
        class="flex items-center gap-2.5 text-[#121815] no-underline"
      >
        <img src="/logo.svg" alt="Kapih Expense Tracker logo" class="h-10 w-10 shrink-0 object-contain">
        <span class="flex flex-col leading-[1.05]">
          <span class="text-[22px] font-extrabold tracking-[-0.03em] text-[#121815] sm:text-[24px]">Kapih</span>
          <span class="text-[13px] font-semibold tracking-[-0.01em] text-[#56635D] sm:text-[14px]">Expense Tracker</span>
        </span>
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
          class="inline-flex h-11 items-center gap-2.5 rounded-full bg-[#2C5A4D] pr-5 pl-4 text-white no-underline transition-colors hover:bg-[#23493E] sm:h-12 sm:pr-[22px] sm:pl-[18px]"
        >
          <svg
            class="h-4 w-4 shrink-0 sm:h-5 sm:w-5"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.335V3.149c0-.517.224-.998.61-1.335zm11.24 11.243l2.63 2.63-9.95 5.667 7.32-8.297zm3.666-2.088l2.587 1.473c.796.453.796 1.663 0 2.116l-2.587 1.473-2.912-2.531 2.912-2.531zM7.53 2.646l9.95 5.667-2.63 2.63-7.32-8.297z" />
          </svg>
          <span class="flex flex-col text-left leading-[1.1]">
            <span class="text-[9px] font-medium sm:text-[10px]">Get it on</span>
            <span class="whitespace-nowrap text-[13px] font-semibold tracking-[-0.01em] sm:text-[15px]">Google Play</span>
          </span>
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
