<template>
  <div
    :class="
      compact
        ? 'inline-flex flex-wrap items-center gap-2'
        : 'rounded-2xl border-2 border-school-border/40 bg-school-bg p-3.5 sm:p-4'
    "
  >
    <div v-if="speech.isSupported" class="flex flex-wrap items-center gap-2 sm:gap-3">
      <button
        type="button"
        class="game-pressable inline-flex items-center gap-2 rounded-xl border-2 border-school-ink bg-school-primary font-extrabold text-school-ink hover:bg-school-primary/80"
        :class="compact ? 'touch-target px-3.5 py-2 text-sm' : 'game-btn-lg px-5 py-3 text-base'"
        @click="handleSpeak"
      >
        <Volume2 class="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>{{ playLabel }}</span>
      </button>

      <button
        v-if="showRepeat"
        type="button"
        class="touch-target game-pressable inline-flex items-center gap-2 rounded-xl border-2 border-school-ink/40 bg-school-surface px-4 py-2.5 text-sm font-bold text-school-ink hover:border-school-ink"
        @click="handleSpeak"
      >
        <RotateCcw class="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Ulangi Suara</span>
      </button>

      <button
        v-if="!compact || speech.isSpeaking.value"
        type="button"
        :disabled="!speech.isSpeaking.value"
        class="touch-target inline-flex items-center gap-2 rounded-xl border-2 px-4 py-2.5 text-sm font-bold"
        :class="
          speech.isSpeaking.value
            ? 'border-school-ink bg-school-pink text-school-ink'
            : 'border-school-border/30 bg-school-surface text-school-muted opacity-60'
        "
        @click="speech.stop()"
      >
        <Square class="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Berhenti</span>
      </button>
    </div>

    <p v-else class="text-sm font-semibold text-school-muted">
      Fitur suara tidak tersedia di peramban ini. Kamu tetap bisa membaca teks di layar.
    </p>

    <p v-if="speech.errorMessage.value && !compact" class="mt-2 text-sm font-semibold text-school-muted" role="status">
      {{ speech.errorMessage.value }}
    </p>
  </div>
</template>

<script setup>
import { Volume2, RotateCcw, Square } from 'lucide-vue-next'
import { useSpeech } from '@/composables/useSpeech'

const props = defineProps({
  text: {
    type: String,
    required: true
  },
  playLabel: {
    type: String,
    default: 'Bacakan'
  },
  showRepeat: {
    type: Boolean,
    default: true
  },
  compact: {
    type: Boolean,
    default: false
  },
  externalSpeech: {
    type: Object,
    default: null
  }
})

const localSpeech = props.externalSpeech ? null : useSpeech()
const speech = props.externalSpeech || localSpeech

function handleSpeak() {
  speech.speak(props.text)
}
</script>
