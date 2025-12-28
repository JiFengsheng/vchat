import { Button } from 'ant-design-vue';
<template>
  <button class="shadow-sm inline-flex items-center justify-center
    disabled:opacity-50 disabled:pointer-events-none"
    :class="[colorClasses,sizeClasses]"
    :disabled="disabled || loading"

  >
    <Icon :icon="iconWithLoading" class="mr-2" v-if="iconWithLoading"></Icon>
    <slot></slot>
  </button>

</template>

<script setup lang="ts">
import { computed } from 'vue';

export type ButtonColor = 'pink' | 'purple' | 'blue' | 'green' | 'red';
export type ButtonSize = 'small' | 'medium' | 'large';
export interface ButtonProps {
  color?: ButtonColor;
  size?: ButtonSize;
  plain?:boolean;
  disabled?:boolean;
  loading?:boolean;
  iconName?:string;
}

defineOptions({
  name: 'VButton',
});

const props =withDefaults(defineProps<ButtonProps>(),{
  color: 'pink',
  size: 'medium',
  plain: false,
});
const colorVariants: Record<ButtonColor,any>= {
  'blue':{
    plain: 'bg-blue-50 text-blue-700 hover:bg-blue-700 border border-blue-700 hover:text-white',
    normal: 'bg-blue-700 text-white hover:bg-blue-700/90 border border-blue-700',
  },
  'green':{
    plain: 'bg-green-50 text-green-700 hover:bg-green-700 border border-green-700 hover:text-white',
    normal: 'bg-green-700 text-white hover:bg-green-700/90 border border-green-700',
  },
  'pink':{
    plain: 'bg-pink-50 text-[#ff17a9] hover:bg-[#ff17a9] border border-[#ff17a9] hover:text-white',
    normal: 'bg-[#ff17a9] text-white hover:bg-pink-500 border border-[#ff17a9]',
  },
  'purple':{
    plain: 'bg-purple-50 text-purple-700 hover:bg-purple-700 border border-purple-700 hover:text-white',
    normal: 'bg-purple-700 text-white hover:bg-purple-700/90 border border-purple-700',
  },
  'red':{
    plain: 'bg-red-50 text-red-700 hover:bg-red-700 border border-red-700 hover:text-white',
    normal: 'bg-red-700 text-white hover:bg-red-700/90 border border-red-700',
  },
}
const colorClasses = computed(()=>{
  if (props.plain){
    return colorVariants[props.color].plain;
  }else{
    return colorVariants[props.color].normal;
  }
})

const sizeClasses = computed(()=>{
  if(!props.size){
    return 'h-[32px] py-[8px] px-[15px] text-sm rounded-[4px]';
  }else{
    switch (props.size){
      case 'small':
        return 'h-[24px] py-[4px] px-[11px] text-sm rounded-[4px]';
      case 'large':
        return 'h-[40px] py-[12px] px-[19px] rounded-[4px] text-base';
      case 'medium':
        return 'h-[32px] py-[8px] px-[15px] text-sm rounded-[4px]';
      default:
        return 'h-[32px] py-[8px] px-[15px] text-[8px] rounded-[4px]';
    }
  }

})
const iconWithLoading = computed(()=>{
  if(props.loading){
    return 'line-md:loading-loop';
  }else{
    return props.iconName;
  }
})

</script>