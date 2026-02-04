import { trendingTopicRepository } from '@trending/db'
import type { TrendingTopic, InsertTrendingTopic, UpdateTrendingTopic } from '@trending/db/types'

export const trendingTopicService = {
  getAllTopics: async (): Promise<TrendingTopic[]> => {
    return trendingTopicRepository.findAll()
  },

  getTopicById: async (id: number): Promise<TrendingTopic | undefined> => {
    return trendingTopicRepository.findById(id)
  },

  getTopicByUrl: async (url: string): Promise<TrendingTopic | undefined> => {
    return trendingTopicRepository.findByUrl(url)
  },

  getTopicsByPlatform: async (platform: string): Promise<TrendingTopic[]> => {
    return trendingTopicRepository.findByPlatform(platform)
  },

  createTopic: async (dto: InsertTrendingTopic): Promise<TrendingTopic> => {
    return trendingTopicRepository.create(dto)
  },

  updateTopic: async (id: number, dto: UpdateTrendingTopic): Promise<TrendingTopic | undefined> => {
    return trendingTopicRepository.update(id, dto)
  },

  deleteTopic: async (id: number): Promise<boolean> => {
    return trendingTopicRepository.delete(id)
  },

  getLatestTopics: async (limit: number = 50): Promise<TrendingTopic[]> => {
    return trendingTopicRepository.getLatest(limit)
  },

  getTopicsByBatch: async (batchId: number): Promise<TrendingTopic[]> => {
    return trendingTopicRepository.getByBatch(batchId)
  }
}
