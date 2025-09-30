// Google Sheets 集成示例
// 这个脚本可以部署到Google Apps Script中，为您的电视网站提供节目单API

// Google Apps Script 代码
function doGet(e) {
  // 设置CORS头
  const output = ContentService.createTextOutput()
  output.setMimeType(ContentService.MimeType.JSON)
  
  try {
    const params = e.parameter
    const channel = params.channel
    const date = params.date
    
    // 验证参数
    if (!channel || !date) {
      return output.setContent(JSON.stringify({
        success: false,
        error: 'Missing required parameters: channel and date'
      }))
    }
    
    // 获取节目单数据
    const programs = getEPGFromSheets(channel, date)
    
    return output.setContent(JSON.stringify({
      success: true,
      channel: parseInt(channel),
      date: date,
      programs: programs
    }))
    
  } catch (error) {
    return output.setContent(JSON.stringify({
      success: false,
      error: error.toString()
    }))
  }
}

function getEPGFromSheets(channel, date) {
  // 替换为您的Google Sheets ID
  const SHEET_ID = 'YOUR_GOOGLE_SHEETS_ID_HERE'
  
  try {
    const spreadsheet = SpreadsheetApp.openById(SHEET_ID)
    
    // 根据频道选择工作表
    const sheetNames = {
      '1': 'Channel1',
      '2': 'Channel2', 
      '3': 'Channel3'
    }
    
    const sheetName = sheetNames[channel]
    if (!sheetName) {
      throw new Error('Invalid channel ID')
    }
    
    const sheet = spreadsheet.getSheetByName(sheetName)
    if (!sheet) {
      throw new Error(`Sheet ${sheetName} not found`)
    }
    
    // 获取所有数据
    const data = sheet.getDataRange().getValues()
    const headers = data[0] // 第一行是标题
    
    // 查找日期列
    const dateColumnIndex = headers.indexOf('Date')
    const timeColumnIndex = headers.indexOf('Time')
    const titleColumnIndex = headers.indexOf('Title')
    const descriptionColumnIndex = headers.indexOf('Description')
    const isLiveColumnIndex = headers.indexOf('IsLive')
    
    if (dateColumnIndex === -1 || timeColumnIndex === -1 || titleColumnIndex === -1) {
      throw new Error('Required columns not found in sheet')
    }
    
    // 筛选指定日期的节目
    const programs = []
    for (let i = 1; i < data.length; i++) {
      const row = data[i]
      const rowDate = formatDate(row[dateColumnIndex])
      
      if (rowDate === date) {
        programs.push({
          time: formatTime(row[timeColumnIndex]),
          title: row[titleColumnIndex] || '',
          description: row[descriptionColumnIndex] || '',
          isLive: row[isLiveColumnIndex] === true || row[isLiveColumnIndex] === 'TRUE'
        })
      }
    }
    
    // 按时间排序
    programs.sort((a, b) => a.time.localeCompare(b.time))
    
    return programs
    
  } catch (error) {
    console.error('Error fetching data from sheets:', error)
    // 返回默认数据
    return getDefaultEPG(channel)
  }
}

function formatDate(dateValue) {
  if (!dateValue) return ''
  
  let date
  if (dateValue instanceof Date) {
    date = dateValue
  } else if (typeof dateValue === 'string') {
    date = new Date(dateValue)
  } else {
    return ''
  }
  
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  
  return `${year}-${month}-${day}`
}

function formatTime(timeValue) {
  if (!timeValue) return '00:00'
  
  if (timeValue instanceof Date) {
    const hours = String(timeValue.getHours()).padStart(2, '0')
    const minutes = String(timeValue.getMinutes()).padStart(2, '0')
    return `${hours}:${minutes}`
  }
  
  if (typeof timeValue === 'string') {
    // 如果已经是HH:MM格式，直接返回
    if (/^\d{2}:\d{2}$/.test(timeValue)) {
      return timeValue
    }
    
    // 尝试解析其他格式
    const date = new Date(`1970-01-01 ${timeValue}`)
    if (!isNaN(date.getTime())) {
      const hours = String(date.getHours()).padStart(2, '0')
      const minutes = String(date.getMinutes()).padStart(2, '0')
      return `${hours}:${minutes}`
    }
  }
  
  return '00:00'
}

function getDefaultEPG(channel) {
  const defaultPrograms = {
    '1': [
      { time: "06:00", title: "早间新闻", description: "今日要闻播报", isLive: false },
      { time: "07:00", title: "晨间娱乐", description: "轻松娱乐节目", isLive: false },
      { time: "12:00", title: "午间新闻", description: "中午新闻播报", isLive: false },
      { time: "18:00", title: "晚间新闻", description: "今日新闻总结", isLive: false },
      { time: "20:00", title: "黄金剧场", description: "精品电视剧", isLive: false },
    ],
    '2': [
      { time: "06:00", title: "经典电影", description: "怀旧经典电影", isLive: false },
      { time: "08:00", title: "动作大片", description: "精彩动作电影", isLive: false },
      { time: "12:00", title: "喜剧时光", description: "轻松喜剧电影", isLive: false },
      { time: "18:00", title: "家庭电影", description: "合家欢电影", isLive: false },
      { time: "20:00", title: "首映大片", description: "最新热映电影", isLive: false },
    ],
    '3': [
      { time: "06:00", title: "晨间快报", description: "最新新闻资讯", isLive: false },
      { time: "07:00", title: "财经早班车", description: "财经新闻分析", isLive: false },
      { time: "12:00", title: "午间直播", description: "实时新闻播报", isLive: false },
      { time: "18:00", title: "新闻联播", description: "权威新闻播报", isLive: false },
      { time: "21:00", title: "国际视野", description: "国际新闻专题", isLive: false },
    ]
  }
  
  return defaultPrograms[channel] || []
}

/* 
Google Sheets 表格结构示例：

工作表名称：Channel1, Channel2, Channel3

列结构：
| Date       | Time  | Title      | Description        | IsLive |
|------------|-------|------------|--------------------|--------|
| 2024-03-15 | 06:00 | 早间新闻   | 今日要闻播报       | FALSE  |
| 2024-03-15 | 07:00 | 晨间娱乐   | 轻松娱乐节目       | FALSE  |
| 2024-03-15 | 14:00 | 午间直播   | 实时节目           | TRUE   |

部署步骤：
1. 创建Google Sheets表格
2. 按照上述结构创建3个工作表
3. 填入节目单数据
4. 打开Google Apps Script (script.google.com)
5. 创建新项目，粘贴上述代码
6. 替换SHEET_ID为您的表格ID
7. 部署为Web应用
8. 复制部署URL到.env.local文件中的NEXT_PUBLIC_EPG_API_ENDPOINT
*/