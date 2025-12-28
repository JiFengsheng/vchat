<template>
  <div class="w-full items-center">
    <div id="edit" class="w-full border border-gray-300 rounded-lg edit-area hover:border-pink-500
     transition-colors duration-200 shadow-sm p-1">
      <div v-if="imagePreview" class="mb-2 relative flex items-center">
        <span class="group">
          <img :src="imagePreview" alt="Preview" class="h-10 w-10 object-cover rounded" />
          <a-button type="text" size="small"
            class="absolute top-0 left-5 transform translate-x-2 -translate-y-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center p-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            @click="removeImagePreview" shape="circle">
            <template #icon>
              <CloseOutlined />
            </template>
          </a-button>
        </span>

      </div>
      <div class="mb-1">
        <a-textarea :disabled="disabled" v-model:value="value" placeholder="请输入内容" @keydown="handleKeydown"
          :auto-size="{ minRows: rows, maxRows: rows }" class="!border-none focus:!border-none focus:!shadow-none" />
      </div>
      <div class="flex justify-between items-center">
        <span>
          <input id="imageInput" type="file" accept="image/*" ref="fileInput" class="hidden"
            @change="handleImageUpload" />
          <a-button :disabled="disabled" shape="circle" class="flex items-center justify-center"
            @click="triggerFileInput">
            <template #icon>
              <AreaChartOutlined />
            </template>
          </a-button>
        </span>
        <span>
          <a-button type="primary" :disabled="disabled" shape="circle" class="flex items-center justify-center"
            @click="send">
            <template #icon>
              <SendOutlined style="padding-left: 1.5px;" />
            </template>
          </a-button>
        </span>
      </div>
    </div>


  </div>
</template>

<script setup lang="ts">
import {ref,onMounted} from 'vue'
import { CloseOutlined } from '@ant-design/icons-vue'


const value = defineModel<string>()
const rows = ref<number>(3)
const props = defineProps<{
  disabled?: boolean
}>()
const imagePreview = ref('')
let imageInput = document.getElementById('imageInput') as HTMLInputElement | null
let selectedImage:File | null = null
const getObjectUrl = (file:File) => {
      let url = null;
      if (URL.createObjectURL != undefined) {
        // basic
        url = URL.createObjectURL(file);
      } else if (window.webkitURL != undefined) {
        // webkit or chrome
        url = window.webkitURL.createObjectURL(file);
      } else if (window.URL != undefined) {
        // mozilla(firefox)
        url = window.URL.createObjectURL(file);
      }
      return url;
    }
const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Enter' && !e.shiftKey && value.value && value.value.trim() !== '') {
    e.preventDefault(); // 阻止默认的换行行为
    emit('send', value.value as string, imagePreview.value|| undefined);
    removeImagePreview()
  }
}

defineExpose({
  focus: () => {
    console.log("focus",focus)
    // 获取textarea元素并聚焦
    const textarea = document.querySelector('textarea') as HTMLTextAreaElement;
    if (textarea) {
      textarea.focus();
    }
  },
  select: () => {
    // 获取textarea元素并全选内容
    const textarea = document.querySelector('textarea') as HTMLTextAreaElement;
    if (textarea) {
      textarea.select();
    }
  },
  getValue: () => {
    return value.value || '';
  },
  setValue: (newValue: string) => {
    value.value = newValue;
  },
  resetValue: () => {
    value.value = ''
    removeImagePreview()
  },
  removeImagePreview: () => {
    removeImagePreview()
  }
})
const send = (e:any) => {
  console.log('e',e)
  console.log(value.value)
  if(value.value && value.value.trim() !== ''){
    emit('send',value.value as string, imagePreview.value|| undefined)
    removeImagePreview()
  }
}

const emit = defineEmits<{
  send: [value:string,imagePath?:string]
}>()

const fileInput = ref<HTMLInputElement|null>(null)

const triggerFileInput = () => {
  console.log("triggerFileInput...")
  if(!props.disabled){
    fileInput.value?.click()
  }
}
const handleImageUpload = (event: Event)=>{
  const target = event.target as HTMLInputElement
  if (target.files && target.files.length > 0){
    console.log(target.files[0])
    selectedImage = target.files[0]
    console.log("selectedImage",selectedImage)
    const reader = new FileReader()
    reader.onload = (e) => {
      console.log(e.target?.result)
      rows.value = 2
      imagePreview.value = e.target?.result as string
    }
    reader.readAsDataURL(selectedImage)
  }
}

const removeImagePreview = () => {
  console.log('removeImagePreview...')
  imagePreview.value = ''
  rows.value = 3
  selectedImage = null
  // 重置文件输入框的值
  if (fileInput.value) {
    fileInput.value.value = ''
  } else {
    // 如果 ref 未设置，尝试通过 ID 获取元素
    const imageInput = document.getElementById('imageInput') as HTMLInputElement | null
    if (imageInput) {
      imageInput.value = ''
    }
  }
}

onMounted(async () => {

  
})

</script>

<style scoped>
.edit-area:hover{
  border-color: var(--theme-primary-color);
}
</style>
