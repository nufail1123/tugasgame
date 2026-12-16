<template>
  <button
    type="button"
    :aria-pressed="selected ? 'true' : 'false'"
    class="touch-target flex w-full flex-col items-center justify-center rounded-2xl border-2 p-5 text-center transition-colors sm:p-6"
    :class="
      selected
        ? 'border-school-ink ring-2 ring-school-ink/30'
        : 'border-school-border/40 hover:border-school-ink'
    "
    :style="{ backgroundColor: selected ? emotion.cardColor : 'var(--color-surface)' }"
    @click="$emit('select', emotion)"
  >
    <div
      class="flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-school-ink/20 text-5xl"
      :style="{ backgroundColor: emotion.cardColor }"
      aria-hidden="true"
    >
      {{ emotion.emoji }}
    </div>

    <span class="mt-4 text-xl font-extrabold tracking-wide text-school-ink">
      {{ emotion.label }}
    </span>

    <span
      v-if="selected"
      class="mt-2 inline-flex items-center gap-1 rounded-lg border border-school-ink/40 bg-school-surface px-3 py-1 text-xs font-extrabold text-school-ink"
    >
      <Check class="h-3.5 w-3.5" aria-hidden="true" />
      <span>Dipilih</span>
    </span>
  </button>
</template>

<script setup>
import { Check } from 'lucide-vue-next'

defineProps({
  emotion: {
    type: Object,
    required: true
  },
  selected: {
    type: Boolean,
    default: false
  }
})

defineEmits(['select'])
</script>
