import { computed } from 'vue'
import { useLocalStorage } from './useLocalStorage'
import { STICKERS } from '@/data/learningContent'

export const STORAGE_KEY = 'teman-sekolah-app-v1'

export const DEFAULT_APP_STATE = {
  completedActivities: {
    story: false,
    emotion: false,
    queue: false
  },
  stars: 0,
  stickers: [],
  storySlide: 0,
  selectedEmotion: '',
  settings: {
    fontSize: 'medium',
    focusMode: false,
    reducedMotion: true,
    colorMode: 'pastel',
    simpleNav: false,
    soundMuted: false
  }
}

const { state: sharedAppState, storageError: sharedStorageError } = useLocalStorage(
  STORAGE_KEY,
  DEFAULT_APP_STATE
)

/**
 * Mengelola progres misi permainan, perolehan bintang, koleksi stiker,
 * dan progres halaman cerita secara konsisten di LocalStorage.
 */
export function useGameProgress() {
  const completedActivities = computed(() => sharedAppState.value.completedActivities)
  const stars = computed(() => sharedAppState.value.stars)
  const totalMissions = 3
  const storySlide = computed(() => sharedAppState.value.storySlide || 0)
  const selectedEmotion = computed(() => sharedAppState.value.selectedEmotion || '')

  const unlockedStickers = computed(() => {
    const map = sharedAppState.value.completedActivities
    return STICKERS.filter((sticker) => Boolean(map[sticker.missionId])).map((s) => s.id)
  })

  const completedCount = computed(() => {
    const map = sharedAppState.value.completedActivities
    return ['story', 'emotion', 'queue'].filter((key) => Boolean(map[key])).length
  })

  const progressPercent = computed(() => {
    return Math.round((completedCount.value / totalMissions) * 100)
  })

  const isAllCompleted = computed(() => completedCount.value === totalMissions)

  const nextRecommendedRoute = computed(() => {
    const map = sharedAppState.value.completedActivities
    if (!map.story) return '/cerita'
    if (!map.emotion) return '/perasaan'
    if (!map.queue) return '/antre'
    return '/penghargaan'
  })

  const motivationalMessage = computed(() => {
    if (completedCount.value === 0) {
      return 'Ayo pilih satu lokasi di peta sekolah untuk memulai petualanganmu!'
    }
    if (completedCount.value < totalMissions) {
      return `Hore! Kamu sudah menyelesaikan ${completedCount.value} dari ${totalMissions} misi hari ini!`
    }
    return `Hebat sekali! Semua ${totalMissions} misi hari ini sudah selesai bersama Bima!`
  })

  function setStorySlide(index) {
    const clamped = Math.max(0, Math.min(2, Number(index) || 0))
    sharedAppState.value.storySlide = clamped
  }

  function setSelectedEmotion(emotionId) {
    sharedAppState.value.selectedEmotion = emotionId || ''
  }

  function markMissionComplete(missionKey) {
    if (!(missionKey in sharedAppState.value.completedActivities)) {
      return
    }
    sharedAppState.value.completedActivities[missionKey] = true
    const newCount = ['story', 'emotion', 'queue'].filter(
      (key) => Boolean(sharedAppState.value.completedActivities[key])
    ).length
    sharedAppState.value.stars = newCount
    sharedAppState.value.stickers = STICKERS.filter((sticker) =>
      Boolean(sharedAppState.value.completedActivities[sticker.missionId])
    ).map((s) => s.id)
  }

  function resetProgress() {
    sharedAppState.value.completedActivities = {
      story: false,
      emotion: false,
      queue: false
    }
    sharedAppState.value.stars = 0
    sharedAppState.value.stickers = []
    sharedAppState.value.storySlide = 0
    sharedAppState.value.selectedEmotion = ''
  }

  return {
    appState: sharedAppState,
    storageError: sharedStorageError,
    completedActivities,
    stars,
    unlockedStickers,
    storySlide,
    selectedEmotion,
    totalActivities: totalMissions,
    totalMissions,
    completedCount,
    progressPercent,
    isAllCompleted,
    nextRecommendedRoute,
    motivationalMessage,
    setStorySlide,
    setSelectedEmotion,
    markMissionComplete,
    markActivityComplete: markMissionComplete,
    resetProgress
  }
}
