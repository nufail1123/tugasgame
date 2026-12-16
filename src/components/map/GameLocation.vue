<template>
  <button
    type="button"
    :aria-pressed="selected ? 'true' : 'false'"
    class="game-pressable group relative flex w-full flex-col items-center rounded-2xl border-2 p-3.5 text-center transition-colors sm:p-4"
    :class="
      selected
        ? 'border-school-ink ring-4 ring-school-primary/60'
        : 'border-school-ink/40 hover:border-school-ink'
    "
    :style="{ backgroundColor: selected ? location.colorBg : 'var(--color-surface)' }"
    @click="$emit('select', location)"
  >
    <!-- Completion check badge -->
    <span
      v-if="completed"
      class="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-lg border-2 border-school-ink bg-school-secondary px-2 py-0.5 text-xs font-extrabold text-school-ink"
    >
      <Check class="h-3.5 w-3.5" aria-hidden="true" />
      <span>Selesai</span>
    </span>

    <!-- Unique 2D Location Illustration -->
    <div
      class="flex h-24 w-28 items-center justify-center rounded-xl border-2 border-school-ink/25 p-2"
      :style="{ backgroundColor: location.colorBg }"
      aria-hidden="true"
    >
      <!-- 1. Gerbang Sekolah -->
      <svg v-if="location.id === 'gate'" viewBox="0 0 112 88" width="112" height="88" fill="none">
        <rect x="14" y="34" width="16" height="46" rx="4" fill="#FFFFFF" stroke="#354454" stroke-width="2.6" />
        <rect x="82" y="34" width="16" height="46" rx="4" fill="#FFFFFF" stroke="#354454" stroke-width="2.6" />
        <path d="M10 34C10 20 30 12 56 12C82 12 102 20 102 34H10Z" fill="#F3D6C6" stroke="#354454" stroke-width="2.6" stroke-linejoin="round" />
        <rect x="34" y="20" width="44" height="12" rx="4" fill="#FFFFFF" stroke="#354454" stroke-width="2" />
        <circle cx="56" cy="54" r="10" fill="#BBD7EA" stroke="#354454" stroke-width="2.2" />
        <path d="M36 80H76" stroke="#354454" stroke-width="3" stroke-linecap="round" />
      </svg>

      <!-- 2. Ruang Cerita (Perpustakaan) -->
      <svg v-else-if="location.id === 'library'" viewBox="0 0 112 88" width="112" height="88" fill="none">
        <path d="M16 36L56 12L96 36V78H16V36Z" fill="#FFFFFF" stroke="#354454" stroke-width="2.6" stroke-linejoin="round" />
        <path d="M10 38L56 10L102 38" stroke="#354454" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
        <!-- Open Storybook inside -->
        <path d="M32 50C40 46 48 47 56 51C64 47 72 46 80 50V70C72 67 64 68 56 71C48 68 40 67 32 70V50Z" fill="#F3E7B2" stroke="#354454" stroke-width="2.4" stroke-linejoin="round" />
        <line x1="56" y1="51" x2="56" y2="71" stroke="#354454" stroke-width="2.2" />
      </svg>

      <!-- 3. Taman Perasaan -->
      <svg v-else-if="location.id === 'garden'" viewBox="0 0 112 88" width="112" height="88" fill="none">
        <rect x="46" y="48" width="14" height="30" rx="4" fill="#A68265" stroke="#354454" stroke-width="2.2" />
        <circle cx="53" cy="34" r="22" fill="#C6DCCB" stroke="#354454" stroke-width="2.5" />
        <circle cx="38" cy="40" r="13" fill="#C6DCCB" stroke="#354454" stroke-width="2.2" />
        <circle cx="68" cy="40" r="13" fill="#C6DCCB" stroke="#354454" stroke-width="2.2" />
        <!-- Flowers -->
        <circle cx="24" cy="68" r="7" fill="#F3E7B2" stroke="#354454" stroke-width="2" />
        <circle cx="24" cy="68" r="2.5" fill="#F3D6C6" />
        <circle cx="84" cy="66" r="7" fill="#DCD7EE" stroke="#354454" stroke-width="2" />
        <circle cx="84" cy="66" r="2.5" fill="#F3E7B2" />
        <!-- Smiling Sun -->
        <circle cx="92" cy="18" r="9" fill="#F3E7B2" stroke="#354454" stroke-width="2" />
      </svg>

      <!-- 4. Area Antre (Wastafel) -->
      <svg v-else-if="location.id === 'queue'" viewBox="0 0 112 88" width="112" height="88" fill="none">
        <!-- Sink -->
        <path d="M24 38V28C24 23 32 22 35 26" stroke="#354454" stroke-width="3" stroke-linecap="round" />
        <rect x="12" y="42" width="32" height="12" rx="4" fill="#FFFFFF" stroke="#354454" stroke-width="2.4" />
        <rect x="22" y="54" width="12" height="24" fill="#BBD7EA" stroke="#354454" stroke-width="2.2" />
        <!-- Two queuing children -->
        <circle cx="62" cy="40" r="10" fill="#F2C9A5" stroke="#354454" stroke-width="2.2" />
        <rect x="53" y="50" width="18" height="26" rx="5" fill="#C6DCCB" stroke="#354454" stroke-width="2.2" />
        <circle cx="88" cy="40" r="10" fill="#F2C9A5" stroke="#354454" stroke-width="2.2" />
        <rect x="79" y="50" width="18" height="26" rx="5" fill="#BBD7EA" stroke="#354454" stroke-width="2.2" />
      </svg>

      <!-- 5. Ruang Penghargaan -->
      <svg v-else viewBox="0 0 112 88" width="112" height="88" fill="none">
        <rect x="18" y="18" width="76" height="58" rx="10" fill="#FFFFFF" stroke="#354454" stroke-width="2.5" />
        <line x1="26" y1="48" x2="86" y2="48" stroke="#354454" stroke-width="2.5" stroke-linecap="round" />
        <!-- Star on Shelf -->
        <path
          d="M42 22L45 29L53 30L47 35L49 43L42 39L35 43L37 35L31 30L39 29L42 22Z"
          fill="#F3E7B2"
          stroke="#354454"
          stroke-width="2"
          stroke-linejoin="round"
        />
        <!-- Sticker Circle on Shelf -->
        <circle cx="72" cy="33" r="10" fill="#F3D6C6" stroke="#354454" stroke-width="2" />
        <path d="M68 33L71 36L77 30" stroke="#354454" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        <!-- Books/Cards below -->
        <rect x="32" y="54" width="14" height="16" rx="3" fill="#BBD7EA" stroke="#354454" stroke-width="2" />
        <rect x="50" y="54" width="14" height="16" rx="3" fill="#C6DCCB" stroke="#354454" stroke-width="2" />
        <rect x="68" y="54" width="14" height="16" rx="3" fill="#DCD7EE" stroke="#354454" stroke-width="2" />
      </svg>
    </div>

    <span class="mt-3 text-base font-extrabold leading-tight text-school-ink sm:text-lg">
      {{ location.name }}
    </span>
    <span class="mt-0.5 text-xs font-bold text-school-muted">
      {{ location.subtitle }}
    </span>
  </button>
</template>

<script setup>
import { Check } from 'lucide-vue-next'

defineProps({
  location: {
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
