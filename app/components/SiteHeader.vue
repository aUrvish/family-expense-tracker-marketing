<template>
  <header class="sticky top-0 z-30 border-b border-black/5 bg-white/95 backdrop-blur-sm">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <!-- Brand -->
      <NuxtLink to="/" class="flex items-center gap-2.5 text-ink">
        <img src="/logo.svg" alt="Kapih Expence tracker logo" class="h-9 w-9 shrink-0 object-contain">
        <span class="text-base font-bold tracking-tight">Kapih Expence tracker</span>
      </NuxtLink>

      <!-- Desktop Navigation -->
      <nav class="hidden items-center gap-7 text-sm font-medium text-ink-muted md:flex" aria-label="Primary">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.label"
          :to="link.href"
          class="transition-colors hover:text-ink"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <!-- CTA + Mobile Menu Toggle -->
      <div class="flex items-center gap-3">
        <!-- TODO: Re-enable the Google Play download button when the app is ready. -->
        <!--
          <NuxtLink
            to="/#pricing"
            class="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-forest-hover sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <svg class="h-3.5 w-3.5 sm:h-4 sm:w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.335V3.149c0-.517.224-.998.61-1.335zm11.24 11.243l2.63 2.63-9.95 5.667 7.32-8.297zm3.666-2.088l2.587 1.473c.796.453.796 1.663 0 2.116l-2.587 1.473-2.912-2.531 2.912-2.531zM7.53 2.646l9.95 5.667-2.63 2.63-7.32-8.297z" />
            </svg>
            <span>Get it on Google Play</span>
          </NuxtLink>
        -->

        <button
          type="button"
          class="inline-flex items-center justify-center rounded-lg p-2 text-ink-muted hover:bg-cream hover:text-ink md:hidden"
          :aria-expanded="mobileMenuOpen"
          aria-label="Toggle navigation menu"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <svg v-if="!mobileMenuOpen" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Navigation -->
    <nav
      v-if="mobileMenuOpen"
      class="border-t border-black/5 bg-white px-4 py-3 md:hidden"
      aria-label="Mobile"
    >
      <div class="flex flex-col gap-2 text-sm font-medium text-ink-muted">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.label"
          :to="link.href"
          class="rounded-lg px-3 py-2 hover:bg-cream hover:text-ink"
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
  { label: 'Pricing', href: '/#pricing' }
  // TODO: Re-enable Docs and Blog navigation links when those pages are ready.
  // { label: 'Docs', href: '/docs' },
  // { label: 'Blog', href: '/blog' }
]
</script>
