<template>
  <section class="mx-auto max-w-4xl space-y-6" aria-labelledby="emotion-title">
    <!-- School Garden Header -->
    <div class="flex flex-wrap items-start justify-between gap-4">
      <div>
        <span class="inline-block rounded-lg border border-school-ink/30 bg-school-secondary px-3 py-1 text-xs font-extrabold text-school-ink">
          Misi 2 · Taman Perasaan
        </span>
        <h1 id="emotion-title" class="mt-2 text-2xl font-extrabold text-school-ink sm:text-3xl">
          Bagaimana Perasaanmu Hari Ini?
        </h1>
        <p class="mt-1 text-base font-semibold text-school-muted">
          Pilih teman di taman sekolah yang paling menggambarkan perasaanmu.
        </p>
      </div>
    </div>

    <!-- Garden Scenic Frame + 4 Expressive Characters -->
    <div class="rounded-2xl border-2 border-school-ink/30 bg-[#EBF3E8] p-4 sm:p-6">
      <!-- Subtle Garden Decor Strip (hidden in Focus Mode) -->
      <div
        v-if="!settings.focusMode"
        class="mb-4 flex items-center justify-between rounded-xl border border-school-border/25 bg-school-surface/85 px-4 py-2.5"
        aria-hidden="true"
      >
        <div class="flex items-center gap-2 text-sm font-bold text-school-ink">
          <Trees class="h-5 w-5 text-school-secondary-strong" />
          <span>Taman Sekolah yang Tenang</span>
        </div>
        <span class="text-xs font-bold text-school-muted">
          Semua perasaan boleh dirasakan
        </span>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <EmotionCharacter
          v-for="emotion in EMOTIONS"
          :key="emotion.id"
          :emotion="emotion"
          :selected="selectedId === emotion.id"
          @select="selectEmotion"
        />
      </div>

      <!-- Non-judgmental extra choice -->
      <div class="mt-4 flex justify-center sm:justify-start">
        <button
          type="button"
          class="game-btn-lg game-pressable rounded-xl border-2 px-5 py-3 text-base font-extrabold"
          :class="
            selectedId === 'belum-tahu'
              ? 'border-school-ink bg-school-lavender text-school-ink'
              : 'border-school-ink/40 bg-school-surface text-school-ink hover:border-school-ink'
          "
          :aria-pressed="selectedId === 'belum-tahu' ? 'true' : 'false'"
          @click="selectUnsure"
        >
          Aku belum tahu perasaanku.
        </button>
      </div>
    </div>

    <!-- Bima Listening & Communication Bubble -->
    <CharacterDialogue
      :expression="bimaExpression"
      :dialogue="bimaMessage"
      speaker-name="Bima &amp; Kalimat Bantuan"
      :external-speech="speech"
    />

    <!-- Confirm Choice -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <p class="text-base font-bold text-school-muted">
        Tidak ada jawaban salah dalam mengenali perasaan.
      </p>

      <button
        type="button"
        :disabled="!selectedId"
        class="game-btn-lg game-pressable inline-flex items-center gap-2 rounded-xl border-2 px-7 py-3 text-lg font-extrabold"
        :class="
          selectedId
            ? 'border-school-ink bg-school-secondary text-school-ink hover:bg-school-secondary/80'
            : 'border-school-border/30 bg-school-surface text-school-muted opacity-60'
        "
        @click="confirmSelection"
      >
        <Check class="h-5 w-5" aria-hidden="true" />
        <span>Pilih Perasaan Ini</span>
      </button>
    </div>

    <!-- Reward Banner -->
    <div v-if="confirmed" class="space-y-4">
      <RewardAnimation
        :stars="stars"
        title="Hebat! Kamu sudah mengenali perasaanmu hari ini!"
        subtitle="Bima senang kamu mau bercerita tentang perasaanmu."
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
import { Check, Trees } from 'lucide-vue-next'
import { EMOTIONS } from '@/data/learningContent'
import { useGameProgress } from '@/composables/useGameProgress'
import { useAccessibility } from '@/composables/useAccessibility'
import { useSpeech } from '@/composables/useSpeech'
import EmotionCharacter from './EmotionCharacter.vue'
import CharacterDialogue from '@/components/shared/CharacterDialogue.vue'
import RewardAnimation from '@/components/shared/RewardAnimation.vue'

const {
  completedActivities,
  stars,
  selectedEmotion,
  setSelectedEmotion,
  markMissionComplete
} = useGameProgress()
const { settings } = useAccessibility()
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
    return 'Tidak apa-apa jika aku belum tahu perasaanku sekarang. Aku bisa mengambil waktu tenang sebentar.'
  }
  if (activeEmotion.value) {
    return `${activeEmotion.value.dialogue} ${activeEmotion.value.supportText}`
  }
  return 'Hai! Ketuk salah satu karakter di taman untuk mengungkapkan perasaanmu hari ini.'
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
