// 共享类型定义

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

// Database types

export interface PlatformEntity {
  id: number
  name: string
  display_name: string
  color: string
  icon: string
  created_at: Date
}

export type CrawlBatchStatus = 'pending' | 'running' | 'completed' | 'failed'

export interface CrawlBatch {
  id: number
  platform: Platform
  status: CrawlBatchStatus
  started_at: Date
  completed_at?: Date
  topic_count: number
  ai_summary?: string
  error_message?: string
}

export interface TrendingTopic {
  id: number
  platform: Platform
  title: string
  url: string
  heat?: string
  metadata?: Record<string, unknown>
  created_at: Date
}

export interface TrendingHistory {
  id: number
  topic_id: number
  batch_id: number
  rank: number
  heat_at_crawl?: string
  created_at: Date
}

// Insert types

export interface InsertPlatform {
  name: string
  display_name: string
  color: string
  icon: string
}

export interface InsertCrawlBatch {
  platform: Platform
  status?: CrawlBatchStatus
}

export interface InsertTrendingTopic {
  platform: Platform
  title: string
  url: string
  heat?: string
  metadata?: Record<string, unknown>
}

export interface InsertTrendingHistory {
  topic_id: number
  batch_id: number
  rank: number
  heat_at_crawl?: string
}

