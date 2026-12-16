<template>
  <section
    class="classroom-card p-5 sm:p-6"
    aria-labelledby="progress-heading"
  >
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 id="progress-heading" class="text-xl font-extrabold text-school-ink">
          Papan Progres Belajarmu
        </h2>
        <p class="mt-1 text-base font-bold text-school-ink" role="status" aria-live="polite">
          {{ motivationalMessage }}
        </p>
      </div>

      <div class="flex items-center gap-2 self-start rounded-xl border-2 border-school-ink/30 bg-school-yellow px-4 py-2 sm:self-auto">
        <Star class="h-5 w-5 fill-current text-school-ink" aria-hidden="true" />
        <span class="text-base font-extrabold text-school-ink">
          {{ stars }} / {{ totalActivities }} Bintang
        </span>
      </div>
    </div>

    <div class="mt-4">
      <div class="mb-2 flex items-center justify-between text-sm font-bold text-school-muted">
        <span>Kegiatan Selesai: {{ completedCount }} dari {{ totalActivities }}</span>
        <span>{{ progressPercent }}%</span>
      </div>
      <div
        class="h-5 w-full overflow-hidden rounded-xl border-2 border-school-ink/30 bg-school-bg"
        role="progressbar"
        :aria-valuenow="completedCount"
        aria-valuemin="0"
        :aria-valuemax="totalActivities"
        aria-label="Persentase kegiatan selesai"
      >
        <div
          class="h-full rounded-lg bg-school-secondary"
          :style="{ width: `${progressPercent}%` }"
        ></div>
      </div>
    </div>

    <div class="mt-4 flex flex-wrap items-center justify-between gap-3">
      <p class="text-sm font-semibold text-school-muted">
        Setiap langkah kecil yang kamu selesaikan sangat berarti.
      </p>
      <RouterLink
        to="/penghargaan"
        class="touch-target inline-flex items-center gap-2 rounded-xl border-2 border-school-ink/50 bg-school-bg px-4 py-2 text-sm font-extrabold text-school-ink no-underline hover:border-school-ink hover:bg-school-yellow/60"
      >
        <Award class="h-4 w-4" aria-hidden="true" />
        <span>Lihat Rangkuman &amp; Bintang</span>
      </RouterLink>
    </div>
  </section>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { Star, Award } from 'lucide-vue-next'
import { useProgress } from '@/composables/useProgress'

const {
  stars,
  totalActivities,
  completedCount,
  progressPercent,
  motivationalMessage
} = useProgress()
</script>
