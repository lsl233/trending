import { getSql } from '../connection'
import { TrendingHistoryWithTopic } from '../types'

export const trendingHistoryRepository = {
  getWithTopicByBatchId: async (batchId: number): Promise<TrendingHistoryWithTopic[]> => {
    const sql = getSql()
    const rows = await sql`
      SELECT h.*, t.title as topic_title, t.platform as topic_source, t.url as topic_url
      FROM trending_history h
      JOIN trending_topics t ON h.topic_id = t.id
      WHERE h.batch_id = ${batchId}
      ORDER BY h.rank ASC
    `
    return rows.map((r: any) => ({
      id: r.id,
      topicId: r.topic_id,
      batchId: r.batch_id,
      rank: r.rank,
      heatAtCrawl: r.heat_at_crawl,
      createdAt: r.created_at,
      topicTitle: r.topic_title,
      topicSource: r.topic_source,
      topicUrl: r.topic_url
    }))
  },

  getWithTopicByBatchIdAndSource: async (batchId: number, source: string): Promise<TrendingHistoryWithTopic[]> => {
    const sql = getSql()
    const rows = await sql`
      SELECT h.*, t.title as topic_title, t.platform as topic_source, t.url as topic_url
      FROM trending_history h
      JOIN trending_topics t ON h.topic_id = t.id
      WHERE h.batch_id = ${batchId} AND t.platform = ${source}
      ORDER BY h.rank ASC
    `
    return rows.map((r: any) => ({
      id: r.id,
      topicId: r.topic_id,
      batchId: r.batch_id,
      rank: r.rank,
      heatAtCrawl: r.heat_at_crawl,
      createdAt: r.created_at,
      topicTitle: r.topic_title,
      topicSource: r.topic_source,
      topicUrl: r.topic_url
    }))
  }
}
