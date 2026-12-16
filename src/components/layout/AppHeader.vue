<template>
  <header
    class="sticky top-0 z-30 border-b-2 border-school-border/30 bg-school-surface"
    aria-label="Kepala halaman aplikasi"
  >
    <div
      class="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6"
    >
      <RouterLink
        to="/"
        class="touch-target flex items-center gap-3 rounded-xl px-1 py-1 text-left no-underline transition-colors hover:bg-school-bg"
      >
        <img
          src="/images/logo-sekolah.svg"
          alt="Logo Sekolah Teman Sekolah"
          width="48"
          height="48"
          class="h-11 w-11 shrink-0 rounded-xl border-2 border-school-ink/20 sm:h-12 sm:w-12"
        />
        <div class="min-w-0">
          <span class="block text-lg font-extrabold leading-tight text-school-ink sm:text-xl">
            Teman Sekolah
          </span>
          <span class="block text-sm font-semibold text-school-muted">
            Halo, Teman Hebat!
          </span>
        </div>
      </RouterLink>

      <div class="flex items-center gap-2 sm:gap-3">
        <button
          v-if="settings.focusMode"
          type="button"
          class="touch-target inline-flex items-center gap-2 rounded-xl border-2 border-school-ink bg-school-yellow px-3 py-2 text-sm font-extrabold text-school-ink hover:bg-school-accent"
          @click="toggleFocusMode"
        >
          <Minimize2 class="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Keluar Mode Fokus</span>
        </button>

        <button
          type="button"
          class="touch-target inline-flex items-center gap-2 rounded-xl border-2 border-school-ink/40 bg-school-bg px-3.5 py-2 text-sm font-bold text-school-ink hover:border-school-ink hover:bg-school-primary/30 sm:px-4 sm:text-base"
          :aria-expanded="isPanelOpen ? 'true' : 'false'"
          aria-controls="accessibility-dialog"
          aria-label="Buka pengaturan aksesibilitas"
          @click="openPanel"
        >
          <SlidersHorizontal class="h-5 w-5 shrink-0" aria-hidden="true" />
          <span class="hidden sm:inline">Pengaturan</span>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { SlidersHorizontal, Minimize2 } from 'lucide-vue-next'
import { useAccessibility } from '@/composables/useAccessibility'

const { settings, isPanelOpen, openPanel, toggleFocusMode } = useAccessibility()
</script>
