<template>
  <li
    draggable="true"
    class="classroom-card flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:justify-between"
    :class="[
      isDragging ? 'border-school-ink bg-school-yellow/40 opacity-75' : 'bg-school-surface',
      isDropTarget ? 'border-school-ink ring-4 ring-school-primary/60' : ''
    ]"
    @dragstart="$emit('drag-start', index, $event)"
    @dragover.prevent="$emit('drag-over', index, $event)"
    @dragleave="$emit('drag-leave', index)"
    @drop.prevent="$emit('drop-card', index, $event)"
    @dragend="$emit('drag-end')"
  >
    <div class="flex items-center gap-3">
      <div
        class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-school-ink bg-school-yellow text-lg font-extrabold text-school-ink"
        :aria-label="`Urutan nomor ${index + 1}`"
      >
        {{ index + 1 }}
      </div>

      <img
        :src="step.image"
        :alt="step.alt"
        width="180"
        height="140"
        class="h-16 w-20 shrink-0 rounded-xl border-2 border-school-border/30 bg-school-bg object-cover"
      />

      <div class="min-w-0">
        <p class="text-lg font-extrabold text-school-ink sm:text-xl">
          {{ step.text }}
        </p>
        <p class="mt-1 hidden items-center gap-1 text-xs font-bold text-school-muted sm:inline-flex">
          <GripVertical class="h-3.5 w-3.5" aria-hidden="true" />
          <span>Geser kartu atau gunakan tombol panah</span>
        </p>
      </div>
    </div>

    <!-- Large touch & keyboard friendly Up / Down controls -->
    <div class="flex items-center justify-end gap-2">
      <button
        type="button"
        :disabled="index === 0"
        :aria-label="`Pindahkan ${step.text} ke atas`"
        class="game-btn-lg game-pressable inline-flex items-center justify-center rounded-xl border-2 px-4 py-2 font-extrabold"
        :class="
          index === 0
            ? 'border-school-border/30 bg-school-bg text-school-muted opacity-50'
            : 'border-school-ink bg-school-primary text-school-ink hover:bg-school-primary/80'
        "
        @click="$emit('move-up', index)"
      >
        <ArrowUp class="h-5 w-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        :disabled="index === total - 1"
        :aria-label="`Pindahkan ${step.text} ke bawah`"
        class="game-btn-lg game-pressable inline-flex items-center justify-center rounded-xl border-2 px-4 py-2 font-extrabold"
        :class="
          index === total - 1
            ? 'border-school-border/30 bg-school-bg text-school-muted opacity-50'
            : 'border-school-ink bg-school-primary text-school-ink hover:bg-school-primary/80'
        "
        @click="$emit('move-down', index)"
      >
        <ArrowDown class="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  </li>
</template>

<script setup>
import { ArrowUp, ArrowDown, GripVertical } from 'lucide-vue-next'

defineProps({
  step: {
    type: Object,
    required: true
  },
  index: {
    type: Number,
    required: true
  },
  total: {
    type: Number,
    required: true
  },
  isDragging: {
    type: Boolean,
    default: false
  },
  isDropTarget: {
    type: Boolean,
    default: false
  }
})

defineEmits([
  'move-up',
  'move-down',
  'drag-start',
  'drag-over',
  'drag-leave',
  'drop-card',
  'drag-end'
])
</script>
