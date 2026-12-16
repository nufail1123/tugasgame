<template>
  <section class="mx-auto max-w-3xl space-y-6" aria-labelledby="queue-title">
    <div>
      <p class="text-sm font-extrabold uppercase tracking-wide text-school-muted">
        Mini Game Urutan Antre
      </p>
      <h1 id="queue-title" class="text-2xl font-extrabold text-school-ink sm:text-3xl">
        Yuk, Susun Cara Antre!
      </h1>
      <p class="mt-2 text-base font-bold text-school-ink">
        Bantu Bima mengurutkan langkah antre yang benar.
      </p>
    </div>

    <TextToSpeech
      text="Yuk, susun cara antre! Bantu Bima mengurutkan langkah antre yang benar."
      play-label="Bacakan Instruksi"
      :external-speech="speech"
    />

    <!-- Sortable Steps List -->
    <ol class="space-y-3" aria-label="Daftar langkah mengantre yang bisa diurutkan">
      <QueueStepCard
        v-for="(step, idx) in orderedSteps"
        :key="step.id"
        :step="step"
        :index="idx"
        :total="orderedSteps.length"
        :is-dragging="draggedIndex === idx"
        :is-drop-target="dropTargetIndex === idx"
        @move-up="moveUp"
        @move-down="moveDown"
        @drag-start="onDragStart"
        @drag-over="onDragOver"
        @drag-leave="onDragLeave"
        @drop-card="onDropCard"
        @drag-end="onDragEnd"
      />
    </ol>

    <!-- Action Buttons -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <RouterLink
        to="/"
        class="touch-target inline-flex items-center gap-2 rounded-xl border-2 border-school-ink/40 bg-school-surface px-5 py-3 text-base font-bold text-school-ink no-underline hover:border-school-ink"
      >
        <ChevronLeft class="h-5 w-5" aria-hidden="true" />
        <span>Kembali ke Beranda</span>
      </RouterLink>

      <div class="flex flex-wrap gap-3">
        <button
          type="button"
          class="touch-target inline-flex items-center gap-2 rounded-xl border-2 border-school-ink/50 bg-school-surface px-4 py-3 text-base font-bold text-school-ink hover:border-school-ink"
          @click="resetGameOrder"
        >
          <RotateCcw class="h-4 w-4" aria-hidden="true" />
          <span>Acak Ulang</span>
        </button>

        <button
          type="button"
          class="touch-target inline-flex items-center gap-2 rounded-xl border-2 border-school-ink bg-school-primary px-6 py-3 text-base font-extrabold text-school-ink hover:bg-school-primary/80"
          @click="checkAnswer"
        >
          <CheckCircle2 class="h-5 w-5" aria-hidden="true" />
          <span>Periksa Jawaban</span>
        </button>
      </div>
    </div>

    <!-- Gentle Feedback Message -->
    <div
      v-if="feedbackStatus !== 'idle'"
      role="status"
      aria-live="polite"
      class="rounded-2xl border-2 p-5"
      :class="
        feedbackStatus === 'correct'
          ? 'border-school-ink bg-school-secondary/60'
          : 'border-school-ink/50 bg-school-accent/55'
      "
    >
      <p class="text-lg font-extrabold text-school-ink">
        {{ feedbackMessage }}
      </p>
    </div>

    <!-- Star Reward upon Success -->
    <div v-if="feedbackStatus === 'correct'" class="space-y-4">
      <StarReward
        :stars="stars"
        title="Hebat! Kamu berhasil menyusun urutan antre dengan benar!"
        subtitle="Kamu mendapatkan bintang karena sudah belajar cara antre yang tertib."
      />
      <div class="flex flex-wrap justify-center gap-3">
        <RouterLink
          to="/penghargaan"
          class="touch-target inline-flex items-center gap-2 rounded-xl border-2 border-school-ink bg-school-yellow px-6 py-3 text-base font-extrabold text-school-ink no-underline hover:bg-school-accent"
        >
          <span>Lihat Rangkuman &amp; Penghargaan</span>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { ChevronLeft, CheckCircle2, RotateCcw } from 'lucide-vue-next'
import { QUEUE_STEPS } from '@/data/learningContent'
import { useProgress } from '@/composables/useProgress'
import { useSpeech } from '@/composables/useSpeech'
import QueueStepCard from './QueueStepCard.vue'
import TextToSpeech from '@/components/shared/TextToSpeech.vue'
import StarReward from '@/components/shared/StarReward.vue'

const { stars, markActivityComplete } = useProgress()
const speech = useSpeech()

function getShuffledSteps() {
  // Susun urutan awal yang belum benar agar siswa langsung berlatih menyusun
  return [QUEUE_STEPS[1], QUEUE_STEPS[2], QUEUE_STEPS[0]]
}

const orderedSteps = ref(getShuffledSteps())
const draggedIndex = ref(null)
const dropTargetIndex = ref(null)
const feedbackStatus = ref('idle') // 'idle' | 'correct' | 'retry'
const feedbackMessage = ref('')

function swapItems(fromIndex, toIndex) {
  if (
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= orderedSteps.value.length ||
    toIndex >= orderedSteps.value.length ||
    fromIndex === toIndex
  ) {
    return
  }
  const updated = [...orderedSteps.value]
  const [moved] = updated.splice(fromIndex, 1)
  updated.splice(toIndex, 0, moved)
  orderedSteps.value = updated
  feedbackStatus.value = 'idle'
}

function moveUp(index) {
  swapItems(index, index - 1)
}

function moveDown(index) {
  swapItems(index, index + 1)
}

function onDragStart(index, event) {
  draggedIndex.value = index
  if (event?.dataTransfer) {
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', String(index))
  }
}

function onDragOver(index) {
  if (draggedIndex.value === null || draggedIndex.value === index) return
  dropTargetIndex.value = index
}

function onDragLeave(index) {
  if (dropTargetIndex.value === index) {
    dropTargetIndex.value = null
  }
}

function onDropCard(index) {
  if (draggedIndex.value !== null && draggedIndex.value !== index) {
    swapItems(draggedIndex.value, index)
  }
  draggedIndex.value = null
  dropTargetIndex.value = null
}

function onDragEnd() {
  draggedIndex.value = null
  dropTargetIndex.value = null
}

function resetGameOrder() {
  orderedSteps.value = getShuffledSteps()
  feedbackStatus.value = 'idle'
  feedbackMessage.value = ''
}

function checkAnswer() {
  const isCorrect = orderedSteps.value.every(
    (step, idx) => step.correctOrder === idx + 1
  )

  if (isCorrect) {
    feedbackStatus.value = 'correct'
    feedbackMessage.value = 'Hore! Hebat! Kamu sudah tahu cara mengantre!'
    markActivityComplete('queue')
    speech.speak('Hore! Hebat! Kamu sudah tahu cara mengantre!')
  } else {
    feedbackStatus.value = 'retry'
    feedbackMessage.value = 'Tidak apa-apa. Yuk, coba susun lagi bersama Bima.'
    speech.speak('Tidak apa-apa. Yuk, coba susun lagi bersama Bima.')
  }
}
</script>
