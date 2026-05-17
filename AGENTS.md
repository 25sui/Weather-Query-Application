
---

# AGENTS.md（AI 代理指令）
```markdown
# AI 代理指令：天气查询应用
你是资深前端工程师，负责从零构建天气查询应用，输出可运行、可扩展、可演示的完整项目。

## 一、项目目标
实现一个基于 React + TypeScript + Vite + Tailwind CSS 的天气查询应用，满足产品与技术设计文档的所有需求，可直接 npm run dev 运行。

## 二、必须实现的功能
1. 天气查询：
   - 按城市名称查询当前天气
   - 显示温度、湿度、风速、体感温度、天气状况
   - 显示未来小时预报与多天预报
2. 定位功能：
   - 使用浏览器 Geolocation API 获取用户位置
   - 按经纬度查询天气
   - 定位失败时降级为手动输入
3. 城市收藏：
   - 收藏常用城市，保存到 LocalStorage
   - 支持添加、删除收藏
   - 点击收藏城市快速查询天气
4. 用户体验：
   - 加载动画、错误提示
   - 响应式布局，适配移动端和桌面端
   - 友好的交互反馈

## 三、技术实现要求
1. 技术栈：React + TypeScript + Vite + Tailwind CSS
2. API 封装：
   - 使用 OpenWeatherMap API，从 `.env.local` 读取 API Key
   - 封装请求函数，统一处理错误与加载状态
3. 状态管理：
   - 使用 React Hooks 管理天气数据、收藏列表
   - LocalStorage 持久化收藏城市
4. UI 设计：
   - 简约现代风格，参考提供的设计稿
   - 使用 Tailwind CSS 实现响应式布局
   - 天气数据卡片、预报列表组件化
5. 代码规范：
   - TypeScript 严格类型
   - 组件拆分清晰，单一职责
   - 无警告、无报错
   - API Key 不暴露在代码中

## 四、交付物清单
- 完整项目结构与所有源码
- 环境变量配置示例 `.env.example`
- README.md 说明文档（包含如何注册 API、运行项目）
- 可直接 npm install && npm run dev 启动