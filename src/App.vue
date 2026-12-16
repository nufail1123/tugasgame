<template>
  <div class="flex min-h-screen flex-col bg-school-bg text-school-ink">
    <a href="#main-content" class="skip-link">Lewati ke konten utama</a>

    <GameHUD />

    <main
      id="main-content"
      tabindex="-1"
      class="mx-auto w-full max-w-7xl flex-1 px-3 py-3 sm:px-5 sm:py-5"
    >
      <div v-if="!isHomePage" class="mb-4 flex items-center justify-between gap-3">
        <RouterLink
          to="/"
          class="touch-target game-pressable inline-flex items-center gap-2 rounded-xl border-2 border-school-ink bg-school-surface px-4 py-2 text-base font-extrabold text-school-ink no-underline hover:bg-school-yellow/60"
        >
          <MapPin class="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>Kembali ke Peta Sekolah</span>
        </RouterLink>
      </div>

      <div
        v-if="storageError"
        role="status"
        class="mb-4 rounded-xl border-2 border-school-ink/50 bg-school-yellow/70 px-4 py-3 text-sm font-bold text-school-ink"
      >
        {{ storageError }}
      </div>

      <RouterView />
    </main>

    <AccessibilitySettings />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import { MapPin } from 'lucide-vue-next'
import GameHUD from '@/components/game/GameHUD.vue'
import AccessibilitySettings from '@/components/accessibility/AccessibilitySettings.vue'
import { useGameProgress } from '@/composables/useGameProgress'

const route = useRoute()
const { storageError } = useGameProgress()

const isHomePage = computed(() => route.path === '/')
</script>
