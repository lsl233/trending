import { crawlBatchRepository, trendingHistoryRepository } from '@trending/db'
import { generateMockTrendingData } from '@/utils/mock-data'
import { PLATFORM_CONFIGS, PlatformKey } from '@/types/platform.type'

export interface TrendingItem {
  rank: number
  title: string
  hotScore: string
  url: string
}

export interface PlatformTrending {
  platform: PlatformKey
  config: {
    name: string
    color: string
    icon: string
  }
  items: TrendingItem[]
}

export const rankingService = {
  getAllPlatformTrending: async (): Promise<PlatformTrending[]> => {
    const result: PlatformTrending[] = []

    const latestBatch = await crawlBatchRepository.findLatest()

    if (latestBatch) {
      const weiboHistories = await trendingHistoryRepository.getWithTopicByBatchIdAndSource(
        latestBatch.id,
        'weibo'
      )

      const weiboItems: TrendingItem[] = weiboHistories
        .filter((h: any) => h.rank !== null)
        .map((h: any) => ({
          rank: h.rank,
          title: h.topicTitle || h.topic_title,
          hotScore: h.heatAtCrawl?.toString() || h.heat_at_crawl?.toString() || '0',
          url: `https://s.weibo.com${h.topicUrl || h.topic_url}`
        }))

      result.push({
        platform: 'weibo',
        config: PLATFORM_CONFIGS.weibo,
        items: weiboItems
      })

      const hupuHistories = await trendingHistoryRepository.getWithTopicByBatchIdAndSource(
        latestBatch.id,
        'hupu'
      )

      const hupuItems: TrendingItem[] = hupuHistories
        .filter((h: any) => h.rank !== null)
        .map((h: any) => ({
          rank: h.rank,
          title: h.topicTitle || h.topic_title,
          hotScore: h.heatAtCrawl?.toString() || h.heat_at_crawl?.toString() || '0',
          url: h.topicUrl || h.topic_url
        }))

      result.push({
        platform: 'hupu',
        config: PLATFORM_CONFIGS.hupu,
        items: hupuItems
      })
    }

    const mockPlatforms: Exclude<PlatformKey, 'weibo' | 'hupu'>[] = ['zhihu', 'douyin', 'bilibili']

    for (const platform of mockPlatforms) {
      const mockItems = generateMockTrendingData(platform, 10)
      result.push({
        platform,
        config: PLATFORM_CONFIGS[platform],
        items: mockItems
      })
    }

    return result
  },

  getPlatformTrending: async (platform: PlatformKey): Promise<PlatformTrending | null> => {
    const allTrending = await rankingService.getAllPlatformTrending()
    return allTrending.find((t) => t.platform === platform) || null
  }
}
