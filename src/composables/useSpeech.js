import { computed, onUnmounted, ref } from 'vue'
import { useGameProgress } from './useGameProgress'

/**
 * Composable Text-to-Speech Bahasa Indonesia berbasis Web Speech API.
 * Menghormati preferensi mute global dan tidak pernah memutar suara otomatis saat halaman dibuka.
 */
export function useSpeech() {
  const { appState } = useGameProgress()

  const isSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'

  const isSpeaking = ref(false)
  const lastSpokenText = ref('')
  const errorMessage = ref('')
  const isMuted = computed(() => Boolean(appState.value.settings.soundMuted))

  let speakTimer = null
  let fallbackTimer = null

  function clearTimers() {
    if (speakTimer) {
      clearTimeout(speakTimer)
      speakTimer = null
    }
    if (fallbackTimer) {
      clearTimeout(fallbackTimer)
      fallbackTimer = null
    }
  }

  function pickIndonesianVoice() {
    if (!isSupported) return null
    const voices = window.speechSynthesis.getVoices()
    if (!voices || voices.length === 0) return null

    return (
      voices.find((v) => v.lang && v.lang.toLowerCase() === 'id-id') ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('id')) ||
      null
    )
  }

  function stop() {
    clearTimers()
    if (!isSupported) return
    try {
      window.speechSynthesis.cancel()
    } catch {
      // Abaikan jika browser membatasi cancel
    }
    isSpeaking.value = false
  }

  function toggleMute() {
    const nextMuted = !appState.value.settings.soundMuted
    appState.value.settings.soundMuted = nextMuted
    if (nextMuted) {
      stop()
    }
  }

  function speak(text) {
    if (!text || typeof text !== 'string') return
    lastSpokenText.value = text
    errorMessage.value = ''
    clearTimers()

    if (isMuted.value) {
      stop()
      errorMessage.value = 'Suara sedang dimatikan. Ketuk tombol Suara di atas untuk mengaktifkannya.'
      return
    }

    if (!isSupported) {
      errorMessage.value = 'Fitur suara tidak didukung di peramban ini.'
      return
    }

    const startUtterance = () => {
      try {
        const voices = window.speechSynthesis.getVoices()
        const utterance = new window.SpeechSynthesisUtterance(text)
        utterance.lang = 'id-ID'
        utterance.rate = 0.85
        utterance.pitch = 1.0
        utterance.volume = 0.9

        const indonesianVoice = pickIndonesianVoice()
        if (indonesianVoice) {
          utterance.voice = indonesianVoice
        }

        let started = false

        utterance.onstart = () => {
          started = true
          clearTimeout(fallbackTimer)
          isSpeaking.value = true
        }
        utterance.onend = () => {
          clearTimeout(fallbackTimer)
          isSpeaking.value = false
        }
        utterance.onerror = () => {
          clearTimeout(fallbackTimer)
          isSpeaking.value = false
          errorMessage.value =
            'Suara belum dapat diputar saat ini. Kamu tetap bisa membaca teks di layar.'
        }

        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume()
        }

        window.speechSynthesis.speak(utterance)

        fallbackTimer = setTimeout(() => {
          if (!started && !window.speechSynthesis.speaking) {
            isSpeaking.value = false
            if (voices.length === 0) {
              errorMessage.value =
                'Suara tidak tersedia karena peramban atau sistem belum memiliki engine suara.'
            }
          }
        }, 1200)
      } catch {
        isSpeaking.value = false
        errorMessage.value = 'Fitur suara tidak dapat dijalankan.'
      }
    }

    try {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel()
        speakTimer = setTimeout(startUtterance, 60)
      } else {
        startUtterance()
      }
    } catch {
      isSpeaking.value = false
      errorMessage.value = 'Fitur suara tidak dapat dijalankan.'
    }
  }

  function repeat() {
    if (lastSpokenText.value) {
      speak(lastSpokenText.value)
    }
  }

  onUnmounted(() => {
    stop()
  })

  return {
    isSupported,
    isSpeaking,
    isMuted,
    lastSpokenText,
    errorMessage,
    speak,
    repeat,
    stop,
    toggleMute
  }
}
