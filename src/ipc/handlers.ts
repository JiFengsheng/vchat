import { app, BrowserWindow, ipcMain } from "electron";
import path from "path";
import fs from "fs/promises";
import { CreateChatProps, languageType } from "../types";
import { generateUUID } from "../utils/uuid";
import { createProvider } from "../providers/createProvider";
import { ConfigManager } from "../config/ConfigManager";
import { ModelConfigManager } from "../config/ModelConfigManager";
import type { AppConfig, ModelConfig } from "../../interface";
import { updateMenu, createContextMenu } from "../menu/menu";

/**
 * 注册所有 IPC handlers
 * @param mainWindow 主窗口实例
 * @param currentLanguage 当前语言（引用，用于更新）
 */
export function registerIpcHandlers(
  mainWindow: BrowserWindow,
  currentLanguage: { value: languageType | undefined }
) {
  // 更新菜单的 IPC handler
  ipcMain.handle("update-menu", async (event, language?: string) => {
    console.log("update-menu called, mainWindow:", mainWindow ? "exists" : "null", "language:", language);
    if (!mainWindow || mainWindow.isDestroyed()) {
      console.error("Window not available for menu update");
      return { success: false, error: "Window not available" };
    }
    console.log("Updating menu with language:", language || "from config");
    await updateMenu(mainWindow, language);
    currentLanguage.value = language as languageType | undefined;
    await createContextMenu(mainWindow, undefined, currentLanguage.value);
    console.log("Menu updated successfully");
    return { success: true };
  });

  // 显示上下文菜单的 IPC handler
  ipcMain.handle("show-context-menu", async (event, conversationId: number) => {
    if (!mainWindow || mainWindow.isDestroyed()) {
      console.error("Window not available for context menu");
      return { success: false, error: "Window not available" };
    }
    await createContextMenu(mainWindow, conversationId, currentLanguage.value);
    return { success: true };
  });

  // 复制图片到用户目录
  ipcMain.handle("copy-image-to-user-dir", async (event, content: string) => {
    const userDataPath = app.getPath("userData");
    const imagesDir = path.join(userDataPath, "images");
    await fs.mkdir(imagesDir, { recursive: true });
    const fileName = generateUUID();
    const destPath = path.join(imagesDir, fileName);
    console.log("destPath", destPath);
    await fs.writeFile(destPath, content);
    return destPath;
  });

  // 读取应用配置
  ipcMain.handle("get-app-config", async () => {
    const configManager = ConfigManager.getInstance();
    try {
      return await configManager.load();
    } catch (error) {
      // 如果加载失败，返回默认配置
      console.error("加载配置失败，使用默认配置:", error);
      return configManager.getDefaultConfig();
    }
  });

  // 保存应用配置
  ipcMain.handle("save-app-config", async (event, config) => {
    const configManager = ConfigManager.getInstance();
    // 确保配置对象是可序列化的纯对象
    const cleanConfig: AppConfig = {
      language: String(config?.language || "zh"),
      fontSize: Number(config?.fontSize || 14),
      themeColor: String(config?.themeColor || "#ff17a9"),
    };
    // 检查语言是否改变
    const currentConfig = await configManager.load();
    const languageChanged = currentConfig.language !== cleanConfig.language;
    
    const updateConfig = await configManager.save(cleanConfig);
    
    // 如果语言改变，更新菜单
    if (languageChanged) {
      if (!mainWindow || mainWindow.isDestroyed()) {
        console.error("Window not available for menu update");
      } else {
        await updateMenu(mainWindow);
      }
    }
    
    return updateConfig;
  });

  // 读取模型配置
  ipcMain.handle("get-model-config", async () => {
    const modelConfigManager = ModelConfigManager.getInstance();
    try {
      return await modelConfigManager.load();
    } catch (error) {
      // 如果加载失败，返回默认配置
      console.error("加载模型配置失败，使用默认配置:", error);
      return modelConfigManager.getDefaultConfig();
    }
  });

  // 保存模型配置
  ipcMain.handle("save-model-config", async (event, config) => {
    const modelConfigManager = ModelConfigManager.getInstance();
    // 确保配置对象是可序列化的纯对象
    const cleanConfig: ModelConfig = {
      qianfan: {
        apiKey: String(config?.qianfan?.apiKey || ""),
        baseURL: String(config?.qianfan?.baseURL || "https://qianfan.baidubce.com/v2/"),
      },
      dashscope: {
        apiKey: String(config?.dashscope?.apiKey || ""),
        baseURL: String(config?.dashscope?.baseURL || "https://dashscope.aliyuncs.com/compatible-mode/v1"),
      },
      deepseek: {
        apiKey: String(config?.deepseek?.apiKey || ""),
        baseURL: String(config?.deepseek?.baseURL || "https://api.deepseek.com"),
      },
    };
    return await modelConfigManager.save(cleanConfig);
  });

  // 开始聊天
  ipcMain.on("start-chat", async (event, data: CreateChatProps) => {
    console.log("Received start-chat event with data:", data);

    const { providerName, messages, messageId, selectedModel } = data;
    try {
      const provider = await createProvider(providerName);
      const stream = await provider?.chat(messages, selectedModel);
      for await (const chunk of stream) {
        // console.log('the chunk',chunk)
        const content = {
          messageId,
          data: chunk,
        };
        if (mainWindow && !mainWindow.isDestroyed()) {
          mainWindow.webContents.send("update-message", content);
        }
      }
    } catch (error) {
      console.error("Failed to start chat:", error);
      const errorContent = {
        messageId,
        data: {
          is_end: true,
          is_error: true,
          result: error instanceof Error ? error.message : "与AI服务通信时发生错误",
        },
      };
      if (mainWindow && !mainWindow.isDestroyed()) {
        mainWindow.webContents.send("update-message", errorContent);
      }
    }
  });
}

