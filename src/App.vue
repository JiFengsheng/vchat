<template>
  <a-config-provider :theme="currentTheme">
    <div class="flex items-center justify-between h-screen app-root" :style="{ '--theme-primary-color': themeColor }">
      <div class="w-[300px]  h-full border-r border-pink-300" style="background-color: var(--ant-primary-1);">
        <!-- <a-button >Click</a-button> -->
        <div class="h-[92%] overflow-y-auto scrollbar-w-none">
          <ConversationList :items="items" />

        </div>
        <div class="h-[8%] grid grid-cols-2 gap-2 p-2">
          <RouterLink to="/home" class="w-full">
            <a-button type="primary" class="w-full !flex !items-center !justify-center">
              <template #icon>
                <Icon icon="radix-icons:chat-bubble" class="text-base mr-1"></Icon>
              </template>
              <span class="ml-1">{{ $t('app.newChat') }}</span>
            </a-button>
          </RouterLink>

          <RouterLink to="/settings" class="w-full">
            <a-button class="w-full !flex !items-center !justify-center">
              <template #icon>
                <Icon icon="radix-icons:gear" class="text-base mr-1"></Icon>
              </template>
              <span class="ml-1">{{ $t('app.appSettings') }}</span>
            </a-button>
          </RouterLink>

        </div>
      </div>
      <div class="h-full flex-1 flex items-center">
        <!-- <CustomButton color="pink" plain size="medium" >Hello here</CustomButton> -->
        <RouterView />
      </div>
    </div>

  </a-config-provider>

</template>

<script setup lang="ts">
import {computed, ref} from 'vue'
import ConversationList from './components/ConversationList.vue';
import { Icon } from '@iconify/vue';
import { providers } from './testData';
import CustomButton from './components/CustomButton.vue';
import { theme } from 'ant-design-vue';
import { onMounted } from 'vue';
import { db,initProviders } from './db';
import { ConversationProps } from './types';
import {useConversationStore} from './stores/conversation'
import { useRouter } from 'vue-router'
const router = useRouter()
const conversationStore = useConversationStore()
const items = computed(()=>conversationStore.items)

// 主题模式：'light' | 'dark'
const themeMode = ref<'light' | 'dark'>('light')

// 主题颜色
const themeColor = ref('#ff17a9')

// 计算主题配置
const currentTheme = computed(() => ({
  cssVar: true,
  hashed: false,
  algorithm: themeMode.value === 'dark' ? theme.darkAlgorithm : theme.defaultAlgorithm,
  token: {
    colorPrimary: themeColor.value,
  },
}))
// 加载应用配置
const loadAppConfig = async () => {
  try {
    const config = await window.electronAPI.getAppConfig();
    themeColor.value = config.themeColor || '#ff17a9';
  } catch (error) {
    console.error('加载应用配置失败:', error);
  }
};

// 监听主题颜色变化事件
const handleThemeColorChange = (event: CustomEvent) => {
  themeColor.value = event.detail.color;
};
// 监听菜单事件
window.electronAPI.onMenuNewConversation(() => {
  router.push('/')
})

window.electronAPI.onMenuOpenSettings(() => {
  router.push('/settings')
})

// 监听删除对话事件
window.electronAPI.onDeleteConversation((conversationId: number) => {
  handleDeleteConversation(conversationId);
})

// 处理删除对话
const handleDeleteConversation = async (conversationId: number) => {
  try {
    // 如果删除的是当前选中的对话，先跳转到首页
    if (conversationStore.selectedId === conversationId) {
      router.push('/');
    }
    // 删除对话
    await conversationStore.deleteConversation(conversationId);
  } catch (error) {
    console.error('删除对话失败:', error);
  }
}
onMounted(async() => {
  console.log('App.vue mounted');
  // 加载应用配置
  await loadAppConfig();
  
  // 监听主题颜色变化
  window.addEventListener('theme-color-change', handleThemeColorChange as EventListener);
  
  // const insertId = await db.providers.add(providers[0]);
  // let items = await db.providers.toArray();
  // console.log('Providers from DB:', items);
  // items = await db.providers.where({id:1}).toArray();
  // console.log('Provider with id=1:', items);
  // const updatedItem = await db.providers.update(1, {desc:'updated desc'})
  // const deleteditem = await db.providers.delete(1);
  await initProviders();
  await conversationStore.fetchConversations()
});




</script>

<style scoped></style>