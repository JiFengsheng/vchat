<template>
  <div class="w-[80%] mx-auto h-full">
    <div class="flex items-center h-[80%]">
      <ProviderSelect :items="providers" v-model="currentProvider" />
    </div>
    <div class="flex items-center h-[20%]">
      <MessageInput v-model="value" @send="createConversation" :disabled="currentProvider===''"/>
    </div>

  </div>
</template>

<script setup lang="ts">
import {ref,onMounted,computed} from 'vue'
import { useRouter } from 'vue-router';
import ProviderSelect from '../components/ProviderSelect.vue';
import MessageInput from '../components/MessageInput.vue';
const currentProvider = ref('')
const value = ref('')
import { ProviderProps } from '../types';
const providers = ref<ProviderProps[]>([]);
import { db } from '../db';
import { useConversationStore } from '../stores/conversation';
import { useMessageStore } from '../stores/message';
const conversationStore = useConversationStore()
const messageStore = useMessageStore()
const router = useRouter();
onMounted(async() => {
  providers.value = await db.providers.toArray();
})
const modelInfo = computed(()=>{
  const [providerId,selectedModel] = currentProvider.value.split('|');
  return {
    providerId: parseInt(providerId),
    selectedModel
  }
})
const createConversation = async (question:string,content?:string) => {
  console.log('Question:', question);
  // Here you can add logic to create a new conversation in the database
  const {providerId,selectedModel} = modelInfo.value;
  console.log('Using providerId:', providerId, 'and model:', selectedModel);
  let copiedImagePath: string|undefined
  if(content){
    try{
      copiedImagePath = await window.electronAPI.copyImageToUserDir(content)
      console.log("copiedImagePath",copiedImagePath)
    }catch(error){
      console.error('Failed to copy image:',error)
    }
  }
  const currentDate = new Date().toISOString();
  const conversationId = await conversationStore.createConversation({
    title: question,
    providerId,
    selectedModel,
    createdAt: currentDate,
    updatedAt: currentDate,
  });
  const newMessageId = await messageStore.createMessage({
    content: question,
    conversationId,
    createdAt: currentDate,
    updatedAt: currentDate,
    type: "question",
    ...(copiedImagePath && {imagePath:copiedImagePath})
  })
  router.push(`/conversation/${conversationId}?init=${newMessageId}`);
}

</script>

<style scoped></style>