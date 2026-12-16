<template>
  <section class="mx-auto max-w-4xl space-y-6" aria-labelledby="queue-title">
    <div>
      <span class="inline-block rounded-lg border border-school-ink/30 bg-school-accent px-3 py-1 text-xs font-extrabold text-school-ink">
        Misi 3 · Area Antre Wastafel
      </span>
      <h1 id="queue-title" class="mt-2 text-2xl font-extrabold text-school-ink sm:text-3xl">
        Antre Bersama Bima
      </h1>
      <p class="mt-1 text-base font-bold text-school-muted">
        Susun tiga langkah mengantre dari nomor 1 sampai nomor 3.
      </p>
    </div>

    <!-- Bima Companion Dialogue -->
    <CharacterDialogue
      :expression="bima.expression.value"
      :dialogue="bima.dialogue.value"
      speaker-name="Bima"
      bg-color="#FAF3E8"
      :external-speech="speech"
    />

    <!-- Sortable Cards Area -->
    <ol class="space-y-3" aria-label="Urutan langkah mengantre yang dapat dipindahkan">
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

    <!-- Primary Controls -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <button
        type="button"
        class="game-btn-lg game-pressable inline-flex items-center gap-2 rounded-xl border-2 border-school-ink/50 bg-school-surface px-5 py-3 text-base font-bold text-school-ink hover:border-school-ink"
        @click="resetGameOrder"
      >
        <RotateCcw class="h-5 w-5" aria-hidden="true" />
        <span>Coba Susun Ulang</span>
      </button>

      <button
        type="button"
        class="game-btn-lg game-pressable inline-flex items-center gap-2 rounded-xl border-2 border-school-ink bg-school-primary px-7 py-3 text-lg font-extrabold text-school-ink hover:bg-school-primary/80"
        @click="checkAnswer"
      >
        <CheckCircle2 class="h-5 w-5" aria-hidden="true" />
        <span>Periksa Jawaban</span>
      </button>
    </div>

    <!-- Gentle Non-Punitive Feedback Banner -->
    <div
      v-if="feedbackStatus !== 'idle'"
      role="status"
      aria-live="polite"
      class="game-fade-in rounded-2xl border-2 p-5"
      :class="
        feedbackStatus === 'correct'
          ? 'border-school-ink bg-school-secondary/65'
          : 'border-school-ink/50 bg-school-accent/70'
      "
    >
      <p class="text-lg font-extrabold text-school-ink">
        {{ feedbackMessage }}
      </p>
    </div>

    <!-- Reward Animation on Success -->
    <div v-if="feedbackStatus === 'correct'" class="space-y-4">
      <RewardAnimation
        :stars="stars"
        title="Hebat! Kamu berhasil menyusun cara antre!"
        subtitle="Bima senang bisa mencuci tangan dengan tertib bersamamu."
        sticker-name="Lencana Teman yang Sabar"
      />

      <div class="flex flex-wrap justify-center gap-3">
        <RouterLink
          to="/penghargaan"
          class="game-btn-lg game-pressable inline-flex items-center gap-2 rounded-xl border-2 border-school-ink bg-school-yellow px-6 py-3 text-base font-extrabold text-school-ink no-underline hover:bg-school-accent"
        >
          <span>Buka Ruang Penghargaan</span>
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
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { CheckCircle2, RotateCcw } from 'lucide-vue-next'
import { QUEUE_STEPS } from '@/data/learningContent'
import { useGameProgress } from '@/composables/useGameProgress'
import { useCharacter } from '@/composables/useCharacter'
import { useSpeech } from '@/composables/useSpeech'
import QueueStepCard from './QueueStepCard.vue'
import CharacterDialogue from '@/components/shared/CharacterDialogue.vue'
import RewardAnimation from '@/components/shared/RewardAnimation.vue'

const { stars, markMissionComplete } = useGameProgress()
const bima = useCharacter('thinking', 'Ayo bantu aku menyusun cara antre yang benar!')
const speech = useSpeech()

function getShuffledSteps() {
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
  bima.setState('thinking', 'Susun langkah dari atas ke bawah, lalu ketuk Periksa Jawaban.')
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
  bima.setState('happy', 'Ayo bantu aku menyusun cara antre yang benar!')
}

function checkAnswer() {
  const isCorrect = orderedSteps.value.every(
    (step, idx) => step.correctOrder === idx + 1
  )

  if (isCorrect) {
    feedbackStatus.value = 'correct'
    feedbackMessage.value = 'Hore! Hebat! Kamu sudah tahu cara mengantre!'
    bima.celebrate('Hebat! Kamu berhasil menyelesaikan misi!')
    markMissionComplete('queue')
    speech.speak('Hore! Hebat! Kamu sudah tahu cara mengantre!')
    return
  }

  feedbackStatus.value = 'retry'
  const firstStepCorrect = orderedSteps.value[0]?.correctOrder === 1
  const hint = firstStepCorrect
    ? 'Kamu sudah mencoba! Langkah pertama sudah benar, sekarang cek langkah kedua dan ketiga.'
    : 'Kamu sudah mencoba! Yuk, coba letakkan langkah berdiri di belakang teman di bagian paling atas.'
  feedbackMessage.value = hint
  bima.setState('confused', hint)
  speech.speak(hint)
}
</script>
