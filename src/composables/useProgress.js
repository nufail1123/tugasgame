import { useGameProgress } from './useGameProgress'

export { STORAGE_KEY, DEFAULT_APP_STATE } from './useGameProgress'

/**
 * Alias kompatibilitas untuk komponen atau impor yang memakai nama useProgress.
 */
export function useProgress() {
  return useGameProgress()
}
