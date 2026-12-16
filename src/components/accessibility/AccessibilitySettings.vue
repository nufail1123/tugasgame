<template>
  <div
    v-if="isPanelOpen"
    class="fixed inset-0 z-50 flex items-center justify-center bg-school-ink/50 p-4"
    @click.self="handleClose"
  >
    <div
      id="accessibility-dialog"
      ref="dialogRef"
      role="dialog"
      aria-modal="true"
      aria-labelledby="accessibility-title"
      class="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border-2 border-school-ink bg-school-surface p-5 sm:p-6"
    >
      <div class="flex items-start justify-between gap-4 border-b-2 border-school-border/20 pb-4">
        <div>
          <h2 id="accessibility-title" class="text-xl font-extrabold text-school-ink">
            Pengaturan Kenyamanan Bermain
          </h2>
          <p class="mt-1 text-sm font-semibold text-school-muted">
            Atur tampilan dan suara agar nyaman saat berpetualang bersama Bima.
          </p>
        </div>
        <button
          type="button"
          class="touch-target inline-flex items-center justify-center rounded-xl border-2 border-school-border/40 bg-school-bg p-2 text-school-ink hover:border-school-ink"
          aria-label="Tutup pengaturan"
          @click="handleClose"
        >
          <X class="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div class="mt-5 space-y-4">
        <!-- Font size -->
        <div>
          <span class="block text-base font-extrabold text-school-ink">
            Ukuran Teks
          </span>
          <div class="mt-2 grid grid-cols-3 gap-2" role="group" aria-label="Pilih ukuran teks">
            <button
              v-for="option in fontSizeOptions"
              :key="option.value"
              type="button"
              class="touch-target rounded-xl border-2 px-3 py-2.5 text-sm font-bold"
              :class="
                settings.fontSize === option.value
                  ? 'border-school-ink bg-school-primary text-school-ink'
                  : 'border-school-border/40 bg-school-bg text-school-ink hover:border-school-ink'
              "
              :aria-pressed="settings.fontSize === option.value ? 'true' : 'false'"
              @click="setFontSize(option.value)"
            >
              {{ option.label }}
            </button>
          </div>
        </div>

        <!-- Color Mode -->
        <div>
          <span class="block text-base font-extrabold text-school-ink">
            Mode Warna
          </span>
          <div class="mt-2 grid grid-cols-2 gap-2" role="group" aria-label="Pilih mode warna">
            <button
              type="button"
              class="touch-target rounded-xl border-2 px-3 py-2.5 text-sm font-bold"
              :class="
                settings.colorMode === 'pastel'
                  ? 'border-school-ink bg-school-secondary text-school-ink'
                  : 'border-school-border/40 bg-school-bg text-school-ink hover:border-school-ink'
              "
              :aria-pressed="settings.colorMode === 'pastel' ? 'true' : 'false'"
              @click="setColorMode('pastel')"
            >
              Pastel Lembut
            </button>
            <button
              type="button"
              class="touch-target rounded-xl border-2 px-3 py-2.5 text-sm font-bold"
              :class="
                settings.colorMode === 'high-contrast'
                  ? 'border-school-ink bg-school-yellow text-school-ink'
                  : 'border-school-border/40 bg-school-bg text-school-ink hover:border-school-ink'
              "
              :aria-pressed="settings.colorMode === 'high-contrast' ? 'true' : 'false'"
              @click="setColorMode('high-contrast')"
            >
              Kontras Tinggi
            </button>
          </div>
        </div>

        <!-- Sound Mute Toggle -->
        <div class="flex items-center justify-between gap-4 rounded-xl border-2 border-school-border/25 bg-school-bg p-3.5">
          <div>
            <span id="label-sound-muted" class="block text-base font-extrabold text-school-ink">
              Suara Pembacaan (TTS)
            </span>
            <span class="block text-sm font-semibold text-school-muted">
              Matikan suara jika sedang membutuhkan suasana senyap.
            </span>
          </div>
          <button
            type="button"
            role="switch"
            aria-labelledby="label-sound-muted"
            :aria-checked="!settings.soundMuted ? 'true' : 'false'"
            class="touch-target shrink-0 rounded-xl border-2 px-4 py-2 text-sm font-extrabold"
            :class="
              !settings.soundMuted
                ? 'border-school-ink bg-school-secondary text-school-ink'
                : 'border-school-border/50 bg-school-surface text-school-muted'
            "
            @click="toggleSoundMuted"
          >
            {{ !settings.soundMuted ? 'Aktif' : 'Senyap' }}
          </button>
        </div>

        <!-- Focus Mode Toggle -->
        <div class="flex items-center justify-between gap-4 rounded-xl border-2 border-school-border/25 bg-school-bg p-3.5">
          <div>
            <span id="label-focus-mode" class="block text-base font-extrabold text-school-ink">
              Mode Fokus
            </span>
            <span class="block text-sm font-semibold text-school-muted">
              Memperbesar tampilan utama dan menyembunyikan hiasan lain.
            </span>
          </div>
          <button
            type="button"
            role="switch"
            aria-labelledby="label-focus-mode"
            :aria-checked="settings.focusMode ? 'true' : 'false'"
            class="touch-target shrink-0 rounded-xl border-2 px-4 py-2 text-sm font-extrabold"
            :class="
              settings.focusMode
                ? 'border-school-ink bg-school-secondary text-school-ink'
                : 'border-school-border/50 bg-school-surface text-school-muted'
            "
            @click="toggleFocusMode"
          >
            {{ settings.focusMode ? 'Aktif' : 'Nonaktif' }}
          </button>
        </div>

        <!-- Reduced Motion Toggle -->
        <div class="flex items-center justify-between gap-4 rounded-xl border-2 border-school-border/25 bg-school-bg p-3.5">
          <div>
            <span id="label-reduced-motion" class="block text-base font-extrabold text-school-ink">
              Kurangi Animasi
            </span>
            <span class="block text-sm font-semibold text-school-muted">
              Menjaga layar tetap tenang tanpa gerakan berlebih.
            </span>
          </div>
          <button
            type="button"
            role="switch"
            aria-labelledby="label-reduced-motion"
            :aria-checked="settings.reducedMotion ? 'true' : 'false'"
            class="touch-target shrink-0 rounded-xl border-2 px-4 py-2 text-sm font-extrabold"
            :class="
              settings.reducedMotion
                ? 'border-school-ink bg-school-secondary text-school-ink'
                : 'border-school-border/50 bg-school-surface text-school-muted'
            "
            @click="toggleReducedMotion"
          >
            {{ settings.reducedMotion ? 'Aktif' : 'Nonaktif' }}
          </button>
        </div>

        <!-- Reset Progress with Confirmation -->
        <div class="border-t-2 border-school-border/20 pt-4">
          <div v-if="!confirmResetOpen" class="flex items-center justify-between gap-3">
            <span class="text-sm font-bold text-school-muted">
              Untuk guru/orang tua: ulangi progres bermain?
            </span>
            <button
              type="button"
              class="touch-target shrink-0 rounded-xl border-2 border-school-ink/50 bg-school-pink px-4 py-2 text-sm font-extrabold text-school-ink hover:border-school-ink"
              @click="confirmResetOpen = true"
            >
              Reset Progres
            </button>
          </div>

          <div
            v-else
            class="rounded-xl border-2 border-school-ink bg-school-yellow/75 p-4"
            role="alertdialog"
            aria-labelledby="reset-confirm-title"
          >
            <p id="reset-confirm-title" class="text-sm font-extrabold text-school-ink">
              Apakah kamu yakin ingin menghapus progres misi, bintang, dan stiker hari ini?
            </p>
            <div class="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                class="touch-target rounded-xl border-2 border-school-ink bg-school-surface px-4 py-2 text-sm font-bold text-school-ink"
                @click="confirmResetOpen = false"
              >
                Batal
              </button>
              <button
                type="button"
                class="touch-target rounded-xl border-2 border-school-ink bg-school-pink px-4 py-2 text-sm font-extrabold text-school-ink"
                @click="handleConfirmReset"
              >
                Ya, Ulangi dari Awal
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-6 flex justify-end">
        <button
          type="button"
          class="touch-target rounded-xl border-2 border-school-ink bg-school-primary px-6 py-2.5 text-base font-extrabold text-school-ink hover:bg-school-primary/80"
          @click="handleClose"
        >
          Selesai
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { nextTick, onUnmounted, ref, watch } from 'vue'
import { X } from 'lucide-vue-next'
import { useAccessibility } from '@/composables/useAccessibility'
import { useGameProgress } from '@/composables/useGameProgress'

const {
  settings,
  isPanelOpen,
  closePanel,
  setFontSize,
  setColorMode,
  toggleFocusMode,
  toggleReducedMotion,
  toggleSoundMuted
} = useAccessibility()

const { resetProgress } = useGameProgress()

const dialogRef = ref(null)
const confirmResetOpen = ref(false)
let previousFocused = null

const fontSizeOptions = [
  { value: 'small', label: 'Kecil' },
  { value: 'medium', label: 'Sedang' },
  { value: 'large', label: 'Besar' }
]

function handleClose() {
  confirmResetOpen.value = false
  closePanel()
}

function handleConfirmReset() {
  resetProgress()
  confirmResetOpen.value = false
  closePanel()
}

function handleKeydown(event) {
  if (!isPanelOpen.value) return
  if (event.key === 'Escape') {
    event.preventDefault()
    handleClose()
    return
  }
  if (event.key === 'Tab' && dialogRef.value) {
    const focusable = dialogRef.value.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
    if (focusable.length === 0) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }
}

watch(isPanelOpen, async (open) => {
  if (open) {
    previousFocused = document.activeElement
    document.addEventListener('keydown', handleKeydown)
    await nextTick()
    const closeBtn = dialogRef.value?.querySelector('button')
    closeBtn?.focus()
  } else {
    document.removeEventListener('keydown', handleKeydown)
    if (previousFocused && typeof previousFocused.focus === 'function') {
      previousFocused.focus()
    }
  }
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
})
</script>
