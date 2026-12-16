<template>
  <button
    type="button"
    :aria-pressed="selected ? 'true' : 'false'"
    :aria-label="`${hotspot.name}: ${hotspot.subtitle}${completed ? ', sudah selesai' : ''}`"
    class="game-pressable group flex min-h-[44px] min-w-[44px] items-center gap-1 rounded-2xl border-2 px-2 py-1.5 text-center shadow-sm transition-all focus-visible:outline-4 sm:min-h-[52px] sm:min-w-[52px] sm:gap-1.5 sm:px-3 sm:py-2"
    :class="
      selected
        ? 'border-school-ink bg-school-surface ring-4 ring-school-yellow'
        : 'border-school-ink/80 bg-school-surface/95 hover:border-school-ink hover:bg-school-surface'
    "
    @click="$emit('select', hotspot)"
  >
    <span
      class="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-school-ink/40 sm:h-7 sm:w-7"
      :style="{ backgroundColor: hotspot.badgeColor }"
      aria-hidden="true"
    >
      <BookOpen v-if="hotspot.id === 'library'" class="h-3.5 w-3.5 text-school-ink sm:h-4 sm:w-4" />
      <Smile v-else-if="hotspot.id === 'garden'" class="h-3.5 w-3.5 text-school-ink sm:h-4 sm:w-4" />
      <Droplets v-else-if="hotspot.id === 'queue'" class="h-3.5 w-3.5 text-school-ink sm:h-4 sm:w-4" />
      <Award v-else class="h-3.5 w-3.5 text-school-ink sm:h-4 sm:w-4" />
    </span>

    <span class="whitespace-nowrap text-[11px] font-extrabold leading-tight text-school-ink sm:text-sm">
      {{ hotspot.name }}
    </span>

    <span
      v-if="completed"
      class="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-school-ink bg-school-secondary text-school-ink sm:h-5 sm:w-5"
      aria-label="Selesai"
    >
      <Check class="h-2.5 w-2.5 sm:h-3 sm:w-3" aria-hidden="true" />
    </span>
  </button>
</template>

<script setup>
import { BookOpen, Smile, Droplets, Award, Check } from 'lucide-vue-next'

defineProps({
  hotspot: {
    type: Object,
    required: true
  },
  selected: {
    type: Boolean,
    default: false
  },
  completed: {
    type: Boolean,
    default: false
  }
})

defineEmits(['select'])
</script>
