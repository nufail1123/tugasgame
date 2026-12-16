<template>
  <RouterLink
    to="/penghargaan"
    class="touch-target inline-flex items-center gap-1.5 rounded-xl border-2 border-school-ink/40 bg-school-yellow px-2.5 py-1.5 text-xs font-extrabold text-school-ink no-underline game-pressable hover:border-school-ink sm:gap-2 sm:px-3.5 sm:py-2 sm:text-base"
    :aria-label="`Koleksi bintang: ${stars} dari ${totalMissions}. Buka Ruang Penghargaan`"
  >
    <Star class="h-4 w-4 fill-current text-school-ink sm:h-5 sm:w-5" aria-hidden="true" />
    <span>{{ stars }}/{{ totalMissions }}</span>
    <span class="hidden sm:inline">Bintang</span>
  </RouterLink>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { Star } from 'lucide-vue-next'
import { useGameProgress } from '@/composables/useGameProgress'

const { stars, totalMissions } = useGameProgress()
</script>
