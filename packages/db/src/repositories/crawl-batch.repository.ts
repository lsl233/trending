import { getSql } from '../connection'
import { CrawlBatch } from '../types'

export const crawlBatchRepository = {
  findLatest: async (): Promise<CrawlBatch | undefined> => {
    const sql = getSql()
    const rows = await sql`SELECT * FROM crawl_batches ORDER BY started_at DESC LIMIT 1`
    if (rows.length === 0) return undefined
    const row = rows[0] as any
    return {
      id: row.id,
      platform: row.platform,
      status: row.status,
      startedAt: row.started_at,
      completedAt: row.completed_at,
      topicCount: row.topic_count,
      aiSummary: row.ai_summary,
      errorMessage: row.error_message
    }
  }
}
