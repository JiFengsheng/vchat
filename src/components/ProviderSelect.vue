import { Select } from 'radix-vue';
<template>
  <div class="provider-select w-full">
    <SelectRoot v-model="currentModel">
      <SelectTrigger class="flex w-full items-center justify-between 
      rounded-md py-1.5 px-3 shadow-sm border outline-none data-[placeholder]:text-gray-400">
        <SelectValue placeholder="Select a model..." class="text-gray-600"></SelectValue>
        <Icon icon="radix-icons:chevron-down" class="h-5 w-5" />
      </SelectTrigger>
      <SelectPortal>
        <SelectContent class="bg-white rounded-md shadow-md z-[100] border">
          <SelectViewport class="p-2">
            <div v-for="(provider,i) in items">
              <SelectLabel class="flex items-center px-6 h-7 text-gray-500">
                <img :src="provider.avatar" :alt="provider.name" class="h-5 w-5 mr-2 rounded"></img>
                {{ provider.name }}
              </SelectLabel>
              <SelectGroup>
                <SelectItem v-for="(model,index) in provider.models" :key="index" :value="`${provider.id}|${model}`"
                class="outline-none rounded flex items-center h-7 px-6 relative
                text-gray-600 cursor-pointer data-[highlighted]:bg-pink-500 data-[highlighted]:text-white">
                  <SelectItemIndicator class="absolute left-2 w-7">
                    <Icon icon="radix-icons:check" />
                  </SelectItemIndicator>
                  <SelectItemText>{{ model }}</SelectItemText>
                </SelectItem>
              </SelectGroup>
              <SelectSeparator v-if="i != items.length - 1" class="h-[1px] my-2 bg-gray-200"/>
            </div>
            
            
          </SelectViewport>
        </SelectContent>
      </SelectPortal>
    </SelectRoot>

  </div>
</template>

<script lang="ts" setup>
import {
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectPortal,
  SelectRoot,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  SelectViewport
} from 'radix-vue'

import {ProviderProps} from "../types"
import { Icon } from '@iconify/vue';
defineProps<{
  items: ProviderProps[]
}>()

const currentModel = defineModel<string>()



</script>
