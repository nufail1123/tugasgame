import { computed, ref, watch } from 'vue'
import { useGameProgress } from './useGameProgress'

const isPanelOpen = ref(false)
let watcherInitialized = false

/**
 * Mengelola preferensi aksesibilitas khusus siswa ASD & ADHD:
 * ukuran teks, Mode Fokus, mode warna kontras tinggi, pengurangan animasi, navigasi sederhana, dan suara.
 */
export function useAccessibility() {
  const { appState } = useGameProgress()
  const settings = computed(() => appState.value.settings)

  function applyDocumentClasses() {
    if (typeof document === 'undefined') return
    const root = document.documentElement
    const current = appState.value.settings

    root.classList.remove('text-scale-small', 'text-scale-medium', 'text-scale-large')
    const size = ['small', 'medium', 'large'].includes(current.fontSize)
      ? current.fontSize
      : 'medium'
    root.classList.add(`text-scale-${size}`)

    root.classList.toggle('theme-high-contrast', current.colorMode === 'high-contrast')
    root.classList.toggle('reduced-motion', Boolean(current.reducedMotion))
    root.classList.toggle('focus-mode-active', Boolean(current.focusMode))
  }

  if (!watcherInitialized) {
    watcherInitialized = true
    applyDocumentClasses()
    watch(
      () => appState.value.settings,
      () => {
        applyDocumentClasses()
      },
      { deep: true, immediate: true }
    )
  }

  function openPanel() {
    isPanelOpen.value = true
  }

  function closePanel() {
    isPanelOpen.value = false
  }

  function togglePanel() {
    isPanelOpen.value = !isPanelOpen.value
  }

  function setFontSize(size) {
    if (['small', 'medium', 'large'].includes(size)) {
      appState.value.settings.fontSize = size
    }
  }

  function setColorMode(mode) {
    if (['pastel', 'high-contrast'].includes(mode)) {
      appState.value.settings.colorMode = mode
    }
  }

  function toggleFocusMode() {
    appState.value.settings.focusMode = !appState.value.settings.focusMode
  }

  function toggleReducedMotion() {
    appState.value.settings.reducedMotion = !appState.value.settings.reducedMotion
  }

  function toggleSimpleNav() {
    appState.value.settings.simpleNav = !appState.value.settings.simpleNav
  }

  function toggleSoundMuted() {
    appState.value.settings.soundMuted = !appState.value.settings.soundMuted
  }

  return {
    settings,
    isPanelOpen,
    openPanel,
    closePanel,
    togglePanel,
    setFontSize,
    setColorMode,
    toggleFocusMode,
    toggleReducedMotion,
    toggleSimpleNav,
    toggleSoundMuted,
    applyDocumentClasses
  }
}
