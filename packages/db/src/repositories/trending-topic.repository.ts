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
  upsert: async (dto: InsertTrendingTopic): Promise<{ created: boolean; topic: TrendingTopic }> => {
    const sql = getSql()
    const rows = await sql`
      INSERT INTO trending_topics (source, unique_key, title, url)
      VALUES (${dto.source}, ${dto.uniqueKey}, ${dto.title}, ${dto.url})
      ON CONFLICT (unique_key) DO UPDATE SET
        title = EXCLUDED.title,
        url = EXCLUDED.url
      RETURNING *
    ` as unknown as TrendingTopic[]
    const topic =rows[0]
    const isNew = rows[0].id !== undefined
    return { created: isNew, topic }
  },
}
