<template>
  <nav
    v-if="!settings.focusMode"
    class="fixed inset-x-0 bottom-0 z-30 border-t-2 border-school-border/30 bg-school-surface px-2 py-1.5 md:hidden"
    aria-label="Navigasi bawah seluler"
  >
    <div class="mx-auto flex max-w-lg items-center justify-around gap-1">
      <RouterLink
        v-for="item in visibleNavItems"
        :key="item.to"
        :to="item.to"
        class="touch-target flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl border-2 px-1 py-1.5 text-xs font-bold no-underline"
        :class="
          route.path === item.to
            ? 'border-school-ink bg-school-primary/45 text-school-ink'
            : 'border-transparent text-school-muted hover:bg-school-bg hover:text-school-ink'
        "
      >
        <component :is="item.icon" class="h-5 w-5 shrink-0" aria-hidden="true" />
        <span class="truncate">{{ item.label }}</span>
      </RouterLink>
    </div>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Home, BookOpen, Smile, ListOrdered, Award } from 'lucide-vue-next'
import { useAccessibility } from '@/composables/useAccessibility'

const route = useRoute()
const { settings } = useAccessibility()

const items = [
  { to: '/', label: 'Beranda', icon: Home },
  { to: '/cerita', label: 'Cerita', icon: BookOpen },
  { to: '/perasaan', label: 'Emosi', icon: Smile },
  { to: '/antre', label: 'Antre', icon: ListOrdered },
  { to: '/penghargaan', label: 'Bintang', icon: Award }
]

const visibleNavItems = computed(() => {
  if (settings.value.simpleNav) {
    return items.filter((item) => item.to === '/' || item.to === '/penghargaan')
  }
  return items
})
</script>
