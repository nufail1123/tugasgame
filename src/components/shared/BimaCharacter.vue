<template>
  <svg
    v-if="variant === 'avatar'"
    viewBox="0 0 96 96"
    :width="size"
    :height="size"
    class="shrink-0"
    :class="svgClass"
    role="img"
    :aria-label="ariaLabel"
    fill="none"
  >
    <circle cx="48" cy="48" r="45" fill="#F3E7B2" stroke="#354454" stroke-width="3" />
    <!-- Shirt shoulders -->
    <path
      d="M22 86C24 68 35 62 48 62C61 62 72 68 74 86"
      fill="#BBD7EA"
      stroke="#354454"
      stroke-width="3"
      stroke-linecap="round"
    />
    <path d="M40 63L48 72L56 63" fill="#FFFFFF" stroke="#354454" stroke-width="2.2" stroke-linejoin="round" />
    <!-- Head -->
    <circle cx="48" cy="42" r="22" fill="#F2C9A5" stroke="#354454" stroke-width="3" />
    <!-- Short dark hair -->
    <path
      d="M26 39C26 24 36 18 48 18C60 18 70 25 70 39C63 32 55 31 48 32C40 33 32 32 26 39Z"
      fill="#3B322C"
      stroke="#354454"
      stroke-width="2.5"
    />
    <!-- Cheeks -->
    <circle cx="34" cy="47" r="3" fill="#F3D6C6" />
    <circle cx="62" cy="47" r="3" fill="#F3D6C6" />
    <!-- Eyes & Brows by expression -->
    <template v-if="expression === 'confused'">
      <path d="M35 36L42 38" stroke="#354454" stroke-width="2.2" stroke-linecap="round" />
      <path d="M54 38L61 35" stroke="#354454" stroke-width="2.2" stroke-linecap="round" />
      <circle cx="39" cy="43" r="2.6" fill="#354454" />
      <circle cx="57" cy="43" r="2.6" fill="#354454" />
      <path d="M43 52C46 50 50 53 53 51" stroke="#354454" stroke-width="2.4" stroke-linecap="round" />
    </template>
    <template v-else-if="expression === 'thinking'">
      <path d="M35 37H42" stroke="#354454" stroke-width="2.2" stroke-linecap="round" />
      <path d="M54 35C56 34 59 34 61 36" stroke="#354454" stroke-width="2.2" stroke-linecap="round" />
      <circle cx="40" cy="42" r="2.6" fill="#354454" />
      <circle cx="58" cy="42" r="2.6" fill="#354454" />
      <path d="M44 52H52" stroke="#354454" stroke-width="2.4" stroke-linecap="round" />
    </template>
    <template v-else>
      <circle cx="39" cy="42" r="2.7" fill="#354454" />
      <circle cx="57" cy="42" r="2.7" fill="#354454" />
      <path
        v-if="expression === 'excited' || expression === 'praise'"
        d="M40 49C44 56 52 56 56 49"
        stroke="#354454"
        stroke-width="2.6"
        stroke-linecap="round"
      />
      <path
        v-else
        d="M42 50C45 54 51 54 54 50"
        stroke="#354454"
        stroke-width="2.5"
        stroke-linecap="round"
      />
    </template>
  </svg>

  <svg
    v-else
    viewBox="0 0 180 210"
    :width="size"
    :height="Math.round(size * 1.16)"
    class="shrink-0"
    :class="svgClass"
    role="img"
    :aria-label="ariaLabel"
    fill="none"
  >
    <!-- Soft Ground Shadow -->
    <ellipse cx="90" cy="194" rx="44" ry="9" fill="#354454" fill-opacity="0.12" />

    <!-- Star Mascot beside Bima on praise / excited -->
    <g v-if="expression === 'praise' || expression === 'excited'">
      <path
        d="M148 52L152 61L162 62L155 69L157 79L148 74L139 79L141 69L134 62L144 61L148 52Z"
        fill="#F3E7B2"
        stroke="#354454"
        stroke-width="2.2"
        stroke-linejoin="round"
      />
    </g>

    <!-- Question mark cue on confused / thinking -->
    <g v-if="expression === 'confused'">
      <circle cx="144" cy="52" r="14" fill="#DCD7EE" stroke="#354454" stroke-width="2.2" />
      <text x="144" y="58" text-anchor="middle" font-family="Nunito, sans-serif" font-size="18" font-weight="800" fill="#354454">?</text>
    </g>
    <g v-if="expression === 'thinking'">
      <circle cx="136" cy="64" r="4" fill="#FFFFFF" stroke="#354454" stroke-width="2" />
      <circle cx="148" cy="48" r="11" fill="#FFFFFF" stroke="#354454" stroke-width="2.2" />
      <circle cx="144" cy="48" r="1.8" fill="#354454" />
      <circle cx="152" cy="48" r="1.8" fill="#354454" />
    </g>

    <!-- Legs & Shoes -->
    <rect x="68" y="150" width="15" height="32" rx="6" fill="#F2C9A5" stroke="#354454" stroke-width="2.6" />
    <rect x="97" y="150" width="15" height="32" rx="6" fill="#F2C9A5" stroke="#354454" stroke-width="2.6" />
    <rect x="61" y="176" width="26" height="14" rx="7" fill="#FFFFFF" stroke="#354454" stroke-width="2.6" />
    <rect x="93" y="176" width="26" height="14" rx="7" fill="#FFFFFF" stroke="#354454" stroke-width="2.6" />

    <!-- Shorts -->
    <rect x="62" y="126" width="56" height="30" rx="9" fill="#354454" />

    <!-- Shirt -->
    <rect x="58" y="76" width="64" height="56" rx="16" fill="#BBD7EA" stroke="#354454" stroke-width="2.8" />
    <path d="M77 76L90 88L103 76" fill="#FFFFFF" stroke="#354454" stroke-width="2.4" stroke-linejoin="round" />

    <!-- Arms by expression -->
    <!-- Left Arm -->
    <path
      v-if="expression === 'praise' || expression === 'excited'"
      d="M60 88C46 78 38 66 40 54"
      stroke="#F2C9A5"
      stroke-width="13"
      stroke-linecap="round"
    />
    <path
      v-if="expression === 'praise' || expression === 'excited'"
      d="M60 88C46 78 38 66 40 54"
      stroke="#354454"
      stroke-width="2.6"
      stroke-linecap="round"
    />
    <path
      v-else
      d="M60 88C48 96 46 112 50 122"
      stroke="#F2C9A5"
      stroke-width="13"
      stroke-linecap="round"
    />
    <path
      v-if="expression !== 'praise' && expression !== 'excited'"
      d="M60 88C48 96 46 112 50 122"
      stroke="#354454"
      stroke-width="2.6"
      stroke-linecap="round"
    />

    <!-- Right Arm -->
    <path
      v-if="expression === 'happy' || expression === 'praise' || expression === 'excited'"
      d="M120 88C134 78 142 66 140 54"
      stroke="#F2C9A5"
      stroke-width="13"
      stroke-linecap="round"
    />
    <path
      v-if="expression === 'happy' || expression === 'praise' || expression === 'excited'"
      d="M120 88C134 78 142 66 140 54"
      stroke="#354454"
      stroke-width="2.6"
      stroke-linecap="round"
    />
    <path
      v-else-if="expression === 'thinking'"
      d="M120 90C128 96 122 108 106 72"
      stroke="#F2C9A5"
      stroke-width="12"
      stroke-linecap="round"
    />
    <path
      v-else-if="expression === 'thinking'"
      d="M120 90C128 96 122 108 106 72"
      stroke="#354454"
      stroke-width="2.4"
      stroke-linecap="round"
    />
    <path
      v-else
      d="M120 88C132 96 134 112 130 122"
      stroke="#F2C9A5"
      stroke-width="13"
      stroke-linecap="round"
    />
    <path
      v-if="expression === 'calm' || expression === 'confused'"
      d="M120 88C132 96 134 112 130 122"
      stroke="#354454"
      stroke-width="2.6"
      stroke-linecap="round"
    />

    <!-- Head -->
    <circle cx="90" cy="46" r="32" fill="#F2C9A5" stroke="#354454" stroke-width="2.8" />
    <!-- Short dark hair -->
    <path
      d="M58 41C58 20 73 11 90 11C108 11 122 22 122 41C114 32 103 30 90 32C77 34 66 32 58 41Z"
      fill="#3B322C"
      stroke="#354454"
      stroke-width="2.6"
    />

    <!-- Soft cheeks -->
    <circle cx="71" cy="54" r="4.2" fill="#F3D6C6" />
    <circle cx="109" cy="54" r="4.2" fill="#F3D6C6" />

    <!-- Facial Expressions -->
    <template v-if="expression === 'confused'">
      <path d="M72 39L81 41" stroke="#354454" stroke-width="2.4" stroke-linecap="round" />
      <path d="M99 41L108 37" stroke="#354454" stroke-width="2.4" stroke-linecap="round" />
      <circle cx="77" cy="47" r="3.2" fill="#354454" />
      <circle cx="103" cy="47" r="3.2" fill="#354454" />
      <path d="M82 60C86 57 94 61 98 58" stroke="#354454" stroke-width="2.6" stroke-linecap="round" />
    </template>

    <template v-else-if="expression === 'thinking'">
      <path d="M72 39H82" stroke="#354454" stroke-width="2.4" stroke-linecap="round" />
      <path d="M99 37C102 35 106 35 108 38" stroke="#354454" stroke-width="2.4" stroke-linecap="round" />
      <circle cx="78" cy="46" r="3.2" fill="#354454" />
      <circle cx="104" cy="45" r="3.2" fill="#354454" />
      <path d="M84 59H96" stroke="#354454" stroke-width="2.6" stroke-linecap="round" />
    </template>

    <template v-else-if="expression === 'calm'">
      <path d="M73 46C76 44 80 44 83 46" stroke="#354454" stroke-width="2.6" stroke-linecap="round" />
      <path d="M97 46C100 44 104 44 107 46" stroke="#354454" stroke-width="2.6" stroke-linecap="round" />
      <path d="M82 57C86 61 94 61 98 57" stroke="#354454" stroke-width="2.6" stroke-linecap="round" />
    </template>

    <template v-else-if="expression === 'excited' || expression === 'praise'">
      <circle cx="77" cy="46" r="3.4" fill="#354454" />
      <circle cx="103" cy="46" r="3.4" fill="#354454" />
      <path
        d="M78 55C83 64 97 64 102 55Z"
        fill="#FFFFFF"
        stroke="#354454"
        stroke-width="2.4"
        stroke-linejoin="round"
      />
    </template>

    <template v-else>
      <circle cx="77" cy="46" r="3.3" fill="#354454" />
      <circle cx="103" cy="46" r="3.3" fill="#354454" />
      <path d="M80 56C85 62 95 62 100 56" stroke="#354454" stroke-width="2.8" stroke-linecap="round" />
    </template>
  </svg>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  expression: {
    type: String,
    default: 'happy' // happy | confused | thinking | excited | calm | praise
  },
  variant: {
    type: String,
    default: 'full' // full | avatar
  },
  size: {
    type: Number,
    default: 120
  },
  svgClass: {
    type: String,
    default: ''
  }
})

const expressionLabels = {
  happy: 'tersenyum senang',
  confused: 'sedang bingung dengan lembut',
  thinking: 'sedang berpikir',
  excited: 'bersemangat',
  calm: 'tenang dan ramah',
  praise: 'tersenyum bangga memberi apresiasi'
}

const ariaLabel = computed(() => {
  const mood = expressionLabels[props.expression] || 'ramah'
  return `Bima ${mood}`
})
</script>
