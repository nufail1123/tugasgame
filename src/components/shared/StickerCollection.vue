<template>
  <section class="classroom-card p-5 sm:p-6" aria-labelledby="sticker-book-heading">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 id="sticker-book-heading" class="text-xl font-extrabold text-school-ink">
          Buku Koleksi Bintang &amp; Stiker
        </h2>
        <p class="mt-1 text-sm font-semibold text-school-muted">
          Setiap misi yang selesai membuka satu stiker baru di albummu.
        </p>
      </div>
      <span class="rounded-xl border-2 border-school-ink/30 bg-school-lavender px-3.5 py-1.5 text-sm font-extrabold text-school-ink">
        {{ unlockedStickers.length }} / {{ STICKERS.length }} Stiker Terbuka
      </span>
    </div>

    <div class="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
      <div
        v-for="sticker in STICKERS"
        :key="sticker.id"
        class="flex flex-col items-center rounded-2xl border-2 p-4 text-center"
        :class="
          isUnlocked(sticker.id)
            ? 'border-school-ink bg-school-surface'
            : 'border-dashed border-school-border/50 bg-school-bg/70'
        "
      >
        <!-- Illustrated Sticker SVG Badge -->
        <div
          class="flex h-24 w-24 items-center justify-center rounded-2xl border-2"
          :class="isUnlocked(sticker.id) ? 'border-school-ink' : 'border-school-border/40 opacity-50'"
          :style="{ backgroundColor: isUnlocked(sticker.id) ? sticker.colorBg : '#EFECE3' }"
          aria-hidden="true"
        >
          <!-- Reader Star Sticker -->
          <svg v-if="sticker.id === 'reader'" viewBox="0 0 80 80" width="76" height="76" fill="none">
            <path d="M18 28C26 24 34 25 40 29C46 25 54 24 62 28V52C54 49 46 50 40 53C34 50 26 49 18 52V28Z" fill="#FFFFFF" stroke="#354454" stroke-width="2.6" stroke-linejoin="round" />
            <line x1="40" y1="29" x2="40" y2="53" stroke="#354454" stroke-width="2.2" />
            <path d="M40 12L43 18L50 19L45 24L46 31L40 28L34 31L35 24L30 19L37 18L40 12Z" fill="#F3E7B2" stroke="#354454" stroke-width="2" />
          </svg>

          <!-- Emotion Sticker -->
          <svg v-else-if="sticker.id === 'emotion'" viewBox="0 0 80 80" width="76" height="76" fill="none">
            <circle cx="40" cy="40" r="24" fill="#FFFFFF" stroke="#354454" stroke-width="2.6" />
            <circle cx="32" cy="36" r="2.8" fill="#354454" />
            <circle cx="48" cy="36" r="2.8" fill="#354454" />
            <circle cx="26" cy="43" r="3.5" fill="#F3D6C6" />
            <circle cx="54" cy="43" r="3.5" fill="#F3D6C6" />
            <path d="M32 45C36 51 44 51 48 45" stroke="#354454" stroke-width="2.6" stroke-linecap="round" />
          </svg>

          <!-- Patient Queue Badge -->
          <svg v-else viewBox="0 0 80 80" width="76" height="76" fill="none">
            <circle cx="40" cy="34" r="20" fill="#FFFFFF" stroke="#354454" stroke-width="2.6" />
            <path d="M31 52L27 68L40 62L53 68L49 52" fill="#BBD7EA" stroke="#354454" stroke-width="2.4" stroke-linejoin="round" />
            <path d="M32 34L38 40L49 28" stroke="#354454" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>

        <h3 class="mt-3 text-base font-extrabold text-school-ink">
          {{ sticker.title }}
        </h3>
        <p class="mt-1 text-xs font-semibold text-school-muted">
          {{ sticker.subtitle }}
        </p>

        <span
          class="mt-3 inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-extrabold"
          :class="
            isUnlocked(sticker.id)
              ? 'border-school-ink bg-school-secondary text-school-ink'
              : 'border-school-border/40 bg-school-surface text-school-muted'
          "
        >
          <Check v-if="isUnlocked(sticker.id)" class="h-3.5 w-3.5" aria-hidden="true" />
          <span>{{ isUnlocked(sticker.id) ? 'Sudah Terbuka' : 'Belum Terbuka' }}</span>
        </span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Check } from 'lucide-vue-next'
import { STICKERS } from '@/data/learningContent'
import { useGameProgress } from '@/composables/useGameProgress'

const { unlockedStickers } = useGameProgress()

function isUnlocked(id) {
  return unlockedStickers.value.includes(id)
}
</script>
