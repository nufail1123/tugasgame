<template>
  <button
    type="button"
    class="touch-target game-pressable inline-flex items-center gap-1.5 rounded-xl border-2 px-2.5 py-1.5 text-xs font-extrabold sm:px-3.5 sm:py-2 sm:text-base"
    :class="
      settings.focusMode
        ? 'border-school-ink bg-school-yellow text-school-ink hover:bg-school-accent'
        : 'border-school-ink/40 bg-school-bg text-school-ink hover:border-school-ink hover:bg-school-secondary/50'
    "
    :aria-pressed="settings.focusMode ? 'true' : 'false'"
    :aria-label="settings.focusMode ? 'Keluar Mode Fokus' : 'Aktifkan Mode Fokus'"
    @click="toggleFocusMode"
  >
    <Minimize2 v-if="settings.focusMode" class="h-4 w-4 shrink-0" aria-hidden="true" />
    <Eye v-else class="h-4 w-4 shrink-0" aria-hidden="true" />
    <span class="hidden sm:inline">{{ settings.focusMode ? 'Keluar Mode Fokus' : 'Mode Fokus' }}</span>
  </button>
</template>

<script setup>
import { Eye, Minimize2 } from 'lucide-vue-next'
import { useAccessibility } from '@/composables/useAccessibility'

const { settings, toggleFocusMode } = useAccessibility()
</script>
