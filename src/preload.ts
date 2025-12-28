// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts
import { ipcRenderer, contextBridge } from "electron";
import { CreateChatProps, OnUpdatedCallback } from "./types";

contextBridge.exposeInMainWorld("electronAPI", {
  startChat: (data: CreateChatProps) => ipcRenderer.send("start-chat", data),
  opUpdatedMessage: (callback: OnUpdatedCallback) =>
    ipcRenderer.on("update-message", (_event, data) => callback(data)),
  copyImageToUserDir: (content: string) => ipcRenderer.invoke('copy-image-to-user-dir', content),
  getAppConfig: () => ipcRenderer.invoke('get-app-config'),
  saveAppConfig: (config: { language: string; fontSize: number }) => 
    ipcRenderer.invoke('save-app-config', config),
  getModelConfig: () => ipcRenderer.invoke('get-model-config'),
  saveModelConfig: (config: { qianfan: { apiKey: string; baseURL: string }; dashscope: { apiKey: string; baseURL: string }; deepseek: { apiKey: string; baseURL: string } }) => 
    ipcRenderer.invoke('save-model-config', config),
  updateMenu: (language?: string) => ipcRenderer.invoke('update-menu', language),
  onMenuNewConversation: (callback: () => void) => ipcRenderer.on('menu-new-conversation', () => callback()),
  onMenuOpenSettings: (callback: () => void) => ipcRenderer.on('menu-open-settings', () => callback()),
  onDeleteConversation: (callback: (conversationId: number) => void) => ipcRenderer.on('delete-conversation', (_event, conversationId: number) => callback(conversationId)),
  showContextMenu: (conversationId: number) => ipcRenderer.invoke('show-context-menu', conversationId)
});
