<template>
  <section class="mx-auto max-w-5xl space-y-5" aria-labelledby="reward-room-title">
    <!-- Cozy Sticker & Trophy Room Scene -->
    <div class="rounded-3xl border-2 border-school-ink/35 bg-[#EDE9F6] p-4 sm:p-7">
      <div class="grid items-center gap-6 lg:grid-cols-12">
        <!-- Left: Celebrating Bima & Encouragement -->
        <div class="flex flex-col items-center rounded-2xl border-2 border-school-ink/30 bg-school-surface p-5 text-center lg:col-span-5">
          <div class="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-school-ink bg-school-yellow">
            <Star class="h-8 w-8 fill-current text-school-ink" aria-hidden="true" />
          </div>

          <h1 id="reward-room-title" class="mt-3 text-2xl font-extrabold text-school-ink sm:text-3xl">
            {{ isAllCompleted ? 'Hebat!' : 'Ruang Penghargaan' }}
          </h1>
          <p class="mt-1 text-base font-bold text-school-muted">
            {{ motivationalMessage }}
          </p>

          <div class="my-4">
            <BimaCharacter :expression="isAllCompleted ? 'praise' : 'happy'" variant="full" :size="132" />
          </div>

          <SpeechControl
            text="Terima kasih sudah belajar bersama Bima. Kamu hebat hari ini!"
            play-label="Dengarkan Pujian"
            compact
            :show-repeat="false"
            :external-speech="speech"
          />
        </div>

        <!-- Right: Visual Sticker Book Shelf (NO stats table!) -->
        <div class="space-y-5 lg:col-span-7">
          <StickerCollection />

          <!-- Simple 3 Takeaways -->
          <div class="classroom-card p-5">
            <h2 class="text-lg font-extrabold text-school-ink">
              Yang Sudah Kita Pelajari
            </h2>
            <ul class="mt-3 space-y-2">
              <li
                v-for="(point, idx) in SUMMARY_POINTS"
                :key="idx"
                class="flex items-center gap-3 rounded-xl border border-school-border/30 bg-school-bg px-3.5 py-2.5"
              >
                <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-school-ink bg-school-primary text-xs font-extrabold text-school-ink">
                  {{ idx + 1 }}
                </span>
                <span class="text-sm font-bold text-school-ink sm:text-base">{{ point }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Bottom Room Actions -->
      <div class="mt-6 flex flex-wrap items-center justify-center gap-3">
        <RouterLink
          to="/cerita"
          class="game-btn-lg game-pressable inline-flex items-center gap-2 rounded-xl border-2 border-school-ink bg-school-primary px-6 py-3 text-base font-extrabold text-school-ink no-underline hover:bg-school-primary/80"
        >
          <RotateCcw class="h-5 w-5" aria-hidden="true" />
          <span>Ulangi Belajar</span>
        </RouterLink>

        <RouterLink
          to="/"
          class="game-btn-lg game-pressable inline-flex items-center gap-2 rounded-xl border-2 border-school-ink bg-school-secondary px-6 py-3 text-base font-extrabold text-school-ink no-underline hover:bg-school-secondary/80"
        >
          <MapPin class="h-5 w-5" aria-hidden="true" />
          <span>Kembali ke Peta Sekolah</span>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { MapPin, RotateCcw, Star } from 'lucide-vue-next'
import { SUMMARY_POINTS } from '@/data/learningContent'
import { useGameProgress } from '@/composables/useGameProgress'
import { useSpeech } from '@/composables/useSpeech'
import BimaCharacter from '@/components/shared/BimaCharacter.vue'
import StickerCollection from '@/components/shared/StickerCollection.vue'
import SpeechControl from '@/components/shared/SpeechControl.vue'

const { isAllCompleted, motivationalMessage } = useGameProgress()
const speech = useSpeech()
</script>
