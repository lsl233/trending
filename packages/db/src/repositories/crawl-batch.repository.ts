import { getSql } from '../connection'
import { CrawlBatch, InsertCrawlBatch } from '../types'

interface CrawlBatchRow {
  id: number
  platform: string
  status: string
  started_at: Date
  completed_at?: Date
  topic_count: number
  ai_summary?: string
  error_message?: string
}

function toCrawlBatch(row: CrawlBatchRow): CrawlBatch {
  return {
    id: row.id,
    platform: row.platform as any,
    status: row.status as any,
    startedAt: row.started_at,
    completedAt: row.completed_at,
    topicCount: row.topic_count,
    aiSummary: row.ai_summary,
    errorMessage: row.error_message
  }
}

export const crawlBatchRepository = {
  findAll: async (): Promise<CrawlBatch[]> => {
    const sql = getSql()
    const rows = await sql`SELECT * FROM crawl_batches ORDER BY started_at DESC` as unknown as CrawlBatchRow[]
    return rows.map(toCrawlBatch)
  },

  findById: async (id: number): Promise<CrawlBatch | undefined> => {
    const sql = getSql()
    const rows = await sql`SELECT * FROM crawl_batches WHERE id = ${id}` as unknown as CrawlBatchRow[]
    if (rows.length === 0) return undefined
    return toCrawlBatch(rows[0])
  },

  findLatest: async (): Promise<CrawlBatch | undefined> => {
    const sql = getSql()
    const rows = await sql`SELECT * FROM crawl_batches ORDER BY started_at DESC LIMIT 1` as unknown as CrawlBatchRow[]
    if (rows.length === 0) return undefined
    return toCrawlBatch(rows[0])
  },

  findByPlatform: async (platform: string): Promise<CrawlBatch[]> => {
    const sql = getSql()
    const rows = await sql`SELECT * FROM crawl_batches WHERE platform = ${platform} ORDER BY started_at DESC` as unknown as CrawlBatchRow[]
    return rows.map(toCrawlBatch)
  },

  create: async (dto: InsertCrawlBatch): Promise<CrawlBatch> => {
    const sql = getSql()
    const rows = await sql`INSERT INTO crawl_batches ${sql(dto)} RETURNING *` as unknown as CrawlBatchRow[]
    return toCrawlBatch(rows[0])
  },

  update: async (id: number, dto: Partial<CrawlBatch>): Promise<CrawlBatch | undefined> => {
    const sql = getSql()
    const rows = await sql`UPDATE crawl_batches SET ${sql(dto as any)} WHERE id = ${id} RETURNING *` as unknown as CrawlBatchRow[]
    if (rows.length === 0) return undefined
    return toCrawlBatch(rows[0])
  },

  updateStatus: async (id: number, status: string): Promise<CrawlBatch | undefined> => {
    const sql = getSql()
    const rows = await sql`UPDATE crawl_batches SET status = ${status} WHERE id = ${id} RETURNING *` as unknown as CrawlBatchRow[]
    if (rows.length === 0) return undefined
    return toCrawlBatch(rows[0])
  },

  complete: async (id: number, topicCount: number, aiSummary?: string): Promise<CrawlBatch | undefined> => {
    const sql = getSql()
    const rows = await sql.unsafe(`
      UPDATE crawl_batches
      SET status = 'completed', topic_count = ${topicCount}, ai_summary = ${aiSummary}, completed_at = NOW()
      WHERE id = ${id}
      RETURNING *
    `) as unknown as CrawlBatchRow[]
    if (rows.length === 0) return undefined
    return toCrawlBatch(rows[0])
  },

  fail: async (id: number, errorMessage: string): Promise<CrawlBatch | undefined> => {
    const sql = getSql()
    const rows = await sql`
      UPDATE crawl_batches
      SET status = 'failed', error_message = ${errorMessage}
      WHERE id = ${id}
      RETURNING *
    ` as unknown as CrawlBatchRow[]
    if (rows.length === 0) return undefined
    return toCrawlBatch(rows[0])
  },

  delete: async (id: number): Promise<boolean> => {
    const sql = getSql()
    const result = await sql`DELETE FROM crawl_batches WHERE id = ${id}`
    return result.count > 0
  },

  getLatestByPlatform: async (platform: string, limit: number = 10): Promise<CrawlBatch[]> => {
    const sql = getSql()
    const rows = await sql`
      SELECT * FROM crawl_batches
      WHERE platform = ${platform}
      ORDER BY started_at DESC
      LIMIT ${limit}
    ` as unknown as CrawlBatchRow[]
    return rows.map(toCrawlBatch)
  }
}
