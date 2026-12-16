<template>
  <button
    type="button"
    :aria-pressed="selected ? 'true' : 'false'"
    class="game-pressable flex w-full flex-col items-center justify-center rounded-2xl border-2 p-5 text-center transition-transform"
    :class="
      selected
        ? 'scale-[1.02] border-school-ink ring-4 ring-school-primary/60'
        : 'border-school-ink/40 hover:border-school-ink'
    "
    :style="{ backgroundColor: selected ? emotion.cardColor : 'var(--color-surface)' }"
    @click="$emit('select', emotion)"
  >
    <!-- 2D Expressive Cartoon Character Illustration -->
    <div
      class="flex h-32 w-32 items-center justify-center rounded-2xl border-2 border-school-ink/25 p-2"
      :style="{ backgroundColor: emotion.cardColor }"
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" width="112" height="112" fill="none">
        <!-- Soft backdrop circle -->
        <circle cx="60" cy="60" r="52" fill="#FFFFFF" fill-opacity="0.7" />

        <!-- Character Body -->
        <path
          d="M32 108C34 88 45 80 60 80C75 80 86 88 88 108"
          :fill="shirtColor"
          stroke="#354454"
          stroke-width="2.8"
          stroke-linecap="round"
        />

        <!-- Head -->
        <circle cx="60" cy="54" r="26" fill="#F2C9A5" stroke="#354454" stroke-width="2.8" />

        <!-- Distinct Hairstyle per character -->
        <path
          v-if="emotion.id === 'senang'"
          d="M34 49C34 31 46 24 60 24C74 24 86 33 86 49C78 41 42 41 34 49Z"
          fill="#4A3B32"
          stroke="#354454"
          stroke-width="2.4"
        />
        <path
          v-else-if="emotion.id === 'marah'"
          d="M32 54C30 34 43 24 60 24C77 24 90 34 88 54C80 42 40 42 32 54Z"
          fill="#5B4136"
          stroke="#354454"
          stroke-width="2.4"
        />
        <path
          v-else-if="emotion.id === 'lelah'"
          d="M34 50C34 33 46 25 60 25C74 25 86 34 86 50C76 42 44 42 34 50Z"
          fill="#354454"
          stroke="#354454"
          stroke-width="2.4"
        />
        <path
          v-else
          d="M33 56C31 33 44 23 60 23C76 23 89 33 87 56C81 42 39 42 33 56Z"
          fill="#4B3C35"
          stroke="#354454"
          stroke-width="2.4"
        />

        <!-- Expression 1: Senang -->
        <template v-if="emotion.id === 'senang'">
          <circle cx="49" cy="54" r="3.2" fill="#354454" />
          <circle cx="71" cy="54" r="3.2" fill="#354454" />
          <circle cx="41" cy="61" r="4" fill="#F3D6C6" />
          <circle cx="79" cy="61" r="4" fill="#F3D6C6" />
          <path d="M49 64C54 71 66 71 71 64" stroke="#354454" stroke-width="2.8" stroke-linecap="round" />
        </template>

        <!-- Expression 2: Marah (soft & non-scary) -->
        <template v-else-if="emotion.id === 'marah'">
          <path d="M44 46L54 50" stroke="#354454" stroke-width="2.6" stroke-linecap="round" />
          <path d="M76 46L66 50" stroke="#354454" stroke-width="2.6" stroke-linecap="round" />
          <circle cx="50" cy="55" r="3" fill="#354454" />
          <circle cx="70" cy="55" r="3" fill="#354454" />
          <path d="M51 67C56 63 64 63 69 67" stroke="#354454" stroke-width="2.6" stroke-linecap="round" />
        </template>

        <!-- Expression 3: Lelah -->
        <template v-else-if="emotion.id === 'lelah'">
          <path d="M44 55C47 58 51 58 54 55" stroke="#354454" stroke-width="2.6" stroke-linecap="round" />
          <path d="M66 55C69 58 73 58 76 55" stroke="#354454" stroke-width="2.6" stroke-linecap="round" />
          <ellipse cx="60" cy="66" rx="4.5" ry="3.5" fill="#F3D6C6" stroke="#354454" stroke-width="2.2" />
          <text x="92" y="34" font-family="Nunito, sans-serif" font-size="13" font-weight="800" fill="#354454">Z</text>
          <text x="100" y="24" font-family="Nunito, sans-serif" font-size="10" font-weight="800" fill="#354454">z</text>
        </template>

        <!-- Expression 4: Butuh Istirahat (tenang dengan daun) -->
        <template v-else>
          <path d="M45 54C48 52 51 52 54 54" stroke="#354454" stroke-width="2.5" stroke-linecap="round" />
          <path d="M66 54C69 52 72 52 75 54" stroke="#354454" stroke-width="2.5" stroke-linecap="round" />
          <path d="M53 65C57 68 63 68 67 65" stroke="#354454" stroke-width="2.5" stroke-linecap="round" />
          <!-- Calm leaf -->
          <ellipse cx="95" cy="36" rx="10" ry="6" transform="rotate(-25 95 36)" fill="#C6DCCB" stroke="#354454" stroke-width="2" />
        </template>
      </svg>
    </div>

    <span class="mt-3 text-xl font-extrabold text-school-ink">
      {{ emotion.label }}
    </span>
    <span class="mt-0.5 text-sm font-bold text-school-muted">
      Bersama {{ emotion.characterName }}
    </span>

    <span
      v-if="selected"
      class="mt-2 inline-flex items-center gap-1 rounded-lg border border-school-ink/50 bg-school-surface px-3 py-1 text-xs font-extrabold text-school-ink"
    >
      <Check class="h-3.5 w-3.5" aria-hidden="true" />
      <span>Dipilih</span>
    </span>
  </button>
</template>

<script setup>
import { computed } from 'vue'
import { Check } from 'lucide-vue-next'

const props = defineProps({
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

const shirtColor = computed(() => {
  if (props.emotion.id === 'senang') return '#F3E7B2'
  if (props.emotion.id === 'marah') return '#F3D6C6'
  if (props.emotion.id === 'lelah') return '#BBD7EA'
  return '#C6DCCB'
})
</script>
