import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import StoryView from '@/views/StoryView.vue'
import EmotionView from '@/views/EmotionView.vue'
import QueueGameView from '@/views/QueueGameView.vue'
import AchievementView from '@/views/AchievementView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: 'Beranda - Teman Sekolah' }
  },
  {
    path: '/cerita',
    name: 'story',
    component: StoryView,
    meta: { title: 'Buku Cerita Bima - Teman Sekolah' }
  },
  {
    path: '/perasaan',
    name: 'emotion',
    component: EmotionView,
    meta: { title: 'Kartu Perasaan - Teman Sekolah' }
  },
  {
    path: '/antre',
    name: 'queue',
    component: QueueGameView,
    meta: { title: 'Latihan Antre - Teman Sekolah' }
  },
  {
    path: '/penghargaan',
    name: 'achievement',
    component: AchievementView,
    meta: { title: 'Rangkuman & Penghargaan - Teman Sekolah' }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.afterEach((to) => {
  if (typeof document !== 'undefined' && to.meta?.title) {
    document.title = to.meta.title
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel()
    } catch {
      // Abaikan jika browser membatasi
    }
  }
})

export default router
