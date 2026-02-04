import { getSql } from '../connection'
import { TrendingTopic, InsertTrendingTopic, UpdateTrendingTopic } from '../types'

export const trendingTopicRepository = {
  insert: async (topic: InsertTrendingTopic): Promise<TrendingTopic> => {
    const sql = getSql()
    const rows = await sql`INSERT INTO trending_topics (batch_id, topic, rank, score) VALUES (${topic.batchId}, ${topic.topic}, ${topic.rank}, ${topic.score}) RETURNING *`
    return rows[0] as unknown as TrendingTopic
  },
}
