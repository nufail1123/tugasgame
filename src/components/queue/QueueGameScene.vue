<template>
  <section class="mx-auto max-w-5xl space-y-5" aria-labelledby="queue-title">
    <!-- School Sink Area Scene Frame -->
    <div class="rounded-3xl border-2 border-school-ink/35 bg-[#E6F1F8] p-4 sm:p-7">
      <!-- Top Instruction Banner -->
      <div class="mx-auto max-w-2xl rounded-2xl border-2 border-school-ink bg-school-surface px-5 py-3 text-center">
        <h1 id="queue-title" class="text-xl font-extrabold text-school-ink sm:text-2xl">
          Bantu Bima Mengurutkan Langkah Antre yang Benar!
        </h1>
      </div>

      <!-- Bima Companion Dialogue directly in scene -->
      <div class="mx-auto mt-4 max-w-3xl">
        <CharacterDialogue
          :expression="bima.expression.value"
          :dialogue="bima.dialogue.value"
          speaker-name="Bima di Area Wastafel"
          bg-color="#FFFDF8"
          :external-speech="speech"
        />
      </div>

      <!-- 3 Illustrated Queue Step Cards -->
      <ol
        class="mx-auto mt-5 max-w-3xl space-y-3"
        aria-label="Urutan langkah mengantre yang dapat disusun"
      >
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
      <div class="mx-auto mt-5 flex max-w-3xl flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          class="game-btn-lg game-pressable inline-flex items-center gap-2 rounded-xl border-2 border-school-ink/50 bg-school-surface px-5 py-3 text-base font-bold text-school-ink hover:border-school-ink"
          @click="resetGameOrder"
        >
          <RotateCcw class="h-5 w-5" aria-hidden="true" />
          <span>Coba Lagi</span>
        </button>

        <button
          type="button"
          class="game-btn-lg game-pressable inline-flex items-center gap-2 rounded-xl border-2 border-school-ink bg-school-secondary px-7 py-3 text-lg font-extrabold text-school-ink hover:bg-school-secondary/80"
          @click="checkAnswer"
        >
          <CheckCircle2 class="h-5 w-5" aria-hidden="true" />
          <span>Periksa Jawaban</span>
        </button>
      </div>

      <!-- Neutral Hint / Positive Feedback -->
      <div
        v-if="feedbackStatus !== 'idle'"
        role="status"
        aria-live="polite"
        class="game-fade-in mx-auto mt-4 max-w-3xl rounded-2xl border-2 p-4 text-center"
        :class="
          feedbackStatus === 'correct'
            ? 'border-school-ink bg-school-yellow'
            : 'border-school-ink/50 bg-school-peach/70 bg-school-accent'
        "
      >
        <p class="text-lg font-extrabold text-school-ink">
          {{ feedbackMessage }}
        </p>
      </div>
    </div>

    <!-- Reward Animation on Success -->
    <div v-if="feedbackStatus === 'correct'" class="space-y-4">
      <RewardAnimation
        :stars="stars"
        title="Hebat! Kamu tahu urutan mengantre yang benar!"
        subtitle="Bima senang mengantre dengan tertib bersama teman."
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
import QueueStepCard from '@/components/game/QueueStepCard.vue'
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
const feedbackStatus = ref('idle')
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
  const firstCorrect = orderedSteps.value[0]?.correctOrder === 1
  const hint = firstCorrect
    ? 'Langkah pertama sudah tepat. Coba periksa langkah kedua dan ketiga!'
    : 'Yuk, coba letakkan langkah berdiri di belakang teman di bagian paling atas.'
  feedbackMessage.value = hint
  bima.setState('confused', hint)
  speech.speak(hint)
}
</script>
