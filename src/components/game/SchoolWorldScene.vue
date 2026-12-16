<template>
  <section
    class="relative overflow-hidden rounded-3xl border-2 border-school-ink/35 bg-[#DCEEF8]"
    aria-labelledby="world-map-heading"
  >
    <h1 id="world-map-heading" class="sr-only">
      Peta Dunia Sekolah Petualangan Bima
    </h1>

    <!-- Unified 2D Schoolyard Scene Container (Portrait on Mobile <640px, Landscape on Tablet & Desktop) -->
    <div class="relative aspect-[3/4] w-full sm:aspect-[5/3] sm:min-h-[470px] lg:min-h-[560px]">
      <!-- Mobile Portrait 2D Schoolyard SVG -->
      <img
        src="@/assets/scenes/school-world-mobile.svg"
        alt="Peta sekolah 2D berisi Ruang Cerita di atas, Taman Perasaan di kiri, Area Antre wastafel di kanan, dan Ruang Penghargaan di kanan bawah."
        width="420"
        height="560"
        fetchpriority="high"
        class="block h-full w-full select-none object-cover sm:hidden"
      />

      <!-- Tablet & Desktop Landscape 2D Schoolyard SVG -->
      <img
        src="@/assets/scenes/school-world.svg"
        alt="Peta sekolah 2D berisi Ruang Cerita di tengah atas, Taman Perasaan di kiri, Area Antre wastafel di kanan, dan Ruang Penghargaan di kanan bawah."
        width="1200"
        height="720"
        fetchpriority="high"
        class="hidden h-full w-full select-none object-cover sm:block"
      />

      <!-- Interactive Building/Area Hotspots overlaid directly on the 2D scene (Mobile Portrait) -->
      <div class="sm:hidden">
        <div
          v-for="spot in WORLD_HOTSPOTS"
          :key="`m-${spot.id}`"
          class="absolute z-10 -translate-x-1/2 -translate-y-1/2"
          :style="{ left: `${spot.mobileLeftPercent}%`, top: `${spot.mobileTopPercent}%` }"
        >
          <WorldHotspot
            :hotspot="spot"
            :selected="selectedSpot?.id === spot.id"
            :completed="isSpotCompleted(spot)"
            @select="handleSelectSpot"
          />
        </div>

        <!-- Bima standing directly on the mobile footpath and walking toward selected building -->
        <div
          class="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 transition-all duration-300"
          :style="{ left: `${mobileBimaPos.left}%`, top: `${mobileBimaPos.top}%` }"
        >
          <BimaCharacter
            :expression="bimaExpression"
            variant="full"
            :size="78"
          />
        </div>
      </div>

      <!-- Interactive Building/Area Hotspots overlaid directly on the 2D scene (Tablet & Desktop) -->
      <div class="hidden sm:block">
        <div
          v-for="spot in WORLD_HOTSPOTS"
          :key="`d-${spot.id}`"
          class="absolute z-10 -translate-x-1/2 -translate-y-1/2"
          :style="{ left: `${spot.leftPercent}%`, top: `${spot.topPercent}%` }"
        >
          <WorldHotspot
            :hotspot="spot"
            :selected="selectedSpot?.id === spot.id"
            :completed="isSpotCompleted(spot)"
            @select="handleSelectSpot"
          />
        </div>

        <!-- Bima standing directly on the schoolyard footpath and moving toward selected location -->
        <div
          class="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 transition-all duration-300"
          :style="{ left: `${bimaPos.left}%`, top: `${bimaPos.top}%` }"
        >
          <BimaCharacter
            :expression="bimaExpression"
            variant="full"
            :size="108"
          />
        </div>
      </div>

      <!-- Small Wooden "Misi Hari Ini" button in top-left sky corner (All viewports, hidden in Focus Mode) -->
      <div v-if="!settings.focusMode" class="absolute left-2.5 top-2.5 z-20 sm:left-4 sm:top-4">
        <button
          type="button"
          class="touch-target game-pressable inline-flex items-center gap-1.5 rounded-2xl border-2 border-school-ink bg-[#F5E6CC] px-3 py-1.5 text-xs font-extrabold text-school-ink shadow-sm hover:bg-school-yellow sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm"
          :aria-expanded="missionBookOpen ? 'true' : 'false'"
          @click="missionBookOpen = !missionBookOpen"
        >
          <ScrollText class="h-4 w-4 shrink-0" aria-hidden="true" />
          <span class="sm:hidden">Misi ({{ completedCount }}/{{ totalMissions }})</span>
          <span class="hidden sm:inline">Misi Hari Ini ({{ completedCount }}/{{ totalMissions }})</span>
        </button>

        <!-- Compact Popover Mission Book -->
        <div
          v-if="missionBookOpen"
          class="mt-2 w-64 rounded-2xl border-2 border-school-ink bg-school-surface p-3.5 shadow-md sm:w-72 sm:p-4"
          role="region"
          aria-label="Buku misi hari ini"
        >
          <div class="flex items-center justify-between border-b border-school-border/30 pb-2">
            <span class="text-sm font-extrabold text-school-ink">Misi Hari Ini</span>
            <button
              type="button"
              class="rounded-lg px-2 py-1 text-xs font-bold text-school-muted hover:bg-school-bg"
              @click="missionBookOpen = false"
            >
              Tutup
            </button>
          </div>
          <ul class="mt-2.5 space-y-2">
            <li v-for="mission in MISSIONS" :key="mission.id">
              <RouterLink
                :to="mission.route"
                class="flex items-center justify-between gap-2 rounded-xl border border-school-ink/25 bg-school-bg px-3 py-2 text-xs font-extrabold text-school-ink no-underline hover:border-school-ink"
              >
                <span>{{ mission.title }}</span>
                <Check
                  v-if="completedActivities[mission.id]"
                  class="h-4 w-4 shrink-0 text-school-secondary-strong"
                  aria-label="Selesai"
                />
              </RouterLink>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Contextual Bima Dialogue: docked cleanly below scene on Mobile & Tablet, floating in open grass on Desktop (lg+) -->
    <div
      class="border-t-2 border-school-ink/25 bg-school-surface p-3 sm:p-4 lg:absolute lg:bottom-4 lg:left-4 lg:z-20 lg:w-[56%] lg:max-w-xl lg:border-t-0 lg:bg-transparent lg:p-0"
    >
      <div
        class="rounded-2xl border-2 border-school-ink bg-school-surface px-3.5 py-2.5 shadow-sm sm:px-4 sm:py-3"
        role="region"
        aria-live="polite"
        aria-label="Dialog Bima di peta sekolah"
      >
        <div class="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3">
          <div class="min-w-0 flex-1">
            <span
              v-if="selectedSpot"
              class="inline-block rounded-lg border border-school-ink/30 px-2.5 py-0.5 text-xs font-extrabold text-school-ink"
              :style="{ backgroundColor: selectedSpot.badgeColor }"
            >
              {{ selectedSpot.name }}
            </span>
            <p class="mt-1 text-sm font-extrabold leading-snug text-school-ink sm:text-base">
              "{{ currentDialogue }}"
            </p>
          </div>

          <div class="flex shrink-0 flex-wrap items-center gap-2">
            <SpeechControl
              :text="currentDialogue"
              play-label="Dengarkan"
              compact
              :show-repeat="false"
              :external-speech="speech"
            />

            <RouterLink
              v-if="selectedSpot"
              :to="selectedSpot.route"
              class="touch-target game-pressable inline-flex items-center gap-1.5 rounded-xl border-2 border-school-ink bg-school-secondary px-4 py-2 text-sm font-extrabold text-school-ink no-underline hover:bg-school-secondary/80 sm:game-btn-lg sm:px-5 sm:py-2.5 sm:text-base"
            >
              <span>Masuk</span>
              <ArrowRight class="h-4 w-4" aria-hidden="true" />
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowRight, Check, ScrollText } from 'lucide-vue-next'
import { MISSIONS, WORLD_HOTSPOTS } from '@/data/learningContent'
import { useGameProgress } from '@/composables/useGameProgress'
import { useAccessibility } from '@/composables/useAccessibility'
import { useSpeech } from '@/composables/useSpeech'
import WorldHotspot from './WorldHotspot.vue'
import BimaCharacter from '@/components/shared/BimaCharacter.vue'
import SpeechControl from '@/components/shared/SpeechControl.vue'

const {
  completedActivities,
  completedCount,
  totalMissions,
  isAllCompleted
} = useGameProgress()
const { settings } = useAccessibility()
const speech = useSpeech()

const selectedSpot = ref(null)
const missionBookOpen = ref(false)

const bimaPos = computed(() => {
  if (!selectedSpot.value) {
    return { left: 48, top: 56 }
  }
  return {
    left: selectedSpot.value.bimaLeftPercent,
    top: selectedSpot.value.bimaTopPercent
  }
})

const mobileBimaPos = computed(() => {
  if (!selectedSpot.value) {
    return { left: 48, top: 62 }
  }
  return {
    left: selectedSpot.value.mobileBimaLeftPercent,
    top: selectedSpot.value.mobileBimaTopPercent
  }
})

const bimaExpression = computed(() => {
  if (!selectedSpot.value) {
    return isAllCompleted.value ? 'praise' : 'happy'
  }
  if (selectedSpot.value.id === 'reward') return 'praise'
  if (selectedSpot.value.id === 'garden') return 'calm'
  if (selectedSpot.value.id === 'queue') return 'thinking'
  return 'excited'
})

const currentDialogue = computed(() => {
  if (!selectedSpot.value) {
    return 'Halo! Mau mulai dari tempat mana?'
  }
  return selectedSpot.value.instruction
})

function isSpotCompleted(spot) {
  if (!spot.missionId) return false
  return Boolean(completedActivities.value[spot.missionId])
}

function handleSelectSpot(spot) {
  selectedSpot.value = spot
  missionBookOpen.value = false
}
</script>
