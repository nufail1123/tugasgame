import { ref, watch } from 'vue'

/**
 * Composable untuk membaca dan menyimpan data JSON secara aman ke LocalStorage.
 * Memberikan fallback otomatis apabila LocalStorage tidak tersedia atau datanya rusak.
 */
export function useLocalStorage(key, defaultValue) {
  const storageError = ref('')

  function cloneDefault() {
    return JSON.parse(JSON.stringify(defaultValue))
  }

  function mergeWithDefault(parsed) {
    const base = cloneDefault()
    if (!parsed || typeof parsed !== 'object') {
      return base
    }
    return {
      ...base,
      ...parsed,
      completedActivities: {
        ...base.completedActivities,
        ...(parsed.completedActivities || {})
      },
      settings: {
        ...base.settings,
        ...(parsed.settings || {})
      }
    }
  }

  function readStorage() {
    try {
      const raw = window.localStorage.getItem(key)
      if (!raw) {
        return cloneDefault()
      }
      const parsed = JSON.parse(raw)
      return mergeWithDefault(parsed)
    } catch {
      storageError.value = 'Penyimpanan lokal tidak dapat dibaca. Pengaturan awal digunakan.'
      return cloneDefault()
    }
  }

  const state = ref(readStorage())

  function saveStorage(value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
      storageError.value = ''
    } catch {
      storageError.value = 'Progres tidak dapat disimpan ke peramban saat ini.'
    }
  }

  watch(
    state,
    (newValue) => {
      saveStorage(newValue)
    },
    { deep: true }
  )

  return {
    state,
    storageError
  }
}
