<template>
  <div
    class="game-fade-in rounded-2xl border-2 border-school-ink bg-school-yellow/75 p-5 text-center sm:p-6"
    role="status"
    aria-live="polite"
  >
    <div class="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-5">
      <BimaCharacter expression="praise" variant="full" :size="92" />

      <div class="text-center sm:text-left">
        <div class="flex items-center justify-center gap-2 sm:justify-start" aria-hidden="true">
          <div
            v-for="index in maxStars"
            :key="index"
            class="flex h-11 w-11 items-center justify-center rounded-xl border-2"
            :class="
              index <= stars
                ? 'border-school-ink bg-school-yellow text-school-ink'
                : 'border-school-border/40 bg-school-surface/85 text-school-muted'
            "
          >
            <Star class="h-6 w-6" :class="index <= stars ? 'fill-current' : ''" />
          </div>
        </div>

        <p class="mt-3 text-xl font-extrabold text-school-ink">
          {{ title || `Hore! ${stars} dari ${maxStars} Bintang Terkumpul!` }}
        </p>
        <p v-if="subtitle" class="mt-1 text-base font-bold text-school-ink/90">
          {{ subtitle }}
        </p>
        <p
          v-if="stickerName"
          class="mt-2 inline-flex items-center gap-2 rounded-xl border-2 border-school-ink/40 bg-school-surface px-3.5 py-1.5 text-sm font-extrabold text-school-ink"
        >
          <Sparkles class="h-4 w-4" aria-hidden="true" />
          <span>Stiker terbuka: {{ stickerName }}</span>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Star, Sparkles } from 'lucide-vue-next'
import BimaCharacter from './BimaCharacter.vue'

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
  },
  stickerName: {
    type: String,
    default: ''
  }
})
</script>
