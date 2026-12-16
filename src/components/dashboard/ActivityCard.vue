<template>
  <article
    class="classroom-card flex h-full flex-col justify-between p-5 transition-colors"
    :class="
      isRecommended && !completed
        ? 'border-school-ink bg-school-surface'
        : completed
          ? 'border-school-secondary-strong/40 bg-school-surface'
          : 'bg-school-surface'
    "
  >
    <div>
      <div class="flex items-start justify-between gap-3">
        <div
          class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-school-ink/30"
          :class="activity.colorClass"
        >
          <component :is="iconComponent" class="h-6 w-6 text-school-ink" aria-hidden="true" />
        </div>

        <span
          class="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-extrabold"
          :class="
            completed
              ? 'border-school-secondary-strong bg-school-secondary text-school-ink'
              : isRecommended
                ? 'border-school-ink bg-school-yellow text-school-ink'
                : 'border-school-border/40 bg-school-bg text-school-muted'
          "
        >
          <CheckCircle2 v-if="completed" class="h-3.5 w-3.5" aria-hidden="true" />
          <Circle v-else class="h-3.5 w-3.5" aria-hidden="true" />
          <span>{{ completed ? 'Selesai' : isRecommended ? 'Langkah Berikutnya' : 'Belum Selesai' }}</span>
        </span>
      </div>

      <h3 class="mt-4 text-xl font-extrabold text-school-ink">
        {{ stepNumber }}. {{ activity.title }}
      </h3>

      <p class="mt-2 text-base font-semibold text-school-muted">
        {{ activity.description }}
      </p>
    </div>

    <div class="mt-5 pt-2">
      <div class="mb-3 flex items-center justify-between text-xs font-bold text-school-muted">
        <span>Progres Kegiatan</span>
        <span>{{ completed ? '100%' : '0%' }}</span>
      </div>
      <div
        class="mb-4 h-2.5 w-full overflow-hidden rounded-full border border-school-border/30 bg-school-bg"
        aria-hidden="true"
      >
        <div
          class="h-full rounded-full"
          :class="completed ? 'bg-school-secondary' : 'bg-school-primary/40'"
          :style="{ width: completed ? '100%' : '0%' }"
        ></div>
      </div>

      <RouterLink
        :to="activity.route"
        class="touch-target flex w-full items-center justify-center gap-2 rounded-xl border-2 border-school-ink px-4 py-3 text-base font-extrabold text-school-ink no-underline"
        :class="
          completed
            ? 'bg-school-bg hover:bg-school-secondary/50'
            : 'bg-school-primary hover:bg-school-primary/80'
        "
      >
        <span>{{ completed ? activity.replayLabel : activity.actionLabel }}</span>
      </RouterLink>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { BookOpen, Smile, ListOrdered, CheckCircle2, Circle } from 'lucide-vue-next'

const props = defineProps({
  activity: {
    type: Object,
    required: true
  },
  stepNumber: {
    type: Number,
    required: true
  },
  completed: {
    type: Boolean,
    default: false
  },
  isRecommended: {
    type: Boolean,
    default: false
  }
})

const iconComponent = computed(() => {
  if (props.activity.id === 'story') return BookOpen
  if (props.activity.id === 'emotion') return Smile
  return ListOrdered
})
</script>
