/**
 * This file will automatically be loaded by vite and run in the "renderer" context.
 * To learn more about the differences between the "main" and the "renderer" context in
 * Electron, visit:
 *
 * https://electronjs.org/docs/tutorial/process-model
 *
 * By default, Node.js integration in this file is disabled. When enabling Node.js integration
 * in a renderer process, please be aware of potential security implications. You can read
 * more about security risks here:
 *
 * https://electronjs.org/docs/tutorial/security
 *
 * To enable Node.js integration in this file, open up `main.ts` and enable the `nodeIntegration`
 * flag:
 *
 * ```
 *  // Create the browser window.
 *  mainWindow = new BrowserWindow({
 *    width: 800,
 *    height: 600,
 *    webPreferences: {
 *      nodeIntegration: true
 *    }
 *  });
 * ```
 */
import {createApp} from 'vue'
import {createPinia} from 'pinia'
import Antd, { Button, message } from 'ant-design-vue';
import App from './App.vue'
import 'ant-design-vue/dist/reset.css';
import './index.css';
import {Icon} from '@iconify/vue'
import {createRouter,createMemoryHistory} from 'vue-router'
import './assets/styles/main.css'
import * as Icons from "@ant-design/icons-vue";
import { routes,router } from './router/router';
import 'highlight.js/styles/github-dark.min.css'
import { i18n, setLocale } from './i18n';


console.log(
  '👋 This message is being logged by "renderer.ts", included via Vite',
);
const app = createApp(App);
app.use(Antd);
app.use(i18n);

import type { Component } from 'vue'


const IconData: Record<string, Component> = Icons
console.log('IconData', IconData)
Object.keys(IconData).forEach((key: string) => {
    app.component(key, IconData[key]);
})
app.component('Icon', Icon);


app.use(router);

const pinia = createPinia()
app.use(pinia)

// 初始化时从配置加载语言
async function initLanguage() {
  try {
    const config = await window.electronAPI.getAppConfig();
    const locale = config.language as 'zh' | 'en';
    setLocale(locale);
  } catch (error) {
    console.error('Failed to load language config:', error);
    // 使用默认语言
    setLocale('zh');
  }
}

// 初始化语言后再挂载应用
initLanguage().then(() => {
  app.mount('#app');
});
// app.config.globalProperties.$message = message;