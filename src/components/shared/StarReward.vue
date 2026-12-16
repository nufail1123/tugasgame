<template>
  <div
    class="rounded-2xl border-2 border-school-ink/40 bg-school-yellow/65 p-4 text-center sm:p-5"
    role="status"
    aria-live="polite"
  >
    <div class="flex items-center justify-center gap-2 sm:gap-3" aria-hidden="true">
      <div
        v-for="index in maxStars"
        :key="index"
        class="flex h-12 w-12 items-center justify-center rounded-xl border-2"
        :class="
          index <= stars
            ? 'border-school-ink bg-school-yellow text-school-ink'
            : 'border-school-border/40 bg-school-surface/80 text-school-muted'
        "
      >
        <Star
          class="h-7 w-7"
          :class="index <= stars ? 'fill-current' : ''"
        />
      </div>
    </div>

    <p class="mt-3 text-lg font-extrabold text-school-ink">
      {{ title || `${stars} dari ${maxStars} Bintang Terkumpul` }}
    </p>
    <p v-if="subtitle" class="mt-1 text-base font-semibold text-school-ink/90">
      {{ subtitle }}
    </p>
  </div>
</template>

<script setup>
import { Star } from 'lucide-vue-next'

defineProps({
  stars: {
    type: Number,
    default: 0
  },
  maxStars: {
    type: Number,
    default: 3
  },
  title: {
    type: String,
    default: ''
  },
  subtitle: {
    type: String,
    default: ''
  }
})
</script>
