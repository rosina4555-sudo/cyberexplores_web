import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: () => import('../views/HomeView.vue') },
    { path: '/article/:slug', name: 'article', component: () => import('../views/ArticleView.vue') },
    { path: '/category/:slug', name: 'category', component: () => import('../views/CategoryView.vue') },
    { path: '/search', name: 'search', component: () => import('../views/SearchView.vue') },
    {
      path: '/admin',
      component: () => import('../views/admin/AdminLayout.vue'),
      children: [
        { path: '', name: 'admin-dashboard', component: () => import('../views/admin/AdminDashboard.vue') },
        { path: 'articles', name: 'admin-articles', component: () => import('../views/admin/AdminArticles.vue') },
        { path: 'compose', name: 'admin-compose', component: () => import('../views/admin/AdminCompose.vue') },
        { path: 'subscribers', name: 'admin-subscribers', component: () => import('../views/admin/AdminSubscribers.vue') },
      ],
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: 96 }
    return { top: 0 }
  },
})

export default router
