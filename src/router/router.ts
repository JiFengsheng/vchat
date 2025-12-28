
import {createRouter,createMemoryHistory} from 'vue-router'
import {useConversationStore} from '../stores/conversation'

export const routes = [
  {
    path: '/',
    component: () => import('../views/Home.vue')
  },
  {
    path: '/home',
    component: () => import('../views/Home.vue')
  },
  {
    path: '/conversation',
    component: () => import('../views/Conversation.vue')
  },
  {
    path: '/conversation/:id',
    component: () => import('../views/Conversation.vue')
  },
  {
    path: '/settings',
    component: () => import('../views/Settings.vue')
  }
]


export const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

router.beforeEach((to,from)=>{
  const store = useConversationStore()
  console.log('path',to.path)
  if(!to.path.startsWith('/conversation/')){
    store.selectedId = -1
  }
})

