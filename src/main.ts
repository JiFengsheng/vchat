import { app, BrowserWindow, protocol } from "electron";
import path from "path";
import started from "electron-squirrel-startup";
import "dotenv/config";
import fs from "fs/promises";
import { languageType } from "./types";
import { Base64Utils } from "./utils/base64";
import { ConfigManager } from "./config/ConfigManager";
import { ModelConfigManager } from "./config/ModelConfigManager";
import { createMenu } from "./menu/menu";
import { registerIpcHandlers } from "./ipc/handlers";

if (started) {
  app.quit();
}

app.whenReady().then(async () => {
  console.log("App is ready, registering custom protocols...");

  try {
    protocol.handle("custom-file", async (request) => {
      console.log("Custom-file protocol called:", request.url);
      const filePath = Base64Utils.decode(
        request.url.slice("custom-file://".length)
      );
      console.log("File path to read:", filePath);

      try {
        const data = (await fs.readFile(filePath)).toString();
        console.log("File read successfully, size:", data.length);
        // console.log('data',data)

        let mimeType = "application/octet-stream"; // default
        const arr = data.split(";");
        mimeType = arr[0].slice("data:".length);
        console.log("mimeType", mimeType);

        return new Response(Base64Utils.dataUrlToBinary(data) as any, {
          status: 200,
          headers: {
            "Content-Type": mimeType,
            "Access-Control-Allow-Origin": "*",
          },
        });
      } catch (error) {
        console.error("Error reading file:", error);
        return new Response("File not found", { status: 404 });
      }
    });
    console.log("Custom-file protocol registered successfully");
  } catch (error) {
    console.error("Failed to register custom-file protocol:", error);
  }

  // Create window after protocol is registered
  createWindow();
});

// 当前语言状态
const currentLanguage = { value: undefined as languageType | undefined };

const createWindow = async () => {
  // 初始化配置管理器
  const configManager = ConfigManager.getInstance();
  await configManager.initialize();

  // 初始化模型配置管理器
  const modelConfigManager = ModelConfigManager.getInstance();
  await modelConfigManager.initialize();
  // 隐藏菜单栏
  // Menu.setApplicationMenu(null);

  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      nodeIntegration: false,
      contextIsolation: true,
      // Enable web security but allow our custom protocol
      webSecurity: true,
      // Enable support for custom protocols
      allowRunningInsecureContent: false,
    },
  });
  await createMenu(mainWindow);
  
  // 注册所有 IPC handlers
  registerIpcHandlers(mainWindow, currentLanguage);

  // and load the index.html of the app.
  if (!mainWindow || mainWindow.isDestroyed()) {
    console.error("Window not available");
    return;
  }
  
  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(
      path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`)
    );
  }

  // Open the DevTools.
  if(!app.isPackaged){
    mainWindow.webContents.openDevTools();
  }
};



app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("activate", async () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    await createWindow();
  }
});
