import { getSql } from '../connection'
import { TrendingHistory, TrendingHistoryWithTopic, InsertTrendingHistory } from '../types'

interface TrendingHistoryRow {
  id: number
  topic_id: number
  batch_id: number
  rank: number
  heat_at_crawl?: string
  created_at: Date
}

interface TrendingHistoryWithTopicRow extends TrendingHistoryRow {
  topic_title: string
  topic_source: string
  topic_url: string
}

function toTrendingHistory(row: TrendingHistoryRow): TrendingHistory {
  return {
    id: row.id,
    topicId: row.topic_id,
    batchId: row.batch_id,
    rank: row.rank,
    heatAtCrawl: row.heat_at_crawl,
    createdAt: row.created_at
  }
}

function toTrendingHistoryWithTopic(row: TrendingHistoryWithTopicRow): TrendingHistoryWithTopic {
  return {
    ...toTrendingHistory(row),
    topicTitle: row.topic_title,
    topicSource: row.topic_source as any,
    topicUrl: row.topic_url
  }
}

export const trendingHistoryRepository = {
  findAll: async (): Promise<TrendingHistory[]> => {
    const sql = getSql()
    const rows = await sql`SELECT * FROM trending_history ORDER BY created_at DESC` as unknown as TrendingHistoryRow[]
    return rows.map(toTrendingHistory)
  },

  findById: async (id: number): Promise<TrendingHistory | undefined> => {
    const sql = getSql()
    const rows = await sql`SELECT * FROM trending_history WHERE id = ${id}` as unknown as TrendingHistoryRow[]
    if (rows.length === 0) return undefined
    return toTrendingHistory(rows[0])
  },

  findByBatchId: async (batchId: number): Promise<TrendingHistory[]> => {
    const sql = getSql()
    const rows = await sql`SELECT * FROM trending_history WHERE batch_id = ${batchId} ORDER BY rank ASC` as unknown as TrendingHistoryRow[]
    return rows.map(toTrendingHistory)
  },

  findByTopicId: async (topicId: number): Promise<TrendingHistory[]> => {
    const sql = getSql()
    const rows = await sql`SELECT * FROM trending_history WHERE topic_id = ${topicId} ORDER BY created_at DESC` as unknown as TrendingHistoryRow[]
    return rows.map(toTrendingHistory)
  },

  create: async (dto: InsertTrendingHistory): Promise<TrendingHistory> => {
    const sql = getSql()
    const rows = await sql`INSERT INTO trending_history ${sql(dto)} RETURNING *` as unknown as TrendingHistoryRow[]
    return toTrendingHistory(rows[0])
  },

  createMany: async (dtos: InsertTrendingHistory[]): Promise<TrendingHistory[]> => {
    const sql = getSql()
    const rows = await sql`
      INSERT INTO trending_history (topic_id, batch_id, rank, heat_at_crawl)
      SELECT * FROM UNNEST(${sql(dtos)})
      RETURNING *
    ` as unknown as TrendingHistoryRow[]
    return rows.map(toTrendingHistory)
  },

  delete: async (id: number): Promise<boolean> => {
    const sql = getSql()
    const result = await sql`DELETE FROM trending_history WHERE id = ${id}`
    return result.count > 0
  },

  deleteByBatchId: async (batchId: number): Promise<number> => {
    const sql = getSql()
    const result = await sql`DELETE FROM trending_history WHERE batch_id = ${batchId}`
    return result.count
  },

  getWithTopicByBatchId: async (batchId: number): Promise<TrendingHistoryWithTopic[]> => {
    const sql = getSql()
    const rows = await sql`
      SELECT
        h.id,
        h.topic_id,
        h.batch_id,
        h.rank,
        h.heat_at_crawl,
        h.created_at,
        t.title as topic_title,
        t.platform as topic_source,
        t.url as topic_url
      FROM trending_history h
      JOIN trending_topics t ON h.topic_id = t.id
      WHERE h.batch_id = ${batchId}
      ORDER BY h.rank ASC
    ` as unknown as TrendingHistoryWithTopicRow[]
    return rows.map(toTrendingHistoryWithTopic)
  },

  getWithTopicByBatchIdAndSource: async (batchId: number, source: string): Promise<TrendingHistoryWithTopic[]> => {
    const sql = getSql()
    const rows = await sql`
      SELECT
        h.id,
        h.topic_id,
        h.batch_id,
        h.rank,
        h.heat_at_crawl,
        h.created_at,
        t.title as topic_title,
        t.platform as topic_source,
        t.url as topic_url
      FROM trending_history h
      JOIN trending_topics t ON h.topic_id = t.id
      WHERE h.batch_id = ${batchId}
        AND t.platform = ${source}
      ORDER BY h.rank ASC
    ` as unknown as TrendingHistoryWithTopicRow[]
    return rows.map(toTrendingHistoryWithTopic)
  },

  createBatchWithTopics: async (
    batchDto: { platform: string },
    topics: Array<{ title: string; url: string; heat?: string; rank: number }>
  ): Promise<{ batchId: number; topicIds: number[] }> => {
    throw new Error('Not implemented: createBatchWithTopics (transaction needed)')
  }
}
