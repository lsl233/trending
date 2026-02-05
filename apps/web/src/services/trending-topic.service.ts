import { trendingTopicRepository } from '@trending/db'
import type { TrendingTopic, InsertTrendingTopic } from '@trending/db/types'

export const trendingTopicService = {
  getAllTopics: async (): Promise<TrendingTopic[]> => {
    return trendingTopicRepository.findAll()
  },

  getTopicById: async (id: number): Promise<TrendingTopic | undefined> => {
    return trendingTopicRepository.findById(id)
  },

  getTopicByUniqueKey: async (uniqueKey: string): Promise<TrendingTopic | undefined> => {
    return trendingTopicRepository.findByUniqueKey(uniqueKey)
  },

  getTopicsBySource: async (source: string): Promise<TrendingTopic[]> => {
    return trendingTopicRepository.findBySource(source)
  },

  insertTopic: async (dto: InsertTrendingTopic): Promise<TrendingTopic> => {
    return trendingTopicRepository.insert(dto)
  },

  upsertTopic: async (dto: InsertTrendingTopic): Promise<{ created: boolean; topic: TrendingTopic }> => {
    return trendingTopicRepository.upsert(dto)
  },

  deleteTopic: async (id: number): Promise<boolean> => {
    return trendingTopicRepository.delete(id)
  },

  getLatestTopics: async (limit: number = 50): Promise<TrendingTopic[]> => {
    return trendingTopicRepository.getLatest(limit)
  }
}
