<template>
  <header
    class="sticky top-0 z-30 border-b-2 border-school-border/25 bg-school-surface/95"
    aria-label="HUD permainan Teman Sekolah"
  >
    <div
      class="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:px-6"
    >
      <!-- Left: Bima Avatar + Short Greeting -->
      <RouterLink
        to="/"
        class="touch-target flex min-w-0 items-center gap-2 rounded-xl px-1 py-0.5 text-left no-underline hover:bg-school-bg"
      >
        <BimaCharacter variant="avatar" expression="happy" :size="38" />
        <div class="min-w-0">
          <span class="block text-sm font-extrabold leading-tight text-school-ink sm:text-base">
            Teman Sekolah
          </span>
          <span class="hidden text-xs font-bold text-school-muted sm:block">
            Halo, Teman Hebat!
          </span>
        </div>
      </RouterLink>

      <!-- Right: Thin Game Controls [★ X] [Suara] [Mode Fokus] [⚙] -->
      <div class="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <StarCounter v-if="!settings.focusMode" />

        <button
          type="button"
          class="touch-target game-pressable inline-flex items-center justify-center gap-1.5 rounded-xl border-2 px-2.5 py-1.5 text-sm font-bold sm:px-3 sm:py-2"
          :class="
            settings.soundMuted
              ? 'border-school-ink/50 bg-school-pink text-school-ink'
              : 'border-school-ink/40 bg-school-bg text-school-ink hover:border-school-ink'
          "
          :aria-pressed="settings.soundMuted ? 'true' : 'false'"
          :aria-label="settings.soundMuted ? 'Aktifkan suara' : 'Matikan suara'"
          @click="toggleMute"
        >
          <VolumeX v-if="settings.soundMuted" class="h-4 w-4 shrink-0" aria-hidden="true" />
          <Volume2 v-else class="h-4 w-4 shrink-0" aria-hidden="true" />
          <span class="hidden md:inline">{{ settings.soundMuted ? 'Senyap' : 'Suara' }}</span>
        </button>

        <FocusMode />

        <button
          type="button"
          class="touch-target game-pressable inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-school-ink/40 bg-school-bg px-2.5 py-1.5 text-sm font-bold text-school-ink hover:border-school-ink hover:bg-school-primary/40 sm:px-3 sm:py-2"
          :aria-expanded="isPanelOpen ? 'true' : 'false'"
          aria-controls="accessibility-dialog"
          aria-label="Buka pengaturan aksesibilitas"
          @click="openPanel"
        >
          <Settings class="h-4 w-4 shrink-0" aria-hidden="true" />
          <span class="hidden sm:inline">Pengaturan</span>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { Settings, Volume2, VolumeX } from 'lucide-vue-next'
import { useAccessibility } from '@/composables/useAccessibility'
import { useSpeech } from '@/composables/useSpeech'
import BimaCharacter from '@/components/shared/BimaCharacter.vue'
import StarCounter from '@/components/shared/StarCounter.vue'
import FocusMode from '@/components/accessibility/FocusMode.vue'

const { settings, isPanelOpen, openPanel } = useAccessibility()
const { toggleMute } = useSpeech()
</script>
