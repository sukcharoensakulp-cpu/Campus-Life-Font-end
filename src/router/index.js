import { createRouter, createWebHistory } from 'vue-router'
import StartView from '@/views/StartView.vue'
import HowToPlayView from '@/views/HowToPlayView.vue'
import CharacterSelectView from '@/views/CharacterSelectView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'start', component: StartView },
    { path: '/how-to-play', name: 'how-to-play', component: HowToPlayView },
    { path: '/characters', name: 'characters', component: CharacterSelectView },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ]
})

export default router
