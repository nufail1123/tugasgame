<template>
  <div class="space-y-6 sm:space-y-8">
    <!-- Hero Section -->
    <section
      class="classroom-card overflow-hidden bg-school-surface p-5 sm:p-7"
      aria-labelledby="hero-title"
    >
      <div class="grid items-center gap-6 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <p class="text-sm font-extrabold uppercase tracking-wide text-school-muted">
            Kelas 2 SD · PPKn &amp; Bahasa Indonesia
          </p>
          <h1
            id="hero-title"
            class="mt-2 text-2xl font-extrabold leading-snug text-school-ink sm:text-3xl"
          >
            Yuk, belajar mengenal perasaan dan cara antre bersama Bima!
          </h1>
          <p class="mt-3 max-w-xl text-base font-semibold text-school-muted sm:text-lg">
            Kita akan membaca cerita, memilih kartu perasaan, dan berlatih mengantre langkah demi langkah.
          </p>

          <div class="mt-5 flex flex-wrap items-center gap-3">
            <RouterLink
              :to="nextRecommendedRoute"
              class="touch-target inline-flex items-center justify-center gap-2 rounded-xl border-2 border-school-ink bg-school-primary px-6 py-3.5 text-lg font-extrabold text-school-ink no-underline hover:bg-school-primary/80"
            >
              <Play class="h-5 w-5 fill-current" aria-hidden="true" />
              <span>{{ isAllCompleted ? 'Lihat Penghargaan' : 'Mulai Belajar' }}</span>
            </RouterLink>

            <TextToSpeech
              v-if="!settings.focusMode"
              text="Halo teman hebat! Yuk, belajar mengenal perasaan dan cara antre bersama Bima!"
              play-label="Dengarkan Sapaan"
              :show-repeat="false"
            />
          </div>
        </div>

        <div v-if="!settings.focusMode" class="lg:col-span-5">
          <img
            src="/images/bima-hero.svg"
            alt="Bima melambaikan tangan dengan ramah di dalam ruang kelas yang hangat."
            width="480"
            height="340"
            fetchpriority="high"
            class="mx-auto h-auto w-full max-w-md rounded-2xl border-2 border-school-border/30 bg-school-bg"
          />
        </div>
      </div>
    </section>

    <!-- Progress Tracker -->
    <ProgressTracker v-if="!settings.focusMode" />

    <!-- Peta Kegiatan Hari Ini -->
    <section aria-labelledby="activities-heading">
      <div class="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 id="activities-heading" class="text-xl font-extrabold text-school-ink sm:text-2xl">
            Peta Kegiatan Hari Ini
          </h2>
          <p class="mt-1 text-base font-semibold text-school-muted">
            Pilih satu kegiatan untuk dimulai bersama Bima.
          </p>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <ActivityCard
          v-for="(activity, index) in ACTIVITIES"
          :key="activity.id"
          :activity="activity"
          :step-number="index + 1"
          :completed="Boolean(completedActivities[activity.id])"
          :is-recommended="isNextActivity(activity.id)"
        />
      </div>
    </section>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { Play } from 'lucide-vue-next'
import { ACTIVITIES } from '@/data/learningContent'
import { useProgress } from '@/composables/useProgress'
import { useAccessibility } from '@/composables/useAccessibility'
import ActivityCard from './ActivityCard.vue'
import ProgressTracker from './ProgressTracker.vue'
import TextToSpeech from '@/components/shared/TextToSpeech.vue'

const { completedActivities, isAllCompleted, nextRecommendedRoute } = useProgress()
const { settings } = useAccessibility()

function isNextActivity(id) {
  if (id === 'story' && !completedActivities.value.story) return true
  if (id === 'emotion' && completedActivities.value.story && !completedActivities.value.emotion) return true
  if (
    id === 'queue' &&
    completedActivities.value.story &&
    completedActivities.value.emotion &&
    !completedActivities.value.queue
  ) {
    return true
  }
  return false
}
</script>
