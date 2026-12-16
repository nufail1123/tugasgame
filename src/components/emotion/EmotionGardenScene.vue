<template>
  <section class="mx-auto max-w-5xl space-y-5" aria-labelledby="emotion-title">
    <!-- Unified 2D Garden Scene -->
    <div class="relative overflow-hidden rounded-3xl border-2 border-school-ink/35 bg-[#DCEEF8]">
      <!-- Garden Sky & Grass Backdrop -->
      <div
        class="relative bg-gradient-to-b from-[#DCEEF8] via-[#E8F3E5] to-[#CFE4C7] p-4 sm:p-7"
      >
        <!-- Top Title Banner -->
        <div class="mx-auto max-w-lg rounded-2xl border-2 border-school-ink bg-school-surface px-5 py-3 text-center">
          <h1 id="emotion-title" class="text-xl font-extrabold text-school-ink sm:text-2xl">
            Bagaimana Perasaanmu Hari Ini?
          </h1>
        </div>

        <!-- 4 Expressive Characters inside the Garden -->
        <div class="mx-auto mt-6 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
          <EmotionCharacter
            v-for="emotion in EMOTIONS"
            :key="emotion.id"
            :emotion="emotion"
            :selected="selectedId === emotion.id"
            @select="selectEmotion"
          />
        </div>

        <!-- Non-judgmental options: 'Aku belum tahu' & 'Aku ingin melewati dulu' -->
        <div class="mx-auto mt-5 flex max-w-3xl flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            class="touch-target game-pressable rounded-xl border-2 px-4 py-2.5 text-sm font-extrabold sm:text-base"
            :class="
              selectedId === 'belum-tahu'
                ? 'border-school-ink bg-school-lavender text-school-ink'
                : 'border-school-ink/50 bg-school-surface text-school-ink hover:border-school-ink'
            "
            :aria-pressed="selectedId === 'belum-tahu' ? 'true' : 'false'"
            @click="selectUnsure"
          >
            Aku belum tahu
          </button>

          <RouterLink
            to="/"
            class="touch-target game-pressable inline-flex items-center rounded-xl border-2 border-school-ink/50 bg-school-surface px-4 py-2.5 text-sm font-bold text-school-ink no-underline hover:border-school-ink sm:text-base"
          >
            Aku ingin melewati dulu
          </RouterLink>
        </div>

        <!-- Communication Bubble & Confirm Action -->
        <div
          class="mx-auto mt-5 max-w-3xl rounded-2xl border-2 border-school-ink bg-school-surface p-4 sm:p-5"
          role="region"
          aria-live="polite"
          aria-label="Kalimat komunikasi perasaan"
        >
          <div class="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <div class="flex items-center gap-3">
              <BimaCharacter :expression="bimaExpression" variant="avatar" :size="60" />
              <div>
                <p class="text-base font-extrabold text-school-ink sm:text-lg">
                  "{{ bimaMessage }}"
                </p>
                <div class="mt-2">
                  <SpeechControl
                    :text="bimaMessage"
                    play-label="Dengarkan"
                    compact
                    :show-repeat="false"
                    :external-speech="speech"
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              :disabled="!selectedId"
              class="game-btn-lg game-pressable w-full shrink-0 rounded-xl border-2 px-6 py-3 text-base font-extrabold sm:w-auto"
              :class="
                selectedId
                  ? 'border-school-ink bg-school-secondary text-school-ink hover:bg-school-secondary/80'
                  : 'border-school-border/30 bg-school-bg text-school-muted opacity-60'
              "
              @click="confirmSelection"
            >
              Aku Sudah Memilih
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Reward Banner -->
    <div v-if="confirmed" class="space-y-4">
      <RewardAnimation
        :stars="stars"
        title="Hebat! Kamu sudah mengenali perasaanmu hari ini!"
        subtitle="Semua perasaan boleh kita rasakan dan sampaikan dengan tenang."
        sticker-name="Stiker Mengenal Perasaan"
      />

      <div class="flex flex-wrap justify-center gap-3">
        <RouterLink
          to="/antre"
          class="game-btn-lg game-pressable inline-flex items-center gap-2 rounded-xl border-2 border-school-ink bg-school-primary px-6 py-3 text-base font-extrabold text-school-ink no-underline hover:bg-school-primary/80"
        >
          <span>Lanjut ke Area Antre</span>
        </RouterLink>
        <RouterLink
          to="/"
          class="game-btn-lg game-pressable inline-flex items-center gap-2 rounded-xl border-2 border-school-ink/50 bg-school-surface px-6 py-3 text-base font-bold text-school-ink no-underline hover:border-school-ink"
        >
          <span>Kembali ke Peta Sekolah</span>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { EMOTIONS } from '@/data/learningContent'
import { useGameProgress } from '@/composables/useGameProgress'
import { useSpeech } from '@/composables/useSpeech'
import EmotionCharacter from './EmotionCharacter.vue'
import BimaCharacter from '@/components/shared/BimaCharacter.vue'
import SpeechControl from '@/components/shared/SpeechControl.vue'
import RewardAnimation from '@/components/shared/RewardAnimation.vue'

const {
  completedActivities,
  stars,
  selectedEmotion,
  setSelectedEmotion,
  markMissionComplete
} = useGameProgress()
const speech = useSpeech()

const selectedId = ref(selectedEmotion.value || '')
const confirmed = ref(Boolean(completedActivities.value.emotion))

const activeEmotion = computed(() => EMOTIONS.find((e) => e.id === selectedId.value) || null)

const bimaExpression = computed(() => {
  if (confirmed.value) return 'praise'
  if (selectedId.value === 'marah' || selectedId.value === 'istirahat' || selectedId.value === 'belum-tahu') {
    return 'calm'
  }
  if (selectedId.value === 'senang') return 'excited'
  return 'happy'
})

const bimaMessage = computed(() => {
  if (selectedId.value === 'belum-tahu') {
    return 'Tidak apa-apa jika aku belum tahu perasaanku sekarang.'
  }
  if (activeEmotion.value) {
    return activeEmotion.value.dialogue
  }
  return 'Ketuk satu teman di taman untuk mengungkapkan perasaanmu.'
})

function selectEmotion(emotion) {
  selectedId.value = emotion.id
  setSelectedEmotion(emotion.id)
  speech.speak(emotion.dialogue)
}

function selectUnsure() {
  selectedId.value = 'belum-tahu'
  setSelectedEmotion('belum-tahu')
  speech.speak('Tidak apa-apa jika aku belum tahu perasaanku sekarang.')
}

function confirmSelection() {
  if (!selectedId.value) return
  markMissionComplete('emotion')
  confirmed.value = true
}
</script>
