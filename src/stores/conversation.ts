import { defineStore } from "pinia";
import { db } from "../db";
import { ConversationProps } from "../types";

export interface ConversationStore {
  items: ConversationProps[];
  selectedId:number;
}

export const useConversationStore = defineStore("conversation", {
  state: (): ConversationStore => {
    return {
      items: [],
      selectedId: -1
    };
  },
  actions: {
    async fetchConversations() {
      const items = await db.conversations.toArray()
      this.items = items
    },
    async createConversation(createdData: Omit<ConversationProps,'id'>){
      const newCId = await db.conversations.add(createdData)
      this.items.push({
        id: newCId,
        ...createdData
      })
      return newCId;
    },
    async deleteConversation(conversationId: number) {
      // 删除相关的消息
      await db.messages.where({ conversationId }).delete();
      // 从数据库中删除对话
      await db.conversations.delete(conversationId);
      // 从 store 中移除
      const index = this.items.findIndex(item => item.id === conversationId);
      if (index !== -1) {
        this.items.splice(index, 1);
      }
      // 如果删除的是当前选中的对话，重置选中状态
      if (this.selectedId === conversationId) {
        this.selectedId = -1;
      }
    }
  },
  getters: {
    totalNumber: (state) => state.items.length,
    getConversationById: (state) => (id:number) => {
      return state.items.find(item => item.id === id)
    }
  }
});
