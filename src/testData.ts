
import {ConversationProps, MessageProps} from './types'
import { ProviderProps } from './types';

export const messages: MessageProps[] = [
  {
    id: 1,
    content: '什么是光合作用？',
    type: 'question',
    conversationId: 1,
    createdAt: '2024-07-03',
    updatedAt: '2024-07-03'
  },
  {
    id: 2,
    content: '光合作用是植物、藻类和某些细菌利用阳光将二氧化碳和水转化为葡萄糖和氧气的过程。这一过程不仅为植物提供了能量来源，还释放出氧气，维持了地球大气的平衡。',
    type: 'answer',
    conversationId: 1,
    status: 'finished',
    createdAt: '2024-07-03',
    updatedAt: '2024-07-03'
  },
  {
    id: 3,
    content: '什么是光合作用？',
    type: 'question',
    conversationId: 1,
    createdAt: '2024-07-03',
    updatedAt: '2024-07-03'
  },
  {
    id: 4,
    content: '光合作用是植物、藻类和某些细菌利用阳光将二氧化碳和水转化为葡萄糖和氧气的过程。这一过程不仅为植物提供了能量来源，还释放出氧气，维持了地球大气的平衡。',
    type: 'answer',
    conversationId: 1,
    status: 'loading',
    createdAt: '2024-07-03',
    updatedAt: '2024-07-03'
  },
  {
    id: 5,
    content: '你好，什么是光合作用？',
    type: 'question',
    conversationId: 2,
    createdAt: '2024-07-03',
    updatedAt: '2024-07-03'
  },
  {
    id: 6,
    content: '光合作用是植物、藻类和某些细菌利用阳光将二氧化碳和水转化为葡萄糖和氧气的过程。这一过程不仅为植物提供了能量来源，还释放出氧气，维持了地球大气的平衡。',
    type: 'answer',
    conversationId: 2,
    status: 'finished',
    createdAt: '2024-07-03',
    updatedAt: '2024-07-03'
  },
  {
    id: 7,
    content: '什么是光合作用？',
    type: 'question',
    conversationId: 2,
    createdAt: '2024-07-03',
    updatedAt: '2024-07-03'
  },
  {
    id: 8,
    content: '光合作用是植物、藻类和某些细菌利用阳光将二氧化碳和水转化为葡萄糖和氧气的过程。这一过程不仅为植物提供了能量来源，还释放出氧气，维持了地球大气的平衡。',
    type: 'answer',
    conversationId: 2,
    status: 'loading',
    createdAt: '2024-07-03',
    updatedAt: '2024-07-03'
  },
]


export const providers: ProviderProps[] = [
  {     
    id: 1,
    name: 'qianfan',
    title: '百度千帆',
    desc: '文心一言 百度出品的大模型',
    models: ['ernie-speed-pro-128k', 'ernie-speed-8k', 'ernie-speed-128k'],
    avatar: 'https://aip-static.cdn.bcebos.com/landing/product/ernie-bote321e5.png',
    createdAt: '2024-07-03',
    updatedAt: '2024-07-03'
  },
  {     
    id: 2,
    name: 'dashscope', 
    title: '阿里灵积',
    desc: '通义千问',
    // https://help.aliyun.com/zh/dashscope/developer-reference/api-details?spm=a2c4g.11186623.0.0.5bf41507xgULX5#b148acc634pfc
    models: ['qwen-turbo', 'qwen-plus', 'qwen-max', 'qwen3-vl-plus'],
    avatar: 'https://qph.cf2.poecdn.net/main-thumb-pb-4160791-200-qlqunomdvkyitpedtghnhsgjlutapgfl.jpeg',
    createdAt: '2024-07-03',
    updatedAt: '2024-07-03'
  },
  {     
    id: 3,
    name: 'deepseek', 
    title: 'DeepSeek',
    desc: 'DeepSeek',
    // https://api-docs.deepseek.com/zh-cn/
    models: ['deepseek-chat'],
    avatar: 'https://qph.cf2.poecdn.net/main-thumb-pb-4981273-200-phhqenmywlkiybehuaqvsxpfekviajex.jpeg',
    createdAt: '2024-12-27',
    updatedAt: '2024-12-27'
  }
]


export const conversations: ConversationProps[] = [
  { id: 1, selectedModel: 'gpt-3.5-turbo',title:'Conversation 1',createdAt: '2024-07-03',updatedAt: '2024-07-03',providerId:1 },
  { id: 2, selectedModel: 'gpt-4' ,title:'Conversation 2',createdAt: '2024-07-03',updatedAt: '2024-07-03',providerId:2 },
  { id: 3, selectedModel: 'gpt-3.5-turbo',title:'Conversation 1 aaaaaaaaaaaa',createdAt: '2024-07-03',updatedAt: '2024-07-03',providerId:1 },
  { id: 4, selectedModel: 'gpt-4' ,title:'Conversation 2 hhahahahaha',createdAt: '2024-07-03',updatedAt: '2024-07-03',providerId:2 },
  { id: 5, selectedModel: 'gpt-3.5-turbo',title:'Conversation 1',createdAt: '2024-07-03',updatedAt: '2024-07-03',providerId:1 },
  // { id: 6, selectedModel: 'gpt-4' ,title:'Conversation 2',createdAt: '2024-07-03',updatedAt: '2024-07-03',providerId:2 },
  // { id: 7, selectedModel: 'gpt-3.5-turbo',title:'Conversation 1',createdAt: '2024-07-03',updatedAt: '2024-07-03',providerId:1 },
  // { id: 8, selectedModel: 'gpt-4' ,title:'Conversation 2',createdAt: '2024-07-03',updatedAt: '2024-07-03',providerId:2 },
  // { id: 9, selectedModel: 'gpt-3.5-turbo',title:'Conversation 1',createdAt: '2024-07-03',updatedAt: '2024-07-03',providerId:1 },
  // { id: 10, selectedModel: 'gpt-4' ,title:'Conversation 2',createdAt: '2024-07-03',updatedAt: '2024-07-03',providerId:2 },
];

