<template>

  <div class="Conversation w-[100%] mx-auto h-full">

    <div class="conversation-header h-[5%] border-b border-gray-300 flex items-center px-3 justify-between shadow-md">
      <h3 class="font-semibold text-white">{{ conversation?.title }}</h3>
      <span class="text-sm text-white">{{dayjs(conversation?.createdAt).format('YYYY-MM-DD HH:mm:ss') }}</span>
    </div>
    <div class="w-full mx-auto h-[95%]">
      <div class="flex mx-auto h-[80%] overflow-y-auto pt-2 scrollbar-w-none" ref="scrollContainerRef">
        <MessageList :messages="filteredMessages" ref="messageListRef" />
      </div>
      <div class="w-[85%] flex mx-auto h-[20%] items-center">
        <MessageInput ref="messageInputRef" v-model="inputValue" @send="sendNewMessage"
          :disabled="messageStore.isMessageLoading" />
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref,watch,onMounted, computed,nextTick } from 'vue';
import { useRoute } from 'vue-router';
import MessageList from '../components/MessageList.vue';
import MessageInput from '../components/MessageInput.vue';
import { MessageInputInstance } from '../types';
import { MessageProps,ConversationProps, MessageStatus,MessageListInstance } from '../types';
import { db } from '../db';
import { useConversationStore } from '../stores/conversation';
import { useMessageStore } from '../stores/message';
import dayjs from 'dayjs';
import { UniversalChunkProps } from '../types';

const messageInputRef = ref<MessageInputInstance>()
const messageListRef = ref<MessageListInstance>()
const conversationStore = useConversationStore()
const messageStore = useMessageStore()
const route = useRoute();
const conversationId = ref(parseInt(route.params.id as string));
console.log('conversationId', conversationId.value);
// 确保只显示当前对话的消息，避免显示其他对话的消息
const filteredMessages = computed(() => {
  return messageStore.items.filter(message => message.conversationId === conversationId.value);
})
const sendedMessages = computed(() => filteredMessages.value
  .filter(message => message.status !== 'loading' && message.status !== 'error')
  .map(message => {
    return {
      role: message.type === 'question'?'user':'assistant',
      content: message.content,
      ...(message.imagePath && {imagePath: message.imagePath})
    }
  })
)
const sendNewMessage = async (question:string,content?:string) => {
  console.log('question',question)
  if(question){
    let copiedImagePath: string|undefined
    if(content){
      try{
        copiedImagePath = await window.electronAPI.copyImageToUserDir(content)
        console.log("copiedImagePath",copiedImagePath)
      }catch(error){
        console.error('Failed to copy image:',error)
      }
    }
    const date = new Date().toISOString()
    await messageStore.createMessage({
      content: question,
      conversationId: conversationId.value,
      createdAt: date,
      updatedAt: date,
      type: 'question',
      ...(copiedImagePath && {imagePath:copiedImagePath})
    })
    inputValue.value = ''
    await creatingInitialMessage()
  }
}
const conversation = computed(() => conversationStore.getConversationById(conversationId.value))
const initMessageId = parseInt(route.query.init as string)
const inputValue = ref('')
const creatingInitialMessage = async() => {
  const createdData: Omit<MessageProps,'id'> = {
    content: '',
    conversationId: conversationId.value,
    type: 'answer',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    status: 'loading'
  }
  const newMessageId = await messageStore.createMessage(createdData);
  console.log('Created initial message with ID:', newMessageId);
  // 创建新消息时使用平滑滚动
  await messageScrollToBottom(true)
  if(conversation.value){
    const provider = await db.providers.where({id:conversation.value.providerId}).first();
    if(provider){
      await window.electronAPI.startChat({
        messages: sendedMessages.value,
        providerName: provider.name,
        selectedModel: conversation.value.selectedModel,
        messageId: newMessageId
      });
    }
  }

}
// 滚动容器引用
const scrollContainerRef = ref<HTMLElement | null>(null);

const messageScrollToBottom = async (smooth = false) => {
  await nextTick()
  if (messageListRef.value && scrollContainerRef.value){
    const container = scrollContainerRef.value;
    // 使用 requestAnimationFrame 优化滚动性能
    requestAnimationFrame(() => {
      if (smooth) {
        container.scrollTo({
          top: container.scrollHeight,
          behavior: 'smooth'
        });
      } else {
        // 直接设置 scrollTop，避免动画导致的抖动
        container.scrollTop = container.scrollHeight;
      }
    });
  }
}
watch(
  () => route.params.id,
  async(newId) => {
    console.log('newId',newId)
    const newConversationId = parseInt(newId as string);
    // 先清空消息，避免显示旧对话的消息
    await messageStore.clearMessages();
    conversationId.value = newConversationId;
    // 然后加载新对话的消息
    await messageStore.fetchMessagesByConversation(conversationId.value)
    console.log('filteredMessages',filteredMessages)
    // 切换对话时使用平滑滚动
    await messageScrollToBottom(true)
    messageInputRef.value?.focus();
    messageInputRef.value?.resetValue();
  }
);
// 检查用户是否在底部附近（允许50px的误差）
const isNearBottom = (container: HTMLElement): boolean => {
  const threshold = 50;
  return container.scrollHeight - container.scrollTop - container.clientHeight < threshold;
};

// 使用节流来减少滚动频率
let scrollTimer: number | null = null;
const checkAndScrollToBottom = async() => {
  if(!messageListRef.value || !scrollContainerRef.value){
    return;
  }
  
  const container = scrollContainerRef.value;
  
  // 只在用户接近底部时才自动滚动
  if (!isNearBottom(container)) {
    return;
  }
  
  // 清除之前的定时器
  if (scrollTimer !== null) {
    cancelAnimationFrame(scrollTimer);
  }
  
  // 使用 requestAnimationFrame 节流
  scrollTimer = requestAnimationFrame(() => {
    // 直接设置 scrollTop，不使用 smooth 动画，避免抖动
    container.scrollTop = container.scrollHeight;
    scrollTimer = null;
  });
}
onMounted(async() => {
  await messageStore.fetchMessagesByConversation(conversationId.value)
  console.log('filteredMessages',filteredMessages)
  // 初始加载时使用平滑滚动
  await messageScrollToBottom(true)
  if (initMessageId) {
    await creatingInitialMessage();
  }
  // 为每个消息维护独立的 streamContent，避免不同消息之间的内容混乱
  const streamContentMap = new Map<number, string>();
  
  messageInputRef.value?.focus();
  messageInputRef.value?.resetValue();
  const getMessageStatus = (data: UniversalChunkProps): MessageStatus => {
    if(data.is_error){
      return 'error'
    }
    return data.is_end ? 'finished' : 'streaming'
  }
  window.electronAPI.opUpdatedMessage(async(streamData) => {
    // console.log('stream',streamData)
    const {messageId,data} = streamData
    
    // 获取当前消息，确保只更新当前对话的消息
    const currentMessage = messageStore.items.find(msg => msg.id === messageId);
    if (!currentMessage || currentMessage.conversationId !== conversationId.value) {
      // 如果不是当前对话的消息，忽略，避免显示其他对话的消息
      return;
    }
    
    // 为每个消息维护独立的 streamContent
    if (!streamContentMap.has(messageId)) {
      streamContentMap.set(messageId, '');
    }
    const currentContent = streamContentMap.get(messageId)!;
    streamContentMap.set(messageId, currentContent + data.result);

    const updatedData = {
      status: getMessageStatus(data),
      updatedAt: new Date().toISOString(),
      content: streamContentMap.get(messageId)!
    };
    messageStore.updateMessage(messageId, updatedData)
    // 使用 nextTick 确保 DOM 更新后再滚动
    await nextTick()
    // 只在流式输出时使用快速滚动（无动画），避免抖动
    await checkAndScrollToBottom()
    if(data.is_end){
      // 消息结束时清理对应的 streamContent
      streamContentMap.delete(messageId);
      messageInputRef.value?.resetValue();
      // 结束时使用平滑滚动
      await messageScrollToBottom(true)
    }
  })
})

</script>

<style scoped>
.conversation-header {
  background-color: var(--theme-primary-color);
}
</style>
