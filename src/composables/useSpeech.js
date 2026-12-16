import { onUnmounted, ref } from 'vue'

/**
 * Composable Text-to-Speech Bahasa Indonesia berbasis Web Speech API.
 * Tidak memutar suara otomatis saat halaman dibuka; hanya aktif setelah interaksi pengguna.
 */
export function useSpeech() {
  const isSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'

  const isSpeaking = ref(false)
  const lastSpokenText = ref('')
  const errorMessage = ref('')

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
    if (!isSupported) return
    try {
      window.speechSynthesis.cancel()
    } catch {
      // Abaikan jika browser membatasi cancel
    }
    isSpeaking.value = false
  }

  function speak(text) {
    if (!text || typeof text !== 'string') return
    lastSpokenText.value = text
    errorMessage.value = ''

    if (!isSupported) {
      errorMessage.value = 'Fitur suara tidak didukung di peramban ini.'
      return
    }

    try {
      window.speechSynthesis.cancel()
      const utterance = new window.SpeechSynthesisUtterance(text)
      utterance.lang = 'id-ID'
      // Kecepatan lebih lambat agar nyaman dipahami anak
      utterance.rate = 0.85
      utterance.pitch = 1.0
      utterance.volume = 0.9

      const indonesianVoice = pickIndonesianVoice()
      if (indonesianVoice) {
        utterance.voice = indonesianVoice
      }

      utterance.onstart = () => {
        isSpeaking.value = true
      }
      utterance.onend = () => {
        isSpeaking.value = false
      }
      utterance.onerror = () => {
        isSpeaking.value = false
        errorMessage.value = 'Suara belum dapat diputar saat ini. Kamu tetap bisa membaca teks di layar.'
      }

      isSpeaking.value = true
      window.speechSynthesis.speak(utterance)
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
    lastSpokenText,
    errorMessage,
    speak,
    repeat,
    stop
  }
}
