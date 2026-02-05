export type Platform = 'weibo' | 'zhihu' | 'hupu' | 'douyin' | 'bilibili' | 'xiaohongshu' | 'all'

export type CrawlBatchStatus = 'pending' | 'running' | 'completed' | 'failed'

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
  source: string
  uniqueKey: string
  title: string
  url: string
  firstSeenAt: Date
}

export interface InsertTrendingTopic {
  source: string
  uniqueKey: string
  title: string
  url: string
}

export interface TrendingHistory {
  id: number
  topicId: number
  batchId: number
  rank: number
  hotScore: number
  hotValueDisplay: string
  metrics: string
  createdAt: Date
}

export interface InsertTrendingHistory {
  topicId: number
  batchId: number
  rank: number
  hotScore: number
  hotValueDisplay: string
  metrics: string
}

export interface TrendingHistoryWithTopic extends TrendingHistory {
  topicTitle: string
  topicSource: string
  topicUrl: string
}

export interface ReportArchive {
  id: number
  batch_id: string
  created_at: Date
}
