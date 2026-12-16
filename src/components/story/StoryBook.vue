<template>
  <section class="mx-auto max-w-3xl space-y-5" aria-labelledby="story-title">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <p class="text-sm font-extrabold uppercase tracking-wide text-school-muted">
          Buku Cerita Sosial
        </p>
        <h1 id="story-title" class="text-2xl font-extrabold text-school-ink sm:text-3xl">
          Bima Belajar Mengantre
        </h1>
      </div>

      <div
        class="rounded-xl border-2 border-school-ink/30 bg-school-surface px-4 py-2 text-base font-extrabold text-school-ink"
        aria-live="polite"
      >
        {{ currentIndex + 1 }} dari {{ totalSlides }}
      </div>
    </div>

    <!-- Step indicator -->
    <div class="grid grid-cols-3 gap-2" aria-hidden="true">
      <div
        v-for="(slide, idx) in STORY_SLIDES"
        :key="slide.id"
        class="h-3 rounded-full border border-school-ink/25"
        :class="idx <= currentIndex ? 'bg-school-primary' : 'bg-school-surface'"
      ></div>
    </div>

    <!-- Current Story Slide -->
    <StorySlide :slide="currentSlide" />

    <!-- Text-to-Speech Control -->
    <TextToSpeech
      :text="`${currentSlide.title}. ${currentSlide.text}`"
      play-label="Bacakan Cerita"
      :external-speech="speech"
    />

    <!-- Slide Navigation Controls -->
    <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
      <button
        type="button"
        :disabled="currentIndex === 0"
        class="touch-target inline-flex items-center gap-2 rounded-xl border-2 px-5 py-3 text-base font-extrabold"
        :class="
          currentIndex === 0
            ? 'border-school-border/30 bg-school-surface text-school-muted opacity-60'
            : 'border-school-ink bg-school-surface text-school-ink hover:bg-school-bg'
        "
        @click="prevSlide"
      >
        <ChevronLeft class="h-5 w-5" aria-hidden="true" />
        <span>Kembali</span>
      </button>

      <button
        v-if="!isLastSlide"
        type="button"
        class="touch-target inline-flex items-center gap-2 rounded-xl border-2 border-school-ink bg-school-primary px-6 py-3 text-base font-extrabold text-school-ink hover:bg-school-primary/80"
        @click="nextSlide"
      >
        <span>Lanjut</span>
        <ChevronRight class="h-5 w-5" aria-hidden="true" />
      </button>

      <button
        v-else
        type="button"
        class="touch-target inline-flex items-center gap-2 rounded-xl border-2 border-school-ink bg-school-secondary px-6 py-3 text-base font-extrabold text-school-ink hover:bg-school-secondary/80"
        @click="finishReading"
      >
        <Check class="h-5 w-5" aria-hidden="true" />
        <span>Selesai Membaca</span>
      </button>
    </div>

    <!-- Completion Reward Card -->
    <div v-if="storyFinished" class="space-y-4 pt-2">
      <StarReward
        :stars="stars"
        title="Hore! Cerita Bima sudah selesai dibaca!"
        subtitle="Kamu mendapatkan 1 bintang karena sudah membaca dengan tenang."
      />

      <div class="flex flex-wrap justify-center gap-3">
        <RouterLink
          to="/perasaan"
          class="touch-target inline-flex items-center gap-2 rounded-xl border-2 border-school-ink bg-school-primary px-5 py-3 text-base font-extrabold text-school-ink no-underline hover:bg-school-primary/80"
        >
          <span>Lanjut ke Tebak Perasaan</span>
        </RouterLink>
        <RouterLink
          to="/"
          class="touch-target inline-flex items-center gap-2 rounded-xl border-2 border-school-ink/50 bg-school-surface px-5 py-3 text-base font-bold text-school-ink no-underline hover:border-school-ink"
        >
          <span>Kembali ke Beranda</span>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { ChevronLeft, ChevronRight, Check } from 'lucide-vue-next'
import { STORY_SLIDES } from '@/data/learningContent'
import { useProgress } from '@/composables/useProgress'
import { useSpeech } from '@/composables/useSpeech'
import StorySlide from './StorySlide.vue'
import TextToSpeech from '@/components/shared/TextToSpeech.vue'
import StarReward from '@/components/shared/StarReward.vue'

const { completedActivities, stars, markActivityComplete } = useProgress()
const speech = useSpeech()

const currentIndex = ref(0)
const storyFinished = ref(Boolean(completedActivities.value.story))

const totalSlides = STORY_SLIDES.length
const currentSlide = computed(() => STORY_SLIDES[currentIndex.value])
const isLastSlide = computed(() => currentIndex.value === totalSlides - 1)

function prevSlide() {
  if (currentIndex.value > 0) {
    speech.stop()
    currentIndex.value -= 1
  }
}

function nextSlide() {
  if (currentIndex.value < totalSlides - 1) {
    speech.stop()
    currentIndex.value += 1
  }
}

function finishReading() {
  speech.stop()
  markActivityComplete('story')
  storyFinished.value = true
}
</script>
