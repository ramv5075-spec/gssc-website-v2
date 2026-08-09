import Vue from 'vue'
import VueRouter from 'vue-router'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/HomeView.vue')
  },
  {
    path: '/memberships',
    name: 'Memberships',
    component: () => import('../views/MembershipView.vue')
  },
  {
    path: '/camps',
    name: 'Camps',
    component: () => import('../views/CampsView.vue')
  },
  {
    path: '/competitions',
    name: 'Competitions',
    component: () => import('../views/CompetitionsView.vue')
  },
  {
    path: '/calendar',
    name: 'Calendar',
    component: () => import('../views/ScheduleView.vue')
  },
  {
    path: '/faq',
    name: 'FAQ',
    component: () => import('../views/FAQ.vue')
  },
  {
    path: '/schedule',
    redirect: '/calendar'
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes,
  scrollBehavior() {
    return { x: 0, y: 0 }
  }
})

export default router
