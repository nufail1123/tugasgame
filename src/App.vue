<template>
  <div class="flex min-h-screen flex-col bg-school-bg text-school-ink">
    <a href="#main-content" class="skip-link">Lewati ke konten utama</a>

    <AppHeader />

    <div class="flex flex-1">
      <AppSidebar />

      <div class="flex min-w-0 flex-1 flex-col">
        <main
          id="main-content"
          tabindex="-1"
          class="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-8"
          :class="settings.focusMode ? 'pb-10' : 'pb-24 md:pb-10'"
        >
          <div
            v-if="storageError"
            role="status"
            class="mb-5 rounded-xl border-2 border-school-ink/50 bg-school-yellow/60 px-4 py-3 text-sm font-bold text-school-ink"
          >
            {{ storageError }}
          </div>

          <RouterView />
        </main>

        <footer
          v-if="!settings.focusMode"
          class="hidden border-t-2 border-school-border/20 bg-school-surface px-6 py-4 text-center text-sm font-semibold text-school-muted md:block"
        >
          Teman Sekolah · Belajar Perasaan &amp; Antre Bersama Bima (PPKn &amp; Bahasa Indonesia Kelas 2 SD)
        </footer>
      </div>
    </div>

    <AppNavigation />
    <AccessibilityPanel />
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import AppNavigation from '@/components/layout/AppNavigation.vue'
import AccessibilityPanel from '@/components/accessibility/AccessibilityPanel.vue'
import { useAccessibility } from '@/composables/useAccessibility'
import { useProgress } from '@/composables/useProgress'

const { settings } = useAccessibility()
const { storageError } = useProgress()
</script>
