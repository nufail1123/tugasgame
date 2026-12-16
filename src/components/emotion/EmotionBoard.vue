<template>
  <section class="mx-auto max-w-4xl space-y-6" aria-labelledby="emotion-title">
    <div>
      <p class="text-sm font-extrabold uppercase tracking-wide text-school-muted">
        Kartu Perasaan
      </p>
      <h1 id="emotion-title" class="text-2xl font-extrabold text-school-ink sm:text-3xl">
        Bagaimana Perasaanmu Hari Ini?
      </h1>
      <p class="mt-2 text-base font-semibold text-school-muted">
        Ketuk satu kartu yang paling sesuai dengan perasaanmu sekarang.
      </p>
    </div>

    <!-- 4 Emotion Cards -->
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <EmotionCard
        v-for="emotion in EMOTIONS"
        :key="emotion.id"
        :emotion="emotion"
        :selected="selectedId === emotion.id"
        @select="selectEmotion"
      />
    </div>

    <!-- Non-forcing "Aku Belum Tahu" button -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <button
        type="button"
        class="touch-target rounded-xl border-2 px-5 py-3 text-base font-bold"
        :class="
          selectedId === 'belum-tahu'
            ? 'border-school-ink bg-school-accent text-school-ink'
            : 'border-school-border/50 bg-school-surface text-school-ink hover:border-school-ink'
        "
        :aria-pressed="selectedId === 'belum-tahu' ? 'true' : 'false'"
        @click="selectUnsure"
      >
        Aku Belum Tahu
      </button>
    </div>

    <!-- Helper Sentence & Speech Panel -->
    <div
      class="classroom-card p-5 sm:p-6"
      role="region"
      aria-live="polite"
      aria-label="Kalimat bantuan perasaan"
    >
      <p class="text-sm font-extrabold uppercase tracking-wide text-school-muted">
        Kalimat Bantuan
      </p>

      <p
        v-if="activeSentence"
        class="mt-2 text-xl font-extrabold text-school-ink sm:text-2xl"
      >
        "{{ activeSentence }}"
      </p>
      <p v-else class="mt-2 text-base font-semibold text-school-muted">
        Pilih salah satu kartu di atas untuk melihat dan mendengar kalimat bantuannya.
      </p>

      <div v-if="activeSentence" class="mt-4">
        <TextToSpeech
          :text="activeSentence"
          play-label="Bacakan Kalimat"
          :external-speech="speech"
        />
      </div>
    </div>

    <!-- Educational Validation Box -->
    <div class="rounded-2xl border-2 border-school-secondary-strong/30 bg-school-secondary/45 p-4 sm:p-5">
      <p class="text-base font-bold text-school-ink">
        Semua perasaan boleh kita rasakan. Kita bisa belajar menyampaikan perasaan dengan kata-kata.
      </p>
    </div>

    <!-- Confirm Selection Action -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <RouterLink
        to="/"
        class="touch-target inline-flex items-center gap-2 rounded-xl border-2 border-school-ink/40 bg-school-surface px-5 py-3 text-base font-bold text-school-ink no-underline hover:border-school-ink"
      >
        <ChevronLeft class="h-5 w-5" aria-hidden="true" />
        <span>Kembali ke Beranda</span>
      </RouterLink>

      <button
        type="button"
        :disabled="!selectedId"
        class="touch-target inline-flex items-center gap-2 rounded-xl border-2 px-6 py-3 text-base font-extrabold"
        :class="
          selectedId
            ? 'border-school-ink bg-school-secondary text-school-ink hover:bg-school-secondary/80'
            : 'border-school-border/30 bg-school-surface text-school-muted opacity-60'
        "
        @click="confirmSelection"
      >
        <Check class="h-5 w-5" aria-hidden="true" />
        <span>Aku Sudah Memilih</span>
      </button>
    </div>

    <!-- Reward after confirmation -->
    <div v-if="confirmed" class="space-y-4">
      <StarReward
        :stars="stars"
        title="Bagus! Kamu sudah berani mengenali perasaanmu."
        subtitle="Semua perasaan itu wajar dan kamu sudah menyampaikannya dengan baik."
      />
      <div class="flex flex-wrap justify-center gap-3">
        <RouterLink
          to="/antre"
          class="touch-target inline-flex items-center gap-2 rounded-xl border-2 border-school-ink bg-school-primary px-6 py-3 text-base font-extrabold text-school-ink no-underline hover:bg-school-primary/80"
        >
          <span>Lanjut ke Latihan Urutan Antre</span>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { Check, ChevronLeft } from 'lucide-vue-next'
import { EMOTIONS } from '@/data/learningContent'
import { useProgress } from '@/composables/useProgress'
import { useSpeech } from '@/composables/useSpeech'
import EmotionCard from './EmotionCard.vue'
import TextToSpeech from '@/components/shared/TextToSpeech.vue'
import StarReward from '@/components/shared/StarReward.vue'

const { completedActivities, stars, markActivityComplete } = useProgress()
const speech = useSpeech()

const selectedId = ref('')
const confirmed = ref(Boolean(completedActivities.value.emotion))

const activeSentence = computed(() => {
  if (selectedId.value === 'belum-tahu') {
    return 'Tidak apa-apa jika aku belum tahu perasaanku sekarang. Aku bisa beristirahat sebentar.'
  }
  const found = EMOTIONS.find((e) => e.id === selectedId.value)
  return found ? found.sentence : ''
})

function selectEmotion(emotion) {
  selectedId.value = emotion.id
  speech.speak(emotion.sentence)
}

function selectUnsure() {
  selectedId.value = 'belum-tahu'
  speech.speak(
    'Tidak apa-apa jika aku belum tahu perasaanku sekarang. Aku bisa beristirahat sebentar.'
  )
}

function confirmSelection() {
  if (!selectedId.value) return
  markActivityComplete('emotion')
  confirmed.value = true
}
</script>
