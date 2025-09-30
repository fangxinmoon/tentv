# 电视网站配置指南

## 快速配置步骤

### 1. 配置直播链接

1. 复制 `.env.example` 文件为 `.env.local`：
   ```bash
   cp .env.example .env.local
   ```

2. 编辑 `.env.local` 文件，将直播链接占位符替换为实际地址：
   ```env
   # 将这些占位符替换为您的实际直播链接
   NEXT_PUBLIC_LIVE_LINK_CHANNEL_1=https://live.example.com/channel1/playlist.m3u8
   NEXT_PUBLIC_LIVE_LINK_CHANNEL_2=https://live.example.com/channel2/playlist.m3u8
   NEXT_PUBLIC_LIVE_LINK_CHANNEL_3=https://live.example.com/channel3/playlist.m3u8
   ```

### 2. 配置节目单数据同步

#### 方法一：使用在线表格API
1. 在 `.env.local` 中配置API端点：
   ```env
   NEXT_PUBLIC_EPG_API_ENDPOINT=https://your-api-server.com/api/epg
   ```

2. 确保您的API返回以下格式的JSON数据：
   ```json
   {
     "programs": [
       {
         "time": "06:00",
         "title": "早间新闻",
         "description": "今日要闻播报",
         "isLive": false
       },
       {
         "time": "14:00",
         "title": "午间直播",
         "description": "实时节目",
         "isLive": true
       }
     ]
   }
   ```

#### 方法二：直接修改代码中的默认数据
如果不使用外部API，可以直接修改 `app/page.tsx` 文件中的 `generate24HourEPG` 函数来更新节目单数据。

### 3. 部署和运行

1. 安装依赖：
   ```bash
   npm install
   # 或
   pnpm install
   ```

2. 开发模式运行：
   ```bash
   npm run dev
   # 或
   pnpm dev
   ```

3. 生产构建：
   ```bash
   npm run build
   npm start
   # 或
   pnpm build
   pnpm start
   ```

## 详细配置说明

### 直播链接格式支持

支持以下直播流格式：
- **HLS (.m3u8)**: `https://example.com/stream.m3u8`
- **DASH (.mpd)**: `https://example.com/stream.mpd`
- **RTMP**: `rtmp://example.com/live/stream`
- **HTTP直播**: `https://example.com/live/stream`

### 节目单API规范

#### 请求格式
```
GET /api/epg?channel={channelId}&date={YYYY-MM-DD}
```

#### 请求参数
- `channel`: 频道ID (1, 2, 3)
- `date`: 日期，格式为 YYYY-MM-DD

#### 响应格式
```json
{
  "success": true,
  "programs": [
    {
      "time": "HH:MM",           // 24小时制时间
      "title": "节目标题",        // 节目名称
      "description": "节目描述",   // 节目简介（可选）
      "isLive": false            // 是否正在直播（可选）
    }
  ]
}
```

### 频道信息自定义

在 `app/page.tsx` 中修改 `CHANNELS` 数组来自定义频道信息：

```typescript
const CHANNELS = [
  { id: 1, name: "您的频道一", number: "Ch. 01" },
  { id: 2, name: "您的频道二", number: "Ch. 02" },
  { id: 3, name: "您的频道三", number: "Ch. 03" },
]
```

## 同步节目单数据的方法

### 方法1：Google Sheets + API
1. 创建Google Sheets表格
2. 使用Google Apps Script创建API端点
3. 配置CORS和认证
4. 将API地址配置到环境变量

### 方法2：Airtable
1. 创建Airtable数据库
2. 使用Airtable API
3. 配置API密钥和表格ID

### 方法3：自建数据库
1. 创建MySQL/PostgreSQL数据库
2. 建立EPG数据表
3. 创建REST API接口
4. 配置数据同步脚本

### 方法4：定时更新静态数据
1. 创建定时任务（cron job）
2. 从数据源获取最新节目单
3. 更新代码中的默认数据
4. 重新部署应用

## 安全注意事项

1. **环境变量安全**：
   - 不要将 `.env.local` 文件提交到版本控制
   - 生产环境使用服务器环境变量

2. **API安全**：
   - 为节目单API配置适当的CORS策略
   - 考虑添加API密钥认证

3. **直播链接保护**：
   - 使用CDN和防盗链机制
   - 考虑添加访问令牌

## 故障排除

### 直播无法播放
1. 检查直播链接是否有效
2. 确认浏览器支持视频格式
3. 检查网络连接和防火墙设置

### 节目单不显示
1. 检查API端点配置
2. 查看浏览器控制台错误信息
3. 验证API返回数据格式

### 样式显示异常
1. 清除浏览器缓存
2. 检查CSS文件是否正确加载
3. 验证Tailwind CSS配置

## 技术支持

如需更多帮助，请检查：
1. 浏览器开发者工具的控制台错误
2. 网络请求是否成功
3. 环境变量是否正确配置