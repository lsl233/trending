import { getSql } from '../connection'
import { TrendingTopic, InsertTrendingTopic } from '../types'

interface TrendingTopicRow {
  id: number
  source: string
  unique_key: string
  title: string
  url: string
  first_seen_at: Date
}

function toTrendingTopic(row: TrendingTopicRow): TrendingTopic {
  return {
    id: row.id,
    source: row.source,
    uniqueKey: row.unique_key,
    title: row.title,
    url: row.url,
    firstSeenAt: row.first_seen_at
  }
}

export const trendingTopicRepository = {
  findAll: async (): Promise<TrendingTopic[]> => {
    const sql = getSql()
    const rows = await sql`SELECT * FROM trending_topics ORDER BY first_seen_at DESC` as unknown as TrendingTopicRow[]
    return rows.map(toTrendingTopic)
  },

  findById: async (id: number): Promise<TrendingTopic | undefined> => {
    const sql = getSql()
    const rows = await sql`SELECT * FROM trending_topics WHERE id = ${id}` as unknown as TrendingTopicRow[]
    if (rows.length === 0) return undefined
    return toTrendingTopic(rows[0])
  },

  findByUniqueKey: async (uniqueKey: string): Promise<TrendingTopic | undefined> => {
    const sql = getSql()
    const rows = await sql`SELECT * FROM trending_topics WHERE unique_key = ${uniqueKey}` as unknown as TrendingTopicRow[]
    if (rows.length === 0) return undefined
    return toTrendingTopic(rows[0])
  },

  findBySource: async (source: string): Promise<TrendingTopic[]> => {
    const sql = getSql()
    const rows = await sql`SELECT * FROM trending_topics WHERE source = ${source} ORDER BY first_seen_at DESC` as unknown as TrendingTopicRow[]
    return rows.map(toTrendingTopic)
  },

  insert: async (dto: InsertTrendingTopic): Promise<TrendingTopic> => {
    const sql = getSql()
    const rows = await sql`
      INSERT INTO trending_topics (source, unique_key, title, url)
      VALUES (${dto.source}, ${dto.uniqueKey}, ${dto.title}, ${dto.url})
      RETURNING *
    ` as unknown as TrendingTopicRow[]
    return toTrendingTopic(rows[0])
  },

  upsert: async (dto: InsertTrendingTopic): Promise<{ created: boolean; topic: TrendingTopic }> => {
    const sql = getSql()
    const rows = await sql`
      INSERT INTO trending_topics (source, unique_key, title, url)
      VALUES (${dto.source}, ${dto.uniqueKey}, ${dto.title}, ${dto.url})
      ON CONFLICT (unique_key) DO UPDATE SET
        title = EXCLUDED.title,
        url = EXCLUDED.url
      RETURNING *
    ` as unknown as TrendingTopicRow[]
    const topic = toTrendingTopic(rows[0])
    const isNew = rows[0].id !== undefined
    return { created: isNew, topic }
  },

  delete: async (id: number): Promise<boolean> => {
    const sql = getSql()
    const result = await sql`DELETE FROM trending_topics WHERE id = ${id}`
    return result.count > 0
  },

  getLatest: async (limit: number = 50): Promise<TrendingTopic[]> => {
    const sql = getSql()
    const rows = await sql`SELECT * FROM trending_topics ORDER BY first_seen_at DESC LIMIT ${limit}` as unknown as TrendingTopicRow[]
    return rows.map(toTrendingTopic)
  }
}
