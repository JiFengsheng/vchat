import { CreateChatProps, OnUpdatedCallback } from "./src/types";

export interface AppConfig {
  language: string;
  fontSize: number;
  themeColor: string;
}

export interface ModelProviderConfig {
  apiKey: string;
  baseURL: string;
}

export interface ModelConfig {
  qianfan: ModelProviderConfig;
  dashscope: ModelProviderConfig;
  deepseek: ModelProviderConfig;
}

export interface IElectronAPI {
  startChat: (data: CreateChatProps) => void;
  opUpdatedMessage: (callback: OnUpdatedCallback) => any;
  copyImageToUserDir: (content: string) => Promise<string>;
  getAppConfig: () => Promise<AppConfig>;
  saveAppConfig: (config: AppConfig) => Promise<{ success: boolean; error?: string }>;
  getModelConfig: () => Promise<ModelConfig>;
  saveModelConfig: (config: ModelConfig) => Promise<{ success: boolean; error?: string }>;
  updateMenu: (language?: string) => Promise<{ success: boolean }>;
  onMenuNewConversation: (callback: () => void) => void;
  onMenuOpenSettings: (callback: () => void) => void;
  onDeleteConversation: (callback: (conversationId: number) => void) => void;
  showContextMenu: (conversationId: number) => Promise<{ success: boolean }>;
}

declare global {
  interface Window {
    electronAPI: IElectronAPI;
  }
}
