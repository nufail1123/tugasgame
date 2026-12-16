<template>
  <div
    class="classroom-card flex flex-col items-center gap-4 p-4 sm:flex-row sm:items-center sm:p-5"
    :style="{ backgroundColor: bgColor }"
  >
    <BimaCharacter :expression="expression" variant="full" :size="96" />

    <div class="relative flex-1 rounded-2xl border-2 border-school-ink/30 bg-school-surface p-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs font-extrabold uppercase tracking-wide text-school-muted">
          {{ speakerName }}
        </span>
        <SpeechControl
          :text="dialogue"
          play-label="Dengarkan"
          compact
          :show-repeat="false"
          :external-speech="externalSpeech"
        />
      </div>

      <p class="mt-2 text-lg font-extrabold leading-snug text-school-ink sm:text-xl">
        "{{ dialogue }}"
      </p>
    </div>
  </div>
</template>

<script setup>
import BimaCharacter from './BimaCharacter.vue'
import SpeechControl from './SpeechControl.vue'

defineProps({
  expression: {
    type: String,
    default: 'happy'
  },
  dialogue: {
    type: String,
    required: true
  },
  speakerName: {
    type: String,
    default: 'Bima'
  },
  bgColor: {
    type: String,
    default: 'var(--color-surface)'
  },
  externalSpeech: {
    type: Object,
    default: null
  }
})
</script>
