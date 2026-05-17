# 天气查询应用 - 技术设计文档

## 1. 技术栈
- 框架：React + TypeScript + Vite
- 样式：Tailwind CSS
- API：OpenWeatherMap One Call API 3.0
- 存储：LocalStorage
- 构建：Vite 构建优化

## 2. 项目结构
src/
├── api/
│ ├── index.ts # API 入口
│ ├── weather.ts # 天气 API 封装
│ └── config.ts # API 配置（baseURL、API Key）
├── components/
│ ├── SearchBar.tsx # 搜索框
│ ├── CurrentWeather.tsx # 当前天气卡片
│ ├── Forecast.tsx # 天气预报
│ ├── Favorites.tsx # 收藏城市列表
│ ├── Loading.tsx # 加载动画
│ └── ErrorToast.tsx # 错误提示
├── hooks/
│ ├── useWeather.ts # 天气查询逻辑
│ ├── useLocation.ts # 定位逻辑
│ └── useFavorites.ts # 收藏逻辑
├── types/
│ └── index.ts # 类型定义
├── utils/
│ ├── format.ts # 数据格式化
│ └── error.ts # 错误处理
├── App.tsx
└── main.tsx

## 3. 数据模型
```typescript
interface Weather {
  city: string;
  country: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  condition: string;
  icon: string;
  aqi?: number;
  uvIndex?: number;
  sunrise: number;
  sunset: number;
}

interface Forecast {
  date: string;
  tempMin: number;
  tempMax: number;
  condition: string;
  icon: string;
  precipitation?: number;
}

interface City {
  id: string;
  name: string;
  lat: number;
  lon: number;
}
```
## 4. 核心模块设计
### 4.1 API 封装模块
统一配置 API 基础 URL、API Key（从 .env.local 读取）
getCurrentWeather(city: string)：按城市名查询当前天气
getForecast(city: string)：获取未来天气预报
getWeatherByCoords(lat: number, lon: number)：按经纬度查询天气
统一错误处理：网络错误、404、API Key 无效、配额超限
### 4.2 定位模块
使用 navigator.geolocation.getCurrentPosition 获取用户位置
权限拒绝 / 获取失败时，降级为手动输入城市
定位成功后，调用经纬度天气接口
### 4.3 收藏模块
收藏城市列表存在 localStorage 中
支持添加 / 删除收藏
点击收藏城市，直接查询天气
限制收藏城市数量（如最多 10 个）
### 4.4 UI 渲染模块
当前天气卡片：核心数据展示、天气图标
小时 / 天预报列表：横向滚动布局
加载状态：骨架屏或加载动画
错误状态：友好提示与重试按钮
### 4.5 用户体验优化
查询过程显示加载动画
错误提示：找不到城市、API 调用失败、网络错误
支持深色/浅色主题切换（可选）
## 5. 环境变量配置
.env.local 文件：
plaintext
VITE_OPENWEATHER_API_KEY=your_api_key_here
VITE_API_BASE_URL=https://api.openweathermap.org/data/3.0
.gitignore 中包含 .env.local，避免提交到 Git
### 6. 错误与异常处理
API 请求失败：重试机制（最多 3 次）
网络错误：提示用户检查网络
城市不存在：提示 “未找到该城市，请检查名称”
API Key 无效 / 配额超限：提示 “服务暂时不可用，请稍后再试”
## 7. 部署与优化
构建优化：Tree Shaking、代码分割
静态资源 CDN 加速
部署至 Vercel / Netlify / GitHub Pages