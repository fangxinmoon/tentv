// 节目单API示例 - 可以部署到Vercel、Netlify等平台
// 或者作为Express.js服务器运行

// 示例数据 - 实际使用时应该从数据库或外部API获取
const EPG_DATA = {
  1: { // 频道1
    "2024-03-15": [
      { time: "06:00", title: "早间新闻", description: "今日要闻播报", isLive: false },
      { time: "07:00", title: "晨间娱乐", description: "轻松娱乐节目", isLive: false },
      { time: "08:00", title: "生活资讯", description: "实用生活小贴士", isLive: false },
      // ... 更多节目
    ],
    "2024-03-16": [
      { time: "06:00", title: "周末早新闻", description: "周末新闻摘要", isLive: false },
      // ... 更多节目
    ]
  },
  2: { // 频道2
    "2024-03-15": [
      { time: "06:00", title: "经典电影", description: "怀旧经典电影", isLive: false },
      { time: "08:00", title: "动作大片", description: "精彩动作电影", isLive: false },
      // ... 更多节目
    ]
  },
  3: { // 频道3
    "2024-03-15": [
      { time: "06:00", title: "晨间快报", description: "最新新闻资讯", isLive: false },
      { time: "07:00", title: "财经早班车", description: "财经新闻分析", isLive: false },
      // ... 更多节目
    ]
  }
}

// Vercel/Netlify Functions 格式
export default function handler(req, res) {
  // 设置CORS头
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    res.status(200).end()
    return
  }

  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' })
    return
  }

  const { channel, date } = req.query

  // 验证参数
  if (!channel || !date) {
    res.status(400).json({ 
      error: 'Missing required parameters: channel and date' 
    })
    return
  }

  const channelId = parseInt(channel)
  if (![1, 2, 3].includes(channelId)) {
    res.status(400).json({ 
      error: 'Invalid channel ID. Must be 1, 2, or 3' 
    })
    return
  }

  // 验证日期格式
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/
  if (!dateRegex.test(date)) {
    res.status(400).json({ 
      error: 'Invalid date format. Use YYYY-MM-DD' 
    })
    return
  }

  // 获取节目单数据
  const channelData = EPG_DATA[channelId]
  const programs = channelData?.[date] || []

  // 如果没有指定日期的数据，返回默认数据
  if (programs.length === 0) {
    const defaultPrograms = generateDefaultEPG(channelId)
    res.json({
      success: true,
      channel: channelId,
      date: date,
      programs: defaultPrograms,
      message: 'Using default EPG data'
    })
    return
  }

  res.json({
    success: true,
    channel: channelId,
    date: date,
    programs: programs
  })
}

// 生成默认节目单的函数
function generateDefaultEPG(channelId) {
  const defaultPrograms = {
    1: [
      { time: "06:00", title: "早间新闻", description: "今日要闻播报", isLive: false },
      { time: "07:00", title: "晨间娱乐", description: "轻松娱乐节目", isLive: false },
      { time: "08:00", title: "生活资讯", description: "实用生活小贴士", isLive: false },
      { time: "12:00", title: "午间新闻", description: "中午新闻播报", isLive: false },
      { time: "18:00", title: "晚间新闻", description: "今日新闻总结", isLive: false },
      { time: "20:00", title: "黄金剧场", description: "精品电视剧", isLive: false },
    ],
    2: [
      { time: "06:00", title: "经典电影", description: "怀旧经典电影", isLive: false },
      { time: "08:00", title: "动作大片", description: "精彩动作电影", isLive: false },
      { time: "12:00", title: "喜剧时光", description: "轻松喜剧电影", isLive: false },
      { time: "18:00", title: "家庭电影", description: "合家欢电影", isLive: false },
      { time: "20:00", title: "首映大片", description: "最新热映电影", isLive: false },
    ],
    3: [
      { time: "06:00", title: "晨间快报", description: "最新新闻资讯", isLive: false },
      { time: "07:00", title: "财经早班车", description: "财经新闻分析", isLive: false },
      { time: "12:00", title: "午间直播", description: "实时新闻播报", isLive: false },
      { time: "18:00", title: "新闻联播", description: "权威新闻播报", isLive: false },
      { time: "21:00", title: "国际视野", description: "国际新闻专题", isLive: false },
    ]
  }

  return defaultPrograms[channelId] || []
}

// Express.js 服务器版本（可选）
/*
const express = require('express')
const cors = require('cors')
const app = express()

app.use(cors())
app.use(express.json())

app.get('/api/epg', (req, res) => {
  // 使用上面相同的逻辑
  handler(req, res)
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`EPG API server running on port ${PORT}`)
})
*/