<template>
  <aside
    v-if="!settings.focusMode"
    class="hidden shrink-0 border-r-2 border-school-border/25 bg-school-surface md:flex md:flex-col"
    :class="isCollapsed ? 'w-20' : 'w-64 lg:w-72'"
    aria-label="Menu navigasi kelas"
  >
    <div class="flex items-center justify-between border-b-2 border-school-border/20 px-4 py-3">
      <span
        v-if="!isCollapsed"
        class="text-sm font-extrabold uppercase tracking-wide text-school-muted"
      >
        Papan Jadwal
      </span>
      <button
        type="button"
        class="touch-target inline-flex items-center justify-center rounded-xl border-2 border-school-border/30 bg-school-bg p-2 text-school-ink hover:border-school-ink"
        :aria-expanded="isCollapsed ? 'false' : 'true'"
        :aria-label="isCollapsed ? 'Perlebar menu samping' : 'Kecilkan menu samping'"
        @click="isCollapsed = !isCollapsed"
      >
        <ChevronRight v-if="isCollapsed" class="h-5 w-5" aria-hidden="true" />
        <ChevronLeft v-else class="h-5 w-5" aria-hidden="true" />
      </button>
    </div>

    <nav class="flex-1 space-y-2 p-3" aria-label="Navigasi utama">
      <RouterLink
        v-for="item in visibleNavItems"
        :key="item.to"
        :to="item.to"
        :aria-label="item.label"
        :title="isCollapsed ? item.label : undefined"
        class="touch-target group flex items-center gap-3 rounded-xl border-2 px-3 py-3 text-base font-bold no-underline transition-colors"
        :class="
          isActiveRoute(item.to)
            ? 'border-school-ink bg-school-primary/45 text-school-ink'
            : 'border-transparent bg-transparent text-school-ink hover:border-school-border/40 hover:bg-school-bg'
        "
      >
        <component
          :is="item.icon"
          class="h-5 w-5 shrink-0 text-school-ink"
          aria-hidden="true"
        />
        <span v-if="!isCollapsed" class="flex-1 truncate">
          {{ item.label }}
        </span>
        <span
          v-if="!isCollapsed && item.done"
          class="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-school-ink/40 bg-school-secondary text-school-ink"
          aria-label="Selesai"
        >
          <Check class="h-4 w-4" aria-hidden="true" />
        </span>
      </RouterLink>
    </nav>

    <div
      v-if="!isCollapsed"
      class="m-3 rounded-2xl border-2 border-school-border/25 bg-school-bg p-4"
    >
      <p class="text-sm font-extrabold text-school-ink">
        Progres Hari Ini
      </p>
      <p class="mt-1 text-sm font-semibold text-school-muted">
        {{ completedCount }} dari {{ totalActivities }} kegiatan selesai
      </p>
      <div
        class="mt-2 h-3 w-full overflow-hidden rounded-full border border-school-ink/20 bg-school-surface"
        role="progressbar"
        :aria-valuenow="completedCount"
        aria-valuemin="0"
        :aria-valuemax="totalActivities"
        aria-label="Progres belajar hari ini"
      >
        <div
          class="h-full rounded-full bg-school-secondary"
          :style="{ width: `${progressPercent}%` }"
        ></div>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { computed, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import {
  Home,
  BookOpen,
  Smile,
  ListOrdered,
  Award,
  Check,
  ChevronLeft,
  ChevronRight
} from 'lucide-vue-next'
import { useProgress } from '@/composables/useProgress'
import { useAccessibility } from '@/composables/useAccessibility'

const route = useRoute()
const { completedActivities, completedCount, totalActivities, progressPercent } = useProgress()
const { settings } = useAccessibility()

const isCollapsed = ref(false)

const allNavItems = computed(() => [
  { to: '/', label: 'Beranda', icon: Home, done: false },
  { to: '/cerita', label: 'Baca Cerita', icon: BookOpen, done: completedActivities.value.story },
  { to: '/perasaan', label: 'Kartu Perasaan', icon: Smile, done: completedActivities.value.emotion },
  { to: '/antre', label: 'Latihan Antre', icon: ListOrdered, done: completedActivities.value.queue },
  { to: '/penghargaan', label: 'Penghargaan', icon: Award, done: false }
])

const visibleNavItems = computed(() => {
  if (settings.value.simpleNav) {
    return allNavItems.value.filter((item) => item.to === '/' || item.to === '/penghargaan')
  }
  return allNavItems.value
})

function isActiveRoute(path) {
  return route.path === path
}
</script>
