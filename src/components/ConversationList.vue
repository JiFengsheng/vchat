<template>
  <div class="conversation-list">
    <div class="item group border-gray-300 border-t cursor-pointer p-2" :class="{
        'item-selected': store.selectedId === item.id,
        'item-normal': store.selectedId !== item.id
      }" v-for="item in items" :key="item.id" @contextmenu.prevent="handleContextMenu(item.id)">

      <a @click="goToConversation(item.id)">
        <div class="flex justify-between items-center text-sm leading-5 item-text" :class="{
          'text-white': store.selectedId === item.id,
          'text-gray-500': store.selectedId !== item.id
        }">
          <span>{{ item.selectedModel }}</span>
          <span>{{ dayjs(item.updatedAt).format('YYYY-MM-DD') }}</span>
        </div>
        <h2 class="font-semibold leading-6 item-title truncate" :class="{
          'text-white': store.selectedId === item.id,
          'text-gray-500': store.selectedId !== item.id
        }">{{item.title}}</h2>
      </a>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router';
import { ConversationProps } from '../types'
import {useConversationStore} from '../stores/conversation'
import dayjs from 'dayjs';

defineProps<{
  items: ConversationProps[]
}>()

const store = useConversationStore()
const router = useRouter();
const goToConversation = (id: number) => {
  router.push({ path: `/conversation/${id}` });
  store.selectedId = id
}

// 处理右键菜单
const handleContextMenu = async (conversationId: number) => {
  try {
    await window.electronAPI.showContextMenu(conversationId);
  } catch (error) {
    console.error('显示右键菜单失败:', error);
  }
}
</script>

<style scoped>
.item-normal {
  background-color: white;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.item-normal:hover {
  background-color: var(--theme-primary-color);
}

.item-normal:hover .item-text,
.item-normal:hover .item-title {
  color: white !important;
}

.item-selected {
  background-color: var(--theme-primary-color);
  transition: background-color 0.2s ease;
}

.item-selected .item-text,
.item-selected .item-title {
  color: white;
}
</style>
