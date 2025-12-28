import { BaseProvider } from "./BaseProvider";
import { OpenAIProvider } from "./OpenAiProvider";
import { ModelConfigManager } from "../config/ModelConfigManager";
import { ConfigManager } from "../config/ConfigManager";
import zh from '../locales/zh';
import en from '../locales/en';

type MessageSchema = typeof zh;
const messages: Record<string, MessageSchema> = {
  en,
  zh
};

// 创建一个翻译函数（类似 menu.ts 中的方式）
const createTranslator = async () => {
  const config = await ConfigManager.getInstance().load();
  return (key: string, params?: Record<string, string>) => {
    const keys = key.split('.');
    let result: unknown = messages[config.language];
    for (const k of keys) {
      if (result && typeof result === 'object' && k in result) {
        result = (result as Record<string, unknown>)[k];
      } else {
        result = undefined;
        break;
      }
    }
    if (!result || typeof result !== 'string') {
      // 如果找不到翻译，返回 key
      return key;
    }
    // 处理参数替换
    if (params) {
      return result.replace(/\{(\w+)\}/g, (match, paramKey) => {
        return params[paramKey] || match;
      });
    }
    return result;
  };
};

export async function createProvider(providerName: string): Promise<BaseProvider> {
  const t = await createTranslator();
  const modelConfigManager = ModelConfigManager.getInstance();
  const modelConfig = await modelConfigManager.load();
  switch (providerName) {
    case 'qianfan':
      if (!modelConfig.qianfan.apiKey || !modelConfig.qianfan.baseURL) {
        throw new Error(t('common.qianfanApiKeyOrBaseURLNotSet'));
      }
      return new OpenAIProvider(modelConfig.qianfan.apiKey, modelConfig.qianfan.baseURL);
    case 'dashscope':
      if (!modelConfig.dashscope.apiKey || !modelConfig.dashscope.baseURL) {
        throw new Error(t('common.dashscopeApiKeyOrBaseURLNotSet'));
      }
      return new OpenAIProvider(modelConfig.dashscope.apiKey, modelConfig.dashscope.baseURL);
    case 'deepseek':
      if (!modelConfig.deepseek.apiKey || !modelConfig.deepseek.baseURL) {
        throw new Error(t('common.deepseekApiKeyOrBaseURLNotSet'));
      }
      return new OpenAIProvider(modelConfig.deepseek.apiKey, modelConfig.deepseek.baseURL);
    default:
      throw new Error(t('common.unspportedProviderName', { providerName }));
  }
}