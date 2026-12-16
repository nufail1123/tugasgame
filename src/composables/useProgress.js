import { computed } from 'vue'
import { useLocalStorage } from './useLocalStorage'

export const STORAGE_KEY = 'teman-sekolah-app-v1'

export const DEFAULT_APP_STATE = {
  completedActivities: {
    story: false,
    emotion: false,
    queue: false
  },
  stars: 0,
  settings: {
    fontSize: 'medium',
    focusMode: false,
    reducedMotion: true,
    colorMode: 'pastel',
    simpleNav: false
  }
}

const { state: sharedAppState, storageError: sharedStorageError } = useLocalStorage(
  STORAGE_KEY,
  DEFAULT_APP_STATE
)

/**
 * Mengelola progres belajar siswa dan perolehan bintang secara konsisten.
 */
export function useProgress() {
  const completedActivities = computed(() => sharedAppState.value.completedActivities)
  const stars = computed(() => sharedAppState.value.stars)
  const totalActivities = 3

  const completedCount = computed(() => {
    const map = sharedAppState.value.completedActivities
    return ['story', 'emotion', 'queue'].filter((key) => Boolean(map[key])).length
  })

  const progressPercent = computed(() => {
    return Math.round((completedCount.value / totalActivities) * 100)
  })

  const isAllCompleted = computed(() => completedCount.value === totalActivities)

  const nextRecommendedRoute = computed(() => {
    const map = sharedAppState.value.completedActivities
    if (!map.story) return '/cerita'
    if (!map.emotion) return '/perasaan'
    if (!map.queue) return '/antre'
    return '/penghargaan'
  })

  const motivationalMessage = computed(() => {
    if (completedCount.value === 0) {
      return 'Yuk mulai kegiatan pertamamu bersama Bima!'
    }
    if (completedCount.value < totalActivities) {
      return `Hore! Kamu sudah menyelesaikan ${completedCount.value} dari ${totalActivities} kegiatan!`
    }
    return `Hebat sekali! Kamu sudah menyelesaikan semua ${totalActivities} kegiatan hari ini!`
  })

  function markActivityComplete(activityKey) {
    if (!(activityKey in sharedAppState.value.completedActivities)) {
      return
    }
    sharedAppState.value.completedActivities[activityKey] = true
    const newCount = ['story', 'emotion', 'queue'].filter(
      (key) => Boolean(sharedAppState.value.completedActivities[key])
    ).length
    sharedAppState.value.stars = newCount
  }

  function resetProgress() {
    sharedAppState.value.completedActivities = {
      story: false,
      emotion: false,
      queue: false
    }
    sharedAppState.value.stars = 0
  }

  return {
    appState: sharedAppState,
    storageError: sharedStorageError,
    completedActivities,
    stars,
    totalActivities,
    completedCount,
    progressPercent,
    isAllCompleted,
    nextRecommendedRoute,
    motivationalMessage,
    markActivityComplete,
    resetProgress
  }
}
