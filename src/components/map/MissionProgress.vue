<template>
  <section
    class="classroom-card p-5 sm:p-6"
    aria-labelledby="mission-progress-heading"
  >
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 id="mission-progress-heading" class="text-xl font-extrabold text-school-ink">
          Catatan Petualangan Hari Ini
        </h2>
        <p class="mt-1 text-base font-bold text-school-ink" role="status" aria-live="polite">
          {{ motivationalMessage }}
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-3">
        <div class="inline-flex items-center gap-2 rounded-xl border-2 border-school-ink/30 bg-school-yellow px-4 py-2">
          <Star class="h-5 w-5 fill-current text-school-ink" aria-hidden="true" />
          <span class="text-base font-extrabold text-school-ink">
            {{ stars }} / {{ totalMissions }} Bintang
          </span>
        </div>

        <RouterLink
          to="/penghargaan"
          class="touch-target game-pressable inline-flex items-center gap-2 rounded-xl border-2 border-school-ink bg-school-lavender px-4 py-2 text-sm font-extrabold text-school-ink no-underline hover:bg-school-lavender/80"
        >
          <Award class="h-4 w-4" aria-hidden="true" />
          <span>Buku Stiker</span>
        </RouterLink>
      </div>
    </div>

    <div class="mt-4">
      <div class="mb-2 flex items-center justify-between text-sm font-bold text-school-muted">
        <span>Misi Selesai: {{ completedCount }} dari {{ totalMissions }}</span>
        <span>{{ progressPercent }}%</span>
      </div>
      <div
        class="h-5 w-full overflow-hidden rounded-xl border-2 border-school-ink/30 bg-school-bg"
        role="progressbar"
        :aria-valuenow="completedCount"
        aria-valuemin="0"
        :aria-valuemax="totalMissions"
        aria-label="Progres misi petualangan"
      >
        <div
          class="h-full rounded-lg bg-school-secondary"
          :style="{ width: `${progressPercent}%` }"
        ></div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { Star, Award } from 'lucide-vue-next'
import { useGameProgress } from '@/composables/useGameProgress'

const {
  stars,
  totalMissions,
  completedCount,
  progressPercent,
  motivationalMessage
} = useGameProgress()
</script>
