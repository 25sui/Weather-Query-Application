# 天气查询应用 🌤️

一款基于 React + TypeScript + Vite + Tailwind CSS 的天气查询应用，支持自动定位、城市收藏、实时天气查询和天气预报。

## ✨ 功能特性

- 🔍 **城市搜索** - 支持按城市名称查询天气
- 📍 **自动定位** - 使用浏览器定位功能获取当前位置天气
- ⭐ **城市收藏** - 收藏常用城市，方便快速查询
- 📅 **天气预报** - 提供小时预报和7天预报
- 🌈 **动态背景** - 根据天气状况自动变换背景
- 📱 **响应式设计** - 完美适配手机、平板和桌面端
- 🌙 **现代UI** - 玻璃拟态设计，简洁美观
- 👆 **滑动手势** - 支持左右滑动切换页面

## 🚀 快速开始

### 1. 克隆项目

```bash
git clone <your-repo-url>
cd weather-app
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置 API Key

本项目使用 [OpenWeatherMap](https://openweathermap.org/api) API。

1. 访问 [OpenWeatherMap](https://openweathermap.org/api) 注册账号
2. 获取免费的 API Key
3. 创建 `.env.local` 文件（项目根目录）：
   ```env
   VITE_OPENWEATHER_API_KEY=your_api_key_here
   VITE_API_BASE_URL=https://api.openweathermap.org/data/2.5
   ```

或者直接复制 `.env.example` 文件：
```bash
cp .env.example .env.local
```

### 4. 启动开发服务器

```bash
npm run dev
```

应用将在 http://localhost:5173 启动。

### 5. 构建生产版本

```bash
npm run build
```

构建产物将在 `dist/` 目录生成。

## 🌐 部署到 GitHub Pages

### 方法一：使用 GitHub Actions（推荐）✅

项目已配置 GitHub Actions workflow，push 到 main 分支会自动部署。

#### 详细步骤：

1. **创建 GitHub 仓库**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/你的用户名/weather-app.git
   git branch -M main
   git push -u origin main
   ```

2. **配置 API Key（重要！）**
   - 访问仓库 → Settings → Secrets and variables → Actions
   - 点击 "New repository secret"
   - Name: `VITE_OPENWEATHER_API_KEY`
   - Secret: 你的 OpenWeatherMap API Key
   - 点击 "Add secret"

3. **启用 GitHub Pages**
   - Settings → Pages
   - Source: 选择 **GitHub Actions**
   - 保存

4. **推送代码自动部署**
   - 每次 push 到 main 分支都会自动部署
   - 访问 Actions 查看部署进度

📖 **详细部署指南**: [查看 DEPLOY.md](DEPLOY.md)

### 方法二：手动部署

```bash
npm run build
npx gh-pages -d dist
```

## 🛠️ 技术栈

- **框架**: React 18
- **语言**: TypeScript
- **构建工具**: Vite 6
- **样式**: Tailwind CSS 3
- **API**: OpenWeatherMap
- **存储**: LocalStorage
- **部署**: GitHub Actions

## 📁 项目结构

```
weather-app/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions 自动部署配置
├── src/
│   ├── api/                    # API 封装
│   │   ├── index.ts
│   │   ├── weather.ts
│   │   └── config.ts
│   ├── components/             # UI 组件
│   │   ├── SearchBar.tsx
│   │   ├── CurrentWeather.tsx
│   │   ├── Forecast.tsx
│   │   ├── DetailData.tsx
│   │   ├── Favorites.tsx
│   │   ├── Loading.tsx
│   │   └── ErrorToast.tsx
│   ├── hooks/                  # 自定义 Hooks
│   │   ├── useWeather.ts
│   │   ├── useLocation.ts
│   │   └── useFavorites.ts
│   ├── types/                 # TypeScript 类型
│   │   └── index.ts
│   ├── utils/                 # 工具函数
│   │   ├── format.ts
│   │   └── error.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
├── .env.example
├── DEPLOY.md                  # 部署指南
└── README.md
```

## 🎨 设计特点

- **玻璃拟态效果**: 使用 backdrop-blur 和半透明背景
- **动态渐变背景**: 根据天气状况自动变换
- **平滑动画**: 所有交互都有流畅的过渡效果
- **响应式布局**: 移动优先设计，适配各种屏幕
- **三页滑动**: 当前天气、预报、详细数据，支持滑动手势

## 📝 使用说明

1. **搜索天气**: 在搜索框输入城市名称，按回车或点击"查询"按钮
2. **定位天气**: 点击右上角的 📍 按钮获取当前位置天气
3. **收藏城市**: 点击星标按钮收藏当前城市（最多10个）
4. **删除收藏**: 鼠标悬停在收藏城市上，点击 × 按钮删除
5. **切换页面**: 点击底部指示器或左右滑动切换页面

## ⚠️ 注意事项

- 请确保在 `.env.local` 中配置有效的 API Key
- 定位功能需要浏览器授权
- 免费 API Key 有调用次数限制（60次/分钟）
- 部署时需要在 GitHub Secrets 中配置 API Key

## 📜 许可证

MIT License

## 🙏 致谢

- [OpenWeatherMap](https://openweathermap.org/) - 天气数据来源
- [Tailwind CSS](https://tailwindcss.com/) - 美观的样式框架
- [Vite](https://vitejs.dev/) - 快速的构建工具
- [GitHub Actions](https://github.com/features/actions) - 自动化部署
