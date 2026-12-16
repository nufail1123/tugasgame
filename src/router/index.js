import { createRouter, createWebHistory } from 'vue-router'
import WorldView from '@/views/WorldView.vue'
import StoryView from '@/views/StoryView.vue'
import EmotionView from '@/views/EmotionView.vue'
import QueueGameView from '@/views/QueueGameView.vue'
import AchievementView from '@/views/AchievementView.vue'

const routes = [
  {
    path: '/',
    name: 'world',
    component: WorldView,
    meta: { title: 'Peta Sekolah – Teman Sekolah: Petualangan Bima' }
  },
  {
    path: '/cerita',
    name: 'story',
    component: StoryView,
    meta: { title: 'Ruang Cerita – Petualangan Bima' }
  },
  {
    path: '/perasaan',
    name: 'emotion',
    component: EmotionView,
    meta: { title: 'Taman Perasaan – Petualangan Bima' }
  },
  {
    path: '/antre',
    name: 'queue',
    component: QueueGameView,
    meta: { title: 'Area Antre – Petualangan Bima' }
  },
  {
    path: '/penghargaan',
    name: 'achievement',
    component: AchievementView,
    meta: { title: 'Ruang Penghargaan – Petualangan Bima' }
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
