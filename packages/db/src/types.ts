export type Platform = 'weibo' | 'zhihu' | 'hupu' | 'douyin' | 'bilibili' | 'xiaohongshu' | 'all'

export type CrawlBatchStatus = 'pending' | 'running' | 'completed' | 'failed'

export interface PlatformEntity {
  id: number
  name: string
  display_name: string
  color: string
  icon: string
  created_at: Date
}

export interface CrawlBatch {
  id: number
  platform: Platform
  status: CrawlBatchStatus
  startedAt: Date
  completedAt?: Date
  topicCount: number
  aiSummary?: string
  errorMessage?: string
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
  topicId: number
  batchId: number
  rank: number
  heatAtCrawl?: string
  createdAt: Date
}

export interface TrendingHistoryWithTopic extends TrendingHistory {
  topicTitle: string
  topicSource: Platform
  topicUrl: string
}

export interface ReportArchive {
  id: number
  batch_id: string
  created_at: Date
}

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

export interface UpdateTrendingTopic {
  title?: string
  heat?: string
  metadata?: Record<string, unknown>
}
