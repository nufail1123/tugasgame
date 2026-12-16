<template>
  <section class="mx-auto max-w-4xl space-y-4" aria-labelledby="story-title">
    <!-- Open Storybook Frame -->
    <div class="rounded-3xl border-4 border-[#CBB696] bg-[#EFE3CE] p-2.5 sm:p-4">
      <div class="rounded-2xl border-2 border-school-ink/35 bg-[#FFFDF8] p-4 sm:p-7">
        <!-- Storybook Top Bar: Page Counter & Speaker -->
        <div class="flex flex-wrap items-center justify-between gap-3 border-b-2 border-school-border/20 pb-3">
          <h1 id="story-title" class="text-xl font-extrabold text-school-ink sm:text-2xl">
            Bima Belajar Mengantre
          </h1>

          <div class="flex items-center gap-2">
            <span
              class="rounded-xl border-2 border-school-ink/30 bg-school-yellow px-3.5 py-1.5 text-sm font-extrabold text-school-ink"
              aria-live="polite"
            >
              {{ currentIndex + 1 }} / {{ totalSlides }}
            </span>

            <SpeechControl
              :text="`${currentSlide.title}. ${currentSlide.text}`"
              play-label="Bacakan"
              compact
              :show-repeat="false"
              :external-speech="speech"
            />
          </div>
        </div>

        <!-- Single Main Story Illustration -->
        <div class="mx-auto mt-4 max-w-md">
          <img
            :src="currentSlide.image"
            :alt="currentSlide.alt"
            width="480"
            height="300"
            class="h-auto max-h-[260px] w-full rounded-2xl border-2 border-school-ink/25 bg-school-bg object-contain"
          />
        </div>

        <!-- Paper Text Panel (1-2 short sentences) -->
        <div class="mx-auto mt-4 max-w-xl text-center">
          <h2 class="text-base font-extrabold text-school-muted sm:text-lg">
            {{ currentSlide.title }}
          </h2>
          <p class="mt-1.5 text-lg font-extrabold leading-relaxed text-school-ink sm:text-xl">
            {{ currentSlide.text }}
          </p>
        </div>

        <!-- Book Bottom Navigation Controls -->
        <div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t-2 border-school-border/20 pt-4">
          <button
            type="button"
            :disabled="currentIndex === 0"
            class="game-btn-lg game-pressable inline-flex items-center gap-2 rounded-xl border-2 px-6 py-3 text-base font-extrabold"
            :class="
              currentIndex === 0
                ? 'border-school-border/30 bg-school-bg text-school-muted opacity-55'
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
            class="game-btn-lg game-pressable inline-flex items-center gap-2 rounded-xl border-2 border-school-ink bg-school-secondary px-7 py-3 text-lg font-extrabold text-school-ink hover:bg-school-secondary/80"
            @click="nextSlide"
          >
            <span>Lanjut</span>
            <ChevronRight class="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            v-else
            type="button"
            class="game-btn-lg game-pressable inline-flex items-center gap-2 rounded-xl border-2 border-school-ink bg-school-secondary px-7 py-3 text-lg font-extrabold text-school-ink hover:bg-school-secondary/80"
            @click="finishReading"
          >
            <Check class="h-5 w-5" aria-hidden="true" />
            <span>Selesai Membaca</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Gentle Reward Banner upon finishing slide 3 -->
    <div v-if="storyFinished" class="space-y-4">
      <RewardAnimation
        :stars="stars"
        title="Hebat! Kamu menyelesaikan cerita Bima!"
        subtitle="Kamu mendapatkan bintang dan stiker baru di ruang penghargaan."
        sticker-name="Bintang Pembaca Hebat"
      />

      <div class="flex flex-wrap justify-center gap-3">
        <RouterLink
          to="/perasaan"
          class="game-btn-lg game-pressable inline-flex items-center gap-2 rounded-xl border-2 border-school-ink bg-school-primary px-6 py-3 text-base font-extrabold text-school-ink no-underline hover:bg-school-primary/80"
        >
          <span>Lanjut ke Taman Perasaan</span>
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
import { ChevronLeft, ChevronRight, Check } from 'lucide-vue-next'
import { STORY_SLIDES } from '@/data/learningContent'
import { useGameProgress } from '@/composables/useGameProgress'
import { useSpeech } from '@/composables/useSpeech'
import SpeechControl from '@/components/shared/SpeechControl.vue'
import RewardAnimation from '@/components/shared/RewardAnimation.vue'

const {
  completedActivities,
  stars,
  storySlide,
  setStorySlide,
  markMissionComplete
} = useGameProgress()
const speech = useSpeech()

const currentIndex = ref(storySlide.value)
const storyFinished = ref(Boolean(completedActivities.value.story))

const totalSlides = STORY_SLIDES.length
const currentSlide = computed(() => STORY_SLIDES[currentIndex.value])
const isLastSlide = computed(() => currentIndex.value === totalSlides - 1)

function prevSlide() {
  if (currentIndex.value > 0) {
    speech.stop()
    currentIndex.value -= 1
    setStorySlide(currentIndex.value)
  }
}

function nextSlide() {
  if (currentIndex.value < totalSlides - 1) {
    speech.stop()
    currentIndex.value += 1
    setStorySlide(currentIndex.value)
  }
}

function finishReading() {
  speech.stop()
  setStorySlide(currentIndex.value)
  markMissionComplete('story')
  storyFinished.value = true
}
</script>
