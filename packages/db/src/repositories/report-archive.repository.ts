import { getSql } from '../connection'
import { ReportArchive } from '../types'

export const reportArchiveRepository = {
  insert: async (batchId: string): Promise<ReportArchive> => {
    const sql = getSql()
    const rows = await sql`INSERT INTO report_archive (batch_id) VALUES (${batchId}) RETURNING *`
    return rows[0] as unknown as ReportArchive
  },
}
