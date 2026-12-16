<template>
  <article
    class="classroom-card flex h-full flex-col justify-between p-5"
    :class="completed ? 'border-school-secondary-strong/50' : ''"
  >
    <div>
      <div class="flex items-start justify-between gap-3">
        <span
          class="inline-flex items-center rounded-xl border-2 border-school-ink/30 px-3 py-1 text-xs font-extrabold text-school-ink"
          :style="{ backgroundColor: mission.colorBg }"
        >
          {{ mission.locationName }}
        </span>

        <span
          class="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-extrabold"
          :class="
            completed
              ? 'border-school-ink bg-school-secondary text-school-ink'
              : 'border-school-border/40 bg-school-bg text-school-muted'
          "
        >
          <CheckCircle2 v-if="completed" class="h-3.5 w-3.5" aria-hidden="true" />
          <Circle v-else class="h-3.5 w-3.5" aria-hidden="true" />
          <span>{{ completed ? 'Misi Selesai' : 'Siap Dimulai' }}</span>
        </span>
      </div>

      <h3 class="mt-4 text-lg font-extrabold text-school-ink sm:text-xl">
        {{ mission.title }}
      </h3>

      <p class="mt-2 text-base font-semibold text-school-muted">
        {{ mission.description }}
      </p>
    </div>

    <div class="mt-5">
      <RouterLink
        :to="mission.route"
        class="game-btn-lg game-pressable flex w-full items-center justify-center gap-2 rounded-xl border-2 border-school-ink px-4 py-3 text-base font-extrabold text-school-ink no-underline"
        :class="
          completed
            ? 'bg-school-bg hover:bg-school-secondary/50'
            : 'bg-school-primary hover:bg-school-primary/80'
        "
      >
        <span>{{ completed ? mission.replayLabel : mission.actionLabel }}</span>
      </RouterLink>
    </div>
  </article>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { CheckCircle2, Circle } from 'lucide-vue-next'

defineProps({
  mission: {
    type: Object,
    required: true
  },
  completed: {
    type: Boolean,
    default: false
  }
})
</script>
