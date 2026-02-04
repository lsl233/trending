export type Platform = 'weibo' | 'zhihu' | 'hupu' | 'douyin' | 'bilibili' | 'xiaohongshu' | 'all'

export interface PlatformConfig {
  name: string
  color: string
  icon: string
}

export const PLATFORM_CONFIGS: Record<Platform, PlatformConfig> = {
  weibo: { name: '微博', color: '#fa7d3c', icon: '📱' },
  zhihu: { name: '知乎', color: '#0084ff', icon: '💡' },
  hupu: { name: '虎扑', color: '#d32f2f', icon: '🏀' },
  douyin: { name: '抖音', color: '#fe2c55', icon: '🎵' },
  bilibili: { name: 'B站', color: '#fb7299', icon: '📺' },
  xiaohongshu: { name: '小红书', color: '#ff2442', icon: '📖' },
  all: { name: '全部', color: '#666', icon: '🌐' },
} as const

export interface CrawlResult {
  url: string
  title: string
  content: string
  metadata: Record<string, unknown>
  success: boolean
  error?: string
}

export interface HotTopic {
  url: string
  title: string
  content: string
  metadata: {
    heat?: string
    platform: Platform
    [key: string]: unknown
  }
  success: boolean
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  timestamp?: string
}

export interface RAGConfig {
  k?: number
  threshold?: number
  maxTokens?: number
}
