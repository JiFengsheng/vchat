/** @type {import('tailwindcss').Config} */
ant_css = {
  // 动态映射 Ant Design CSS 变量
  colors: {
    // 主色调梯度（1-7 级）
    "ant-primary": {
      1: "var(--ant-primary-1, #e6f4ff)",
      2: "var(--ant-primary-2, #bae7ff)",
      3: "var(--ant-primary-3, #91d5ff)",
      4: "var(--ant-primary-4, #69c0ff)",
      5: "var(--ant-primary-5, #4096ff)", // 默认主色
      6: "var(--ant-primary-6, #1677ff)",
      7: "var(--ant-primary-7, #0958d9)",
    },
    // 成功色梯度
    "ant-success": {
      1: "var(--ant-success-1, #f6ffed)",
      2: "var(--ant-success-2, #d9f7be)",
      3: "var(--ant-success-3, #b7eb8f)",
      4: "var(--ant-success-4, #95de64)",
      5: "var(--ant-success-5, #73d13d)",
      6: "var(--ant-success-6, #52c41a)",
      7: "var(--ant-success-7, #389e0d)",
    },
    // 警告色梯度
    "ant-warning": {
      1: "var(--ant-warning-1, #fffbe6)",
      2: "var(--ant-warning-2, #fff1b8)",
      3: "var(--ant-warning-3, #ffe58f)",
      4: "var(--ant-warning-4, #ffd666)",
      5: "var(--ant-warning-5, #ffc53d)",
      6: "var(--ant-warning-6, #faad14)",
      7: "var(--ant-warning-7, #d48806)",
    },
    // 错误色梯度
    "ant-error": {
      1: "var(--ant-error-1, #fff2f0)",
      2: "var(--ant-error-2, #ffccc7)",
      3: "var(--ant-error-3, #ffa39e)",
      4: "var(--ant-error-4, #ff7875)",
      5: "var(--ant-error-5, #ff4d4f)",
      6: "var(--ant-error-6, #f5222d)",
      7: "var(--ant-error-7, #cf1322)",
    },
    // 中性色
    "ant-text": "var(--ant-text-color, rgba(0, 0, 0, 0.88))",
    "ant-text-secondary":
      "var(--ant-text-color-secondary, rgba(0, 0, 0, 0.65))",
    "ant-bg": "var(--ant-bg-color, #fff)",
    "ant-border": "var(--ant-border-color-base, #d9d9d9)",
    "ant-primary-color": "var(--ant-primary-color)",
    "ant-primary-color-hover": "var(--ant-primary-color-hover)",
    "ant-text-inverse": "var(--ant-text-color-inverse)",
  },
  // 其他变量（如间距、圆角）
  spacing: {
    "ant-spacing-xs": "var(--ant-spacing-xs, 4px)",
    "ant-spacing-sm": "var(--ant-spacing-sm, 8px)",
    "ant-spacing-md": "var(--ant-spacing-md, 16px)",
    "ant-spacing-lg": "var(--ant-spacing-lg, 24px)",
  },
  borderRadius: {
    "ant-radius-sm": "var(--ant-border-radius-sm, 2px)",
    "ant-radius-base": "var(--ant-border-radius-base, 4px)",
    "ant-radius-lg": "var(--ant-border-radius-lg, 8px)",
  },
  fontSize: {
    // 基础字体（动态绑定 Ant Design 变量）
    base: "var(--ant-font-size-base, 14px)",
    sm: "calc(var(--ant-font-size-base, 14px) * 0.875)", // 12.25px → 12px
    lg: "calc(var(--ant-font-size-base, 14px) * 1.125)", // 15.75px → 16px
    xl: "calc(var(--ant-font-size-base, 14px) * 1.25)", // 17.5px → 18px
    "2xl": "calc(var(--ant-font-size-base, 14px) * 1.5)", // 21px → 22px

    // 梯度色字体（直接映射 Ant Design 变量）
    "ant-primary": "var(--ant-primary-color, #1890ff)",
    "ant-success": "var(--ant-success-color, #52c41a)",
    "ant-warning": "var(--ant-warning-color, #faad14)",
    "ant-error": "var(--ant-error-color, #f5222d)",
  },
};
module.exports = {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  // corePlugins: {
  //   preflight: false, // 禁用默认样式重置
  // },
  theme: {
    extend: {},
  },
  plugins: [
    require('@tailwindcss/typography')
  ],
};
