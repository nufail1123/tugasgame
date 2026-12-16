<template>
  <section class="mx-auto max-w-4xl space-y-6" aria-labelledby="achievement-title">
    <div>
      <span class="inline-block rounded-lg border border-school-ink/30 bg-school-lavender px-3 py-1 text-xs font-extrabold text-school-ink">
        Ruang Penghargaan
      </span>
      <h1 id="achievement-title" class="mt-2 text-2xl font-extrabold text-school-ink sm:text-3xl">
        Kamu Hebat Hari Ini!
      </h1>
    </div>

    <!-- Bima Celebration Dialogue -->
    <CharacterDialogue
      :expression="isAllCompleted ? 'praise' : 'happy'"
      :dialogue="
        isAllCompleted
          ? 'Terima kasih sudah belajar bersama Bima! Semua koleksimu sudah terbuka.'
          : 'Terima kasih sudah belajar bersama Bima. Kamu hebat!'
      "
      speaker-name="Bima"
      bg-color="#F6F1DF"
      :external-speech="speech"
    />

    <!-- Star & Sticker Album -->
    <RewardAnimation
      :stars="stars"
      :max-stars="totalMissions"
      :title="`Total Bintangmu: ${stars} dari ${totalMissions}`"
      :subtitle="motivationalMessage"
    />

    <StickerCollection />

    <!-- Mission Checklist (never locked, always accessible) -->
    <div class="classroom-card p-5 sm:p-6">
      <h2 class="text-xl font-extrabold text-school-ink">
        Daftar Misi Petualangan
      </h2>

      <ul class="mt-4 space-y-3" aria-label="Status misi petualangan">
        <li
          v-for="mission in MISSIONS"
          :key="mission.id"
          class="flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-school-border/30 bg-school-bg p-3.5"
        >
          <div class="flex items-center gap-3">
            <span
              class="inline-flex h-8 w-8 items-center justify-center rounded-lg border-2"
              :class="
                completedActivities[mission.id]
                  ? 'border-school-ink bg-school-secondary text-school-ink'
                  : 'border-school-border/40 bg-school-surface text-school-muted'
              "
            >
              <Check v-if="completedActivities[mission.id]" class="h-4 w-4" aria-hidden="true" />
              <Circle v-else class="h-4 w-4" aria-hidden="true" />
            </span>
            <span class="text-base font-extrabold text-school-ink">
              {{ mission.title }}
            </span>
          </div>

          <RouterLink
            :to="mission.route"
            class="touch-target game-pressable inline-flex items-center rounded-xl border-2 border-school-ink/50 bg-school-surface px-4 py-2 text-sm font-extrabold text-school-ink no-underline hover:border-school-ink"
          >
            {{ completedActivities[mission.id] ? 'Main Lagi' : 'Mulai Misi' }}
          </RouterLink>
        </li>
      </ul>
    </div>

    <!-- 3 Learning Takeaways -->
    <div class="classroom-card p-5 sm:p-6">
      <h2 class="text-xl font-extrabold text-school-ink">
        Yang Sudah Dipelajari Hari Ini
      </h2>
      <ol class="mt-4 space-y-3">
        <li
          v-for="(point, idx) in SUMMARY_POINTS"
          :key="idx"
          class="flex items-start gap-3 rounded-xl border-2 border-school-border/25 bg-school-bg p-3.5"
        >
          <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 border-school-ink bg-school-primary text-sm font-extrabold text-school-ink">
            {{ idx + 1 }}
          </span>
          <span class="pt-0.5 text-base font-bold text-school-ink">
            {{ point }}
          </span>
        </li>
      </ol>

      <div class="mt-4">
        <SpeechControl
          text="Kamu hebat hari ini! Satu, aku bisa mengenali perasaanku. Dua, aku bisa menyampaikan perasaanku. Tiga, aku bisa mengantre dan menunggu giliran. Terima kasih sudah belajar bersama Bima."
          play-label="Bacakan Rangkuman"
          :external-speech="speech"
        />
      </div>
    </div>

    <!-- Actions -->
    <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
      <RouterLink
        to="/cerita"
        class="game-btn-lg game-pressable inline-flex items-center gap-2 rounded-xl border-2 border-school-ink bg-school-primary px-6 py-3 text-base font-extrabold text-school-ink no-underline hover:bg-school-primary/80"
      >
        <RotateCcw class="h-5 w-5" aria-hidden="true" />
        <span>Ulangi Belajar</span>
      </RouterLink>

      <RouterLink
        to="/"
        class="game-btn-lg game-pressable inline-flex items-center gap-2 rounded-xl border-2 border-school-ink bg-school-surface px-6 py-3 text-base font-extrabold text-school-ink no-underline hover:bg-school-bg"
      >
        <MapPin class="h-5 w-5" aria-hidden="true" />
        <span>Kembali ke Peta Sekolah</span>
      </RouterLink>
    </div>
  </section>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { Check, Circle, MapPin, RotateCcw } from 'lucide-vue-next'
import { MISSIONS, SUMMARY_POINTS } from '@/data/learningContent'
import { useGameProgress } from '@/composables/useGameProgress'
import { useSpeech } from '@/composables/useSpeech'
import CharacterDialogue from '@/components/shared/CharacterDialogue.vue'
import RewardAnimation from '@/components/shared/RewardAnimation.vue'
import StickerCollection from '@/components/shared/StickerCollection.vue'
import SpeechControl from '@/components/shared/SpeechControl.vue'

const {
  completedActivities,
  stars,
  totalMissions,
  isAllCompleted,
  motivationalMessage
} = useGameProgress()
const speech = useSpeech()
</script>
