<template>
  <div class="space-y-6">
    <!-- 2D School Adventure Map -->
    <section
      class="classroom-card relative overflow-hidden p-4 sm:p-6"
      aria-labelledby="map-heading"
    >
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p class="text-xs font-extrabold uppercase tracking-wide text-school-muted sm:text-sm">
            Peta Petualangan Sekolah
          </p>
          <h1 id="map-heading" class="text-2xl font-extrabold text-school-ink sm:text-3xl">
            Pilih Tempat Belajar Bersama Bima
          </h1>
        </div>

        <RouterLink
          :to="nextRecommendedRoute"
          class="game-btn-lg game-pressable inline-flex items-center gap-2 rounded-xl border-2 border-school-ink bg-school-primary px-5 py-3 text-base font-extrabold text-school-ink no-underline hover:bg-school-primary/80"
        >
          <Play class="h-5 w-5 fill-current" aria-hidden="true" />
          <span>{{ isAllCompleted ? 'Lihat Penghargaan' : 'Lanjutkan Petualangan' }}</span>
        </RouterLink>
      </div>

      <!-- Illustrated 2D Schoolyard Canvas -->
      <div
        class="relative mt-5 rounded-2xl border-2 border-school-border/35 bg-[#EFF5EB] p-4 sm:p-6"
      >
        <!-- Decorative Sky & Schoolyard Ground Strip (subtle, low contrast noise) -->
        <div
          v-if="!settings.focusMode"
          class="mb-4 flex items-center justify-between rounded-xl border border-school-border/20 bg-school-surface/85 px-4 py-2"
          aria-hidden="true"
        >
          <div class="flex items-center gap-2 text-xs font-bold text-school-muted sm:text-sm">
            <span class="inline-block h-3.5 w-3.5 rounded-full bg-school-yellow border border-school-ink/40"></span>
            <span>Sekolah Dasar Ceria · Kelas 2 (PPKn &amp; Bahasa Indonesia)</span>
          </div>
          <span class="hidden text-xs font-extrabold text-school-muted sm:inline">
            Ketuk lokasi untuk melihat misi
          </span>
        </div>

        <!-- 5 Interactive Locations arranged on the Schoolyard Map -->
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <GameLocation
            v-for="loc in GAME_LOCATIONS"
            :key="loc.id"
            :location="loc"
            :selected="selectedLocation.id === loc.id"
            :completed="isLocationCompleted(loc)"
            @select="selectLocation"
          />
        </div>
      </div>

      <!-- Selected Location Dialogue & Action Panel -->
      <div
        class="mt-5 rounded-2xl border-2 border-school-ink bg-school-bg p-4 sm:p-5"
        role="region"
        aria-live="polite"
        aria-label="Informasi lokasi yang dipilih"
      >
        <div class="flex flex-col items-center gap-4 md:flex-row md:justify-between">
          <div class="flex flex-col items-center gap-4 sm:flex-row">
            <BimaCharacter
              :expression="bimaExpression"
              variant="full"
              :size="92"
            />
            <div class="text-center sm:text-left">
              <span class="inline-block rounded-lg border border-school-ink/30 bg-school-surface px-2.5 py-0.5 text-xs font-extrabold text-school-ink">
                {{ selectedLocation.name }}
              </span>
              <p class="mt-2 text-lg font-extrabold text-school-ink sm:text-xl">
                {{ selectedLocation.instruction }}
              </p>
              <div class="mt-3">
                <SpeechControl
                  :text="`${selectedLocation.name}. ${selectedLocation.instruction}`"
                  play-label="Dengarkan Petunjuk"
                  compact
                  :show-repeat="false"
                  :external-speech="speech"
                />
              </div>
            </div>
          </div>

          <RouterLink
            :to="selectedLocation.route || nextRecommendedRoute"
            class="game-btn-lg game-pressable inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl border-2 border-school-ink bg-school-secondary px-6 py-3.5 text-lg font-extrabold text-school-ink no-underline hover:bg-school-secondary/80 md:w-auto"
          >
            <span>Ayo Mulai</span>
            <ArrowRight class="h-5 w-5" aria-hidden="true" />
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Bottom Section: Papan Misi Hari Ini (hidden in Focus Mode so child focuses on Map) -->
    <template v-if="!settings.focusMode">
      <MissionProgress />

      <section aria-labelledby="missions-heading">
        <div class="mb-4">
          <h2 id="missions-heading" class="text-xl font-extrabold text-school-ink sm:text-2xl">
            Papan Misi Hari Ini
          </h2>
          <p class="mt-1 text-base font-semibold text-school-muted">
            Semua misi dapat kamu mainkan kapan saja tanpa terkunci.
          </p>
        </div>

        <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
          <QuestCard
            v-for="mission in MISSIONS"
            :key="mission.id"
            :mission="mission"
            :completed="Boolean(completedActivities[mission.id])"
          />
        </div>
      </section>
    </template>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { Play, ArrowRight } from 'lucide-vue-next'
import { GAME_LOCATIONS, MISSIONS } from '@/data/learningContent'
import { useGameProgress } from '@/composables/useGameProgress'
import { useAccessibility } from '@/composables/useAccessibility'
import { useSpeech } from '@/composables/useSpeech'
import GameLocation from './GameLocation.vue'
import QuestCard from './QuestCard.vue'
import MissionProgress from './MissionProgress.vue'
import BimaCharacter from '@/components/shared/BimaCharacter.vue'
import SpeechControl from '@/components/shared/SpeechControl.vue'

const { completedActivities, isAllCompleted, nextRecommendedRoute } = useGameProgress()
const { settings } = useAccessibility()
const speech = useSpeech()

const selectedLocation = ref(GAME_LOCATIONS[1]) // Default highlight: Ruang Cerita

const bimaExpression = computed(() => {
  if (selectedLocation.value.id === 'reward' || isAllCompleted.value) return 'praise'
  if (selectedLocation.value.id === 'garden') return 'calm'
  if (selectedLocation.value.id === 'queue') return 'thinking'
  return 'happy'
})

function isLocationCompleted(loc) {
  if (!loc.missionId) return false
  return Boolean(completedActivities.value[loc.missionId])
}

function selectLocation(location) {
  selectedLocation.value = location
}
</script>
