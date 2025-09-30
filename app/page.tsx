"use client"

import { useState, useEffect } from "react"
import { Calendar } from "@/components/ui/calendar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CalendarIcon, PlayIcon, SettingsIcon, TrendingUpIcon, UsersIcon, SignalIcon, ZapIcon } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"

const CHANNELS = [
  { id: 1, name: "TenTV One", number: "Ch. 01" },
  { id: 2, name: "TenTV Two", number: "Ch. 02" },
  { id: 3, name: "TenTV Three", number: "Ch. 03" },
]

const generate24HourEPG = (channelId: number, selectedDate?: Date, currentTime?: Date | null) => {
  // 检查是否是今天
  const today = new Date()
  const dateToCheck = selectedDate || today
  const isToday = dateToCheck.toDateString() === today.toDateString()
  
  const programs = {
    1: [
      { time: "00:00", title: "Late Night Movies", description: "Classic cinema collection" },
      { time: "02:00", title: "Night Owl News", description: "Overnight news updates" },
      { time: "03:00", title: "Documentary Hour", description: "Educational documentaries" },
      { time: "04:00", title: "Music Videos", description: "Latest music hits" },
      { time: "05:00", title: "Early Morning Yoga", description: "Start your day right" },
      { time: "06:00", title: "Morning News", description: "Latest news and updates" },
      { time: "07:00", title: "Breakfast Show", description: "Morning entertainment" },
      { time: "08:00", title: "Tech Talk", description: "Technology discussion show" },
      { time: "09:00", title: "Business Today", description: "Market analysis and trends" },
      { time: "10:00", title: "Cooking Masterclass", description: "Professional cooking tips" },
      { time: "11:00", title: "Travel Adventures", description: "Explore the world" },
      { time: "12:00", title: "Midday News", description: "Noon news bulletin" },
      { time: "13:00", title: "Sports Central", description: "Sports highlights and analysis" },
      { time: "14:00", title: "Afternoon Drama", description: "Popular drama series" },
      { time: "15:00", title: "Game Show Mania", description: "Interactive entertainment" },
      { time: "16:00", title: "Kids Zone", description: "Children's programming" },
      { time: "17:00", title: "Evening Talk", description: "Celebrity interviews" },
      { time: "18:00", title: "Prime Time News", description: "Evening news bulletin" },
      { time: "19:00", title: "Reality Check", description: "Popular reality series" },
      { time: "20:00", title: "Movie Night", description: "Featured movie presentation" },
      { time: "22:00", title: "Late Night Comedy", description: "Stand-up comedy show" },
      { time: "23:00", title: "Night News", description: "Late evening updates" },
    ],
    2: [
      { time: "00:00", title: "Midnight Jazz", description: "Smooth jazz collection" },
      { time: "01:00", title: "World Cinema", description: "International films" },
      { time: "03:00", title: "Nature Documentaries", description: "Wildlife exploration" },
      { time: "04:00", title: "Meditation Hour", description: "Peaceful mindfulness" },
      { time: "05:00", title: "Fitness Morning", description: "Exercise routines" },
      { time: "06:00", title: "Global News", description: "International updates" },
      { time: "07:00", title: "Cultural Exchange", description: "World cultures" },
      { time: "08:00", title: "Science Today", description: "Latest discoveries" },
      { time: "09:00", title: "Art & Design", description: "Creative inspiration" },
      { time: "10:00", title: "Health & Wellness", description: "Lifestyle tips" },
      { time: "11:00", title: "Educational Series", description: "Learning programs" },
      { time: "12:00", title: "World Report", description: "Global news analysis" },
      { time: "13:00", title: "Food Network", description: "Culinary adventures" },
      { time: "14:00", title: "Travel Guide", description: "Destination exploration" },
      { time: "15:00", title: "Music Spotlight", description: "Artist features" },
      { time: "16:00", title: "Teen Zone", description: "Youth programming" },
      { time: "17:00", title: "History Channel", description: "Historical documentaries" },
      { time: "18:00", title: "Evening Magazine", description: "Lifestyle and culture" },
      { time: "19:00", title: "Drama Series", description: "Premium drama content" },
      { time: "20:00", title: "Action Movies", description: "Blockbuster films" },
      { time: "22:00", title: "Late Show", description: "Talk show entertainment" },
      { time: "23:00", title: "Night Beats", description: "Electronic music" },
    ],
    3: [
      { time: "00:00", title: "Overnight Classics", description: "Vintage TV shows" },
      { time: "02:00", title: "Indie Films", description: "Independent cinema" },
      { time: "04:00", title: "Sunrise Meditation", description: "Peaceful start" },
      { time: "05:00", title: "Morning Workout", description: "Fitness programs" },
      { time: "06:00", title: "Local News", description: "Community updates" },
      { time: "07:00", title: "Kids Morning", description: "Children's shows" },
      { time: "08:00", title: "Educational Kids", description: "Learning for children" },
      { time: "09:00", title: "Family Time", description: "Family entertainment" },
      { time: "10:00", title: "Home & Garden", description: "DIY and lifestyle" },
      { time: "11:00", title: "Shopping Hour", description: "Product showcases" },
      { time: "12:00", title: "Community News", description: "Local stories" },
      { time: "13:00", title: "Variety Show", description: "Mixed entertainment" },
      { time: "14:00", title: "Soap Opera", description: "Daily drama series" },
      { time: "15:00", title: "Talk Show", description: "Guest interviews" },
      { time: "16:00", title: "Reality TV", description: "Unscripted entertainment" },
      { time: "17:00", title: "Comedy Hour", description: "Sitcoms and laughs" },
      { time: "18:00", title: "Local Evening News", description: "Regional updates" },
      { time: "19:00", title: "Prime Drama", description: "Featured series" },
      { time: "20:00", title: "Movie Special", description: "Featured film" },
      { time: "22:00", title: "Night Talk", description: "Late night discussion" },
      { time: "23:00", title: "Music Videos", description: "Latest hits" },
    ],
  }

  const basePrograms = programs[channelId as keyof typeof programs] || []
  
  // 如果是今天且有当前时间，计算哪个节目正在直播
  if (isToday && currentTime) {
    const currentHour = currentTime.getHours()
    const currentMinute = currentTime.getMinutes()
    const currentTimeInMinutes = currentHour * 60 + currentMinute
    
    return basePrograms.map((program, index) => {
      const [hour, minute] = program.time.split(':').map(Number)
      const programStartInMinutes = hour * 60 + minute
      
      // 计算下一个节目的开始时间
      const nextProgram = basePrograms[index + 1]
      let programEndInMinutes
      
      if (nextProgram) {
        const [nextHour, nextMinute] = nextProgram.time.split(':').map(Number)
        programEndInMinutes = nextHour * 60 + nextMinute
      } else {
        // 最后一个节目到第二天00:00
        programEndInMinutes = 24 * 60
      }
      
      // 处理跨午夜的情况
      if (programEndInMinutes <= programStartInMinutes) {
        programEndInMinutes += 24 * 60
      }
      
      // 检查当前时间是否在这个节目的时间段内
      const isLive = currentTimeInMinutes >= programStartInMinutes && 
                     currentTimeInMinutes < programEndInMinutes
      
      return { ...program, isLive }
    })
  }
  
  // 非今天的日期，所有节目都不是直播
  return basePrograms.map(program => ({ ...program, isLive: false }))
}

const liveStats = {
  viewers: "127,543",
  channels: "3",
  uptime: "99.9%",
}

const newsTicker = [
  "🔴 LIVE: Breaking news coverage continues on TenTV One",
  "📺 New documentary series premieres tonight at 8 PM",
  "🎬 Award-winning film festival starts this weekend",
  "⚡ TenTV mobile app now available for download",
  "🌟 Exclusive interview with tech industry leaders",
]

export default function TVWebsite() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [selectedChannel, setSelectedChannel] = useState(1)
  const [isCalendarOpen, setIsCalendarOpen] = useState(false)
  const [currentTime, setCurrentTime] = useState<Date | null>(null)
  const [tickerIndex, setTickerIndex] = useState(0)
  const [viewerCount, setViewerCount] = useState(127543)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // 设置mounted状态，避免hydration错误
    setMounted(true)
    setCurrentTime(new Date())
    
    const timer = setInterval(() => {
      setCurrentTime(new Date())
      // Simulate viewer count changes
      setViewerCount((prev) => prev + Math.floor(Math.random() * 10) - 5)
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const tickerTimer = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % newsTicker.length)
    }, 4000)

    return () => clearInterval(tickerTimer)
  }, [])

  const handleWatchLive = (channelId: number) => {
    // 从环境变量或配置文件获取直播链接
    const liveLinks = {
      1: process.env.NEXT_PUBLIC_LIVE_LINK_CHANNEL_1 || "[LIVE_LINK_CHANNEL_1]",
      2: process.env.NEXT_PUBLIC_LIVE_LINK_CHANNEL_2 || "[LIVE_LINK_CHANNEL_2]",
      3: process.env.NEXT_PUBLIC_LIVE_LINK_CHANNEL_3 || "[LIVE_LINK_CHANNEL_3]",
    }

    const liveUrl = liveLinks[channelId as keyof typeof liveLinks]
    
    // 检查是否配置了有效的直播链接
    if (liveUrl.startsWith("[LIVE_LINK_")) {
      alert("直播链接尚未配置，请联系管理员")
      return
    }

    // 在新窗口打开直播链接
    window.open(liveUrl, '_blank')
  }

  const fetchEPGData = async (date: Date, channelId: number) => {
    try {
      // 从环境变量获取API端点
      const apiEndpoint = process.env.NEXT_PUBLIC_EPG_API_ENDPOINT
      
      if (!apiEndpoint) {
        // 如果没有配置API端点，使用默认数据
        return generate24HourEPG(channelId, date, currentTime)
      }

      const response = await fetch(`${apiEndpoint}?channel=${channelId}&date=${format(date, "yyyy-MM-dd")}`)
      
      if (!response.ok) {
        throw new Error(`API请求失败: ${response.status}`)
      }
      
      const data = await response.json()
      return data.programs || generate24HourEPG(channelId, date, currentTime)
      
    } catch (error) {
      console.warn('获取节目单数据失败，使用默认数据:', error)
      return generate24HourEPG(channelId, date, currentTime)
    }
  }

  const currentEPG = generate24HourEPG(selectedChannel, selectedDate, currentTime)

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-primary text-primary-foreground py-2 overflow-hidden">
        <div className="animate-pulse">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4">
              <Badge className="bg-red-600 text-white animate-pulse">LIVE</Badge>
              <div className="animate-marquee whitespace-nowrap">{newsTicker[tickerIndex]}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center animate-pulse">
                <PlayIcon className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">TenTV</h1>
                <p className="text-sm text-muted-foreground">Internet Television</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 text-sm">
                <SignalIcon className="w-4 h-4 text-green-500 animate-pulse" />
                <span className="font-mono">
                  {mounted && currentTime ? format(currentTime, "HH:mm:ss") : "--:--:--"}
                </span>
              </div>

              {/* Date Selector */}
              <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="gap-2 bg-transparent">
                    <CalendarIcon className="w-4 h-4" />
                    {mounted ? format(selectedDate, "MMM dd, yyyy") : "Loading..."}
                  </Button>
                </PopoverTrigger>
                {mounted && (
                  <PopoverContent className="w-auto p-0" align="end">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={(date) => {
                        if (date) {
                          setSelectedDate(date)
                          setIsCalendarOpen(false)
                        }
                      }}
                      disabled={(date) => {
                        const today = new Date()
                        const tomorrow = new Date(today)
                        tomorrow.setDate(today.getDate() + 1)
                        const dayAfterTomorrow = new Date(today)
                        dayAfterTomorrow.setDate(today.getDate() + 2)
                        
                        // 只允许选择今天、明天、后天
                        return !(
                          date.toDateString() === today.toDateString() ||
                          date.toDateString() === tomorrow.toDateString() ||
                          date.toDateString() === dayAfterTomorrow.toDateString()
                        )
                      }}
                      initialFocus
                    />
                  </PopoverContent>
                )}
              </Popover>

              <Button variant="ghost" size="icon">
                <SettingsIcon className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-500/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <UsersIcon className="w-8 h-8 text-blue-500" />
                <div>
                  <div className="text-2xl font-bold">{viewerCount.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">Live Viewers</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500/10 to-teal-500/10 border-green-500/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <TrendingUpIcon className="w-8 h-8 text-green-500" />
                <div>
                  <div className="text-2xl font-bold">99.9%</div>
                  <div className="text-sm text-muted-foreground">Uptime</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-500/10 to-red-500/10 border-orange-500/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <ZapIcon className="w-8 h-8 text-orange-500" />
                <div>
                  <div className="text-2xl font-bold">3</div>
                  <div className="text-sm text-muted-foreground">Live Channels</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Channel Selector */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Channels</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {CHANNELS.map((channel) => (
                  <div key={channel.id} className="space-y-2">
                    <Button
                      variant={selectedChannel === channel.id ? "default" : "outline"}
                      className="w-full justify-start gap-3 h-auto p-4"
                      onClick={() => setSelectedChannel(channel.id)}
                    >
                      <div className="text-left">
                        <div className="font-medium">{channel.name}</div>
                        <div className="text-sm opacity-70">{channel.number}</div>
                      </div>
                    </Button>

                    <Button
                      onClick={() => handleWatchLive(channel.id)}
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
                    >
                      <PlayIcon className="w-4 h-4" />
                      Watch Live
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="mt-4">
              <CardHeader>
                <CardTitle className="text-sm">Featured Tonight</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-primary/10 rounded-lg border border-primary/20">
                  <div className="font-medium text-sm">20:00 - Movie Night</div>
                  <div className="text-xs text-muted-foreground">Award-winning drama</div>
                </div>
                <div className="p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                  <div className="font-medium text-sm">21:30 - Tech Special</div>
                  <div className="text-xs text-muted-foreground">AI & Future Tech</div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* EPG Schedule */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">
                    24-Hour Program Schedule - {CHANNELS.find((c) => c.id === selectedChannel)?.name}
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{format(selectedDate, "EEEE, MMM dd")}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 epg-scroll max-h-[600px] overflow-y-auto">
                  {currentEPG.map((program, index) => (
                    <div
                      key={index}
                      className={`flex items-start gap-4 p-4 rounded-lg border transition-colors hover:bg-muted/50 ${
                        program.isLive ? "bg-primary/10 border-primary/30" : "bg-card border-border"
                      }`}
                    >
                      <div className="flex-shrink-0">
                        <div
                          className={`text-lg font-mono font-medium ${
                            program.isLive ? "text-primary" : "text-foreground"
                          }`}
                        >
                          {program.time}
                        </div>
                        {program.isLive && (
                          <Badge className="mt-1 bg-red-600 hover:bg-red-700 text-white text-xs animate-pulse">
                            LIVE
                          </Badge>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3
                          className={`font-semibold text-balance ${
                            program.isLive ? "text-primary" : "text-foreground"
                          }`}
                        >
                          {program.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1 text-pretty">{program.description}</p>
                      </div>

                      {program.isLive && (
                        <Button
                          size="sm"
                          onClick={() => handleWatchLive(selectedChannel)}
                          className="flex-shrink-0 gap-2 animate-pulse"
                        >
                          <PlayIcon className="w-3 h-3" />
                          Watch
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border bg-card/30 mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-muted-foreground">© 2025 TenTV. All rights reserved.</div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>24/7 EPG Integration</span>
              <span>•</span>
              <span>Mobile Optimized</span>
              <span>•</span>
              <span>Live Streaming Ready</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
