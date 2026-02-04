import { trendingHistoryRepository } from '@trending/db'
import type { TrendingHistoryWithTopic } from '@trending/db/types'

export const trendingHistoryService = {
  getHistoriesWithTopicByBatchId: async (batchId: number): Promise<TrendingHistoryWithTopic[]> => {
    return trendingHistoryRepository.getWithTopicByBatchId(batchId)
  },

  getHistoriesWithTopicByBatchIdAndSource: async (batchId: number, source: string): Promise<TrendingHistoryWithTopic[]> => {
    return trendingHistoryRepository.getWithTopicByBatchIdAndSource(batchId, source)
  }
}
