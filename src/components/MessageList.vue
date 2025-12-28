<template>
  <div class="message-list w-[85%] mx-auto" ref="_ref">
    <div class="message-item mb-3" v-for="message in messages" :key="message.id"
      v-memo="[message.id, message.content, message.status]">
      <!-- {{ message }} -->
      <div class="flex" :class="{'justify-end': message.type === 'question'}">
        <div>
          <div class="text-sm text-gray-500 mb-2" :class="{'text-right': message.type === 'question'}">
            {{ dayjs(message.createdAt).format('YYYY-MM-DD HH:mm:ss') }}
          </div>
          <div class="message-question text-white p-2 rounded-md" v-if="message.type === 'question'">
            <img v-if="message.imagePath" :src="`custom-file://${Base64Utils.encode(message.imagePath)}`"
              alt="MessageImage" class="h-24 w-24 object-cover rounded block">
            <span>{{ message.content }}</span>
          </div>
          <div :class="{'message-answer-error': message.status === 'error'}"
            class="message-answer bg-gray-100 text-white p-2 rounded-md overflow-x-auto" v-else>
            <template v-if="message.status === 'loading'">
              <Icon icon="eos-icons:three-dots-loading"></Icon>
            </template>
            <template v-else-if="message.status === 'error'">
              <div class="text-black">
                {{ message.content }}
              </div>
            </template>
            <div v-else
              class="prose prose-slate prose-headings:my-2 prose-li:my-0 prose-ul:my-1 prose-p:my-1 prose-pre:p-1 message-content">
              <VueMarkdown :source="message.content" :plugins="plugins" />
              <!-- {{ message.content }} -->
            </div>
          </div>
        </div>


      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {watch,ref} from 'vue'
import { MessageProps } from "../types"
import dayjs from 'dayjs'
import VueMarkdown from 'vue-markdown-render';
import markdownItHighlightjs from 'markdown-it-highlightjs'
import { Base64Utils } from '../utils/base64';

defineProps<{
  messages: MessageProps[]
}>()
const plugins = [markdownItHighlightjs]
const _ref = ref<HTMLDivElement>()

defineExpose({
  ref: _ref
})


</script>

<style scoped>
.message-question {
  background-color: var(--theme-primary-color);
}

.message-answer-error {
  background-color: var(--theme-error-color);
}

/* 优化渲染性能，减少布局抖动 */
.message-item {
  contain: layout style paint;
}

.message-content {
  will-change: contents;
  /* 使用 transform 来优化渲染，而不是直接改变布局 */
  transform: translateZ(0);
}
</style>