import { getSql } from '../connection'
import { InsertTrendingHistory, TrendingHistory, TrendingHistoryWithTopic } from '../types'

export const trendingHistoryRepository = {
  insertMany: async (dto: InsertTrendingHistory[]): Promise<void> => {
    const sql = getSql()
    await sql`
      INSERT INTO trending_history (topic_id, hot_score, hot_value_display, rank,  batch_id, metrics)
      VALUES ${dto.map((h) => `(${h.topicId}, ${h.hotScore}, ${h.hotValueDisplay}, ${h.rank}, ${h.batchId}, ${h.metrics})`)}
    `
  },
  insert: async (dto: InsertTrendingHistory): Promise<TrendingHistory> => {
    const sql = getSql()
    const result = await sql`
      INSERT INTO trending_history (topic_id, hot_score, hot_value_display, rank, batch_id, metrics)
      VALUES (${dto.topicId}, ${dto.hotScore}, ${dto.hotValueDisplay}, ${dto.rank}, ${dto.batchId}, ${dto.metrics})
      RETURNING *
    ` as unknown as TrendingHistory[]
    console.log('Inserted trending history:', result)
    return result[0]
  },
}
