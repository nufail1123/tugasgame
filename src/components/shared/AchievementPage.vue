<template>
  <section class="mx-auto max-w-3xl space-y-6" aria-labelledby="achievement-title">
    <div class="text-center">
      <p class="text-sm font-extrabold uppercase tracking-wide text-school-muted">
        Rangkuman &amp; Penghargaan
      </p>
      <h1 id="achievement-title" class="mt-1 text-2xl font-extrabold text-school-ink sm:text-3xl">
        Kamu Hebat Hari Ini!
      </h1>
      <p class="mt-2 text-base font-semibold text-school-muted">
        Terima kasih sudah belajar bersama Bima. Kamu hebat!
      </p>
    </div>

    <!-- Total Stars -->
    <StarReward
      :stars="stars"
      :max-stars="totalActivities"
      :title="`Total Bintangmu: ${stars} dari ${totalActivities}`"
      :subtitle="motivationalMessage"
    />

    <!-- Progress Bar -->
    <div class="classroom-card p-5">
      <div class="mb-2 flex items-center justify-between text-sm font-extrabold text-school-ink">
        <span>Progres Pembelajaran Hari Ini</span>
        <span>{{ completedCount }} dari {{ totalActivities }} kegiatan ({{ progressPercent }}%)</span>
      </div>
      <div
        class="h-4 w-full overflow-hidden rounded-xl border-2 border-school-ink/30 bg-school-bg"
        role="progressbar"
        :aria-valuenow="completedCount"
        aria-valuemin="0"
        :aria-valuemax="totalActivities"
      >
        <div
          class="h-full rounded-lg bg-school-secondary"
          :style="{ width: `${progressPercent}%` }"
        ></div>
      </div>

      <!-- Completed Activities Checklist -->
      <ul class="mt-5 space-y-3" aria-label="Status seluruh kegiatan">
        <li
          v-for="activity in ACTIVITIES"
          :key="activity.id"
          class="flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-school-border/30 bg-school-bg p-3.5"
        >
          <div class="flex items-center gap-3">
            <span
              class="inline-flex h-8 w-8 items-center justify-center rounded-lg border-2"
              :class="
                completedActivities[activity.id]
                  ? 'border-school-ink bg-school-secondary text-school-ink'
                  : 'border-school-border/40 bg-school-surface text-school-muted'
              "
            >
              <Check v-if="completedActivities[activity.id]" class="h-4 w-4" aria-hidden="true" />
              <Circle v-else class="h-4 w-4" aria-hidden="true" />
            </span>
            <span class="text-base font-extrabold text-school-ink">
              {{ activity.title }}
            </span>
          </div>

          <RouterLink
            :to="activity.route"
            class="touch-target inline-flex items-center rounded-xl border-2 border-school-ink/40 bg-school-surface px-3.5 py-1.5 text-sm font-bold text-school-ink no-underline hover:border-school-ink"
          >
            {{ completedActivities[activity.id] ? 'Buka Lagi' : 'Kerjakan' }}
          </RouterLink>
        </li>
      </ul>
    </div>

    <!-- Summary of 3 Learning Points -->
    <div class="classroom-card p-5 sm:p-6">
      <h2 class="text-xl font-extrabold text-school-ink">
        Ringkasan Belajar Hari Ini
      </h2>
      <ol class="mt-4 space-y-3">
        <li
          v-for="(point, idx) in SUMMARY_POINTS"
          :key="idx"
          class="flex items-start gap-3 rounded-xl border-2 border-school-border/25 bg-school-bg p-3.5"
        >
          <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 border-school-ink bg-school-primary text-sm font-extrabold text-school-ink">
            {{ idx + 1 }}
          </span>
          <span class="pt-0.5 text-base font-bold text-school-ink">
            {{ point }}
          </span>
        </li>
      </ol>

      <div class="mt-4">
        <TextToSpeech
          text="Kamu hebat hari ini! Satu, aku bisa mengenali perasaanku. Dua, aku bisa menyampaikan perasaanku. Tiga, aku bisa mengantre dan menunggu giliran. Terima kasih sudah belajar bersama Bima."
          play-label="Bacakan Rangkuman"
        />
      </div>
    </div>

    <!-- Appreciation & Action Buttons -->
    <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
      <RouterLink
        to="/cerita"
        class="touch-target inline-flex items-center gap-2 rounded-xl border-2 border-school-ink bg-school-primary px-6 py-3 text-base font-extrabold text-school-ink no-underline hover:bg-school-primary/80"
      >
        <RotateCcw class="h-5 w-5" aria-hidden="true" />
        <span>Ulangi Belajar</span>
      </RouterLink>

      <RouterLink
        to="/"
        class="touch-target inline-flex items-center gap-2 rounded-xl border-2 border-school-ink bg-school-surface px-6 py-3 text-base font-extrabold text-school-ink no-underline hover:bg-school-bg"
      >
        <Home class="h-5 w-5" aria-hidden="true" />
        <span>Kembali ke Beranda</span>
      </RouterLink>
    </div>
  </section>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { Check, Circle, Home, RotateCcw } from 'lucide-vue-next'
import { ACTIVITIES, SUMMARY_POINTS } from '@/data/learningContent'
import { useProgress } from '@/composables/useProgress'
import StarReward from '@/components/shared/StarReward.vue'
import TextToSpeech from '@/components/shared/TextToSpeech.vue'

const {
  completedActivities,
  stars,
  totalActivities,
  completedCount,
  progressPercent,
  motivationalMessage
} = useProgress()
</script>
