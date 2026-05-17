# 🚀 部署指南 - GitHub Pages

本项目使用 GitHub Actions 自动部署到 GitHub Pages。

## 📋 部署前准备

### 1. 创建 GitHub 仓库

如果你还没有创建 GitHub 仓库，执行以下步骤：

```bash
# 初始化 Git 仓库
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit"

# 在 GitHub 创建仓库后，添加远程地址
git remote add origin https://github.com/你的用户名/weather-app.git

# 推送代码
git branch -M main
git push -u origin main
```

### 2. 配置 API Key 密钥

**重要**：API Key 不能直接写在代码中，需要通过 GitHub Secrets 安全存储。

1. 访问你的 GitHub 仓库
2. 点击 **Settings** → **Secrets and variables** → **Actions**
3. 点击 **New repository secret**
4. Name: `VITE_OPENWEATHER_API_KEY`
5. Secret: 你的 OpenWeatherMap API Key
6. 点击 **Add secret**

### 3. 启用 GitHub Pages

1. 访问你的 GitHub 仓库
2. 点击 **Settings**
3. 左侧菜单找到 **Pages**
4. **Source** 选择 **GitHub Actions**
5. 保存设置

## 🎯 自动部署

每次你向 `main` 分支推送代码时，GitHub Actions 会自动：

1. ✅ 拉取代友库代码
2. ✅ 安装依赖
3. ✅ 使用你的 API Key 构建项目
4. ✅ 部署到 GitHub Pages

部署完成后，你可以在：
- **Settings** → **Pages** 查看部署的 URL
- **Actions** 查看构建日志

## 🌐 访问你的网站

部署成功后，你的天气应用将通过以下 URL 访问：
```
https://你的用户名.github.io/weather-app/
```

## 🔧 手动触发部署

如果自动部署失败或需要手动触发：

1. 访问仓库的 **Actions** 页面
2. 选择 **Deploy to GitHub Pages** workflow
3. 点击 **Run workflow**
4. 选择 `main` 分支并运行

## ⚠️ 注意事项

### API Key 安全
- ✅ API Key 存储在 GitHub Secrets（安全）
- ✅ `.env.local` 已添加到 `.gitignore`（不会上传）
- ❌ 不要将真实的 API Key 提交到代码中

### 构建时间
- 首次部署可能需要 2-3 分钟
- 后续部署通常在 1 分钟内完成

### 自定义域名（可选）

如果你想使用自定义域名：

1. 在 **Settings** → **Pages** 中添加自定义域名
2. 在你的域名 DNS 设置中添加 CNAME 记录指向 `你的用户名.github.io`
3. 等待 DNS 传播（可能需要几分钟到48小时）

## 🐛 常见问题

### 构建失败
- 检查 **Actions** 页面的构建日志
- 确保 API Key 已正确配置在 Secrets 中
- 检查是否有 TypeScript 编译错误

### 页面空白
- 确保 `vite.config.ts` 中 `base: './'` 配置正确
- 检查浏览器控制台是否有资源加载错误

### API 不工作
- 确保 GitHub Secrets 中的 API Key 有效
- 检查 API Key 是否有请求次数限制

## 📝 更新 API Key

如果需要更新 API Key：

1. 访问 **Settings** → **Secrets and variables** → **Actions**
2. 点击 `VITE_OPENWEATHER_API_KEY` 旁边的 ✏️
3. 更新为新的 API Key
4. 下次部署时会自动使用新的 Key

## 🎉 部署成功

恭喜！你的天气应用现在已经在互联网上运行了！分享给你的朋友们吧！

---

**提示**：由于使用了免费 API Key（OpenWeatherMap），每分钟最多60次请求，对于个人使用完全足够。
