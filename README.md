# TenTV - 互联网电视网站

一个现代化的响应式电视网站，支持3个频道的直播观看和24小时节目单查看。

## 🚀 快速开始

### 1. 安装依赖
```bash
npm install
# 或
pnpm install
```

### 2. 配置环境变量
```bash
# 复制环境变量模板
cp .env.example .env.local

# 编辑 .env.local 文件，配置您的直播链接
```

### 3. 运行项目
```bash
npm run dev
# 或
pnpm dev
```

访问 http://localhost:3000 查看网站。

## ⚙️ 配置直播链接

编辑 `.env.local` 文件：

```env
# 将这些占位符替换为您的实际直播链接
NEXT_PUBLIC_LIVE_LINK_CHANNEL_1=https://your-stream.com/channel1.m3u8
NEXT_PUBLIC_LIVE_LINK_CHANNEL_2=https://your-stream.com/channel2.m3u8
NEXT_PUBLIC_LIVE_LINK_CHANNEL_3=https://your-stream.com/channel3.m3u8
```

支持的直播格式：
- HLS (.m3u8)
- DASH (.mpd) 
- RTMP
- HTTP直播流

## 📺 节目单数据同步

### 方法1：使用Google Sheets（推荐）

1. **创建Google Sheets表格**
   - 创建3个工作表：`Channel1`, `Channel2`, `Channel3`
   - 每个工作表包含列：`Date`, `Time`, `Title`, `Description`, `IsLive`

2. **设置Google Apps Script**
   - 访问 [script.google.com](https://script.google.com)
   - 创建新项目，复制 `api-example/google-sheets-integration.js` 中的代码
   - 替换 `YOUR_GOOGLE_SHEETS_ID_HERE` 为您的表格ID
   - 部署为Web应用

3. **配置API端点**
   ```env
   NEXT_PUBLIC_EPG_API_ENDPOINT=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
   ```

### 方法2：自建API服务器

参考 `api-example/epg-api.js` 创建您自己的API服务器。

### 方法3：直接修改代码

如果不需要动态数据，可以直接修改 `app/page.tsx` 中的 `generate24HourEPG` 函数。

## 📊 Google Sheets 表格结构

| Date       | Time  | Title      | Description        | IsLive |
|------------|-------|------------|--------------------|--------|
| 2024-03-15 | 06:00 | 早间新闻   | 今日要闻播报       | FALSE  |
| 2024-03-15 | 07:00 | 晨间娱乐   | 轻松娱乐节目       | FALSE  |
| 2024-03-15 | 14:00 | 午间直播   | 实时节目           | TRUE   |

## 🎨 自定义频道信息

在 `app/page.tsx` 中修改 `CHANNELS` 数组：

```typescript
const CHANNELS = [
  { id: 1, name: "您的频道一", number: "Ch. 01" },
  { id: 2, name: "您的频道二", number: "Ch. 02" },
  { id: 3, name: "您的频道三", number: "Ch. 03" },
]
```

## 🔧 API接口规范

### 请求格式
```
GET /api/epg?channel={channelId}&date={YYYY-MM-DD}
```

### 响应格式
```json
{
  "success": true,
  "programs": [
    {
      "time": "06:00",
      "title": "节目标题",
      "description": "节目描述",
      "isLive": false
    }
  ]
}
```

## 🚀 部署

### Vercel部署（推荐）
```bash
npm run build
# 推送到GitHub后在Vercel中导入项目
```

### 其他平台
- **Netlify**: 支持Next.js部署
- **自建服务器**: 使用 `npm run build && npm start`

## 📱 功能特性

- ✅ 响应式设计，完美适配移动端
- ✅ 3个电视频道直播
- ✅ 24小时节目单查看
- ✅ 交互式日历选择
- ✅ 实时观看人数显示
- ✅ 滚动新闻播报
- ✅ 现代化UI设计
- ✅ 支持多种直播格式
- ✅ 灵活的数据源配置

## 🛠️ 技术栈

- **框架**: Next.js 14
- **样式**: Tailwind CSS
- **UI组件**: Radix UI
- **图标**: Lucide React
- **字体**: Geist Sans & Mono
- **部署**: Vercel

## 📝 更新日志

### v1.0.0
- ✅ 初始版本发布
- ✅ 3频道直播功能
- ✅ 节目单查看
- ✅ 响应式设计
- ✅ Google Sheets集成

## 🤝 技术支持

如需帮助，请查看：
1. `CONFIG.md` - 详细配置指南
2. `api-example/` - API集成示例
3. 浏览器开发者工具控制台

## 📄 许可证

MIT License