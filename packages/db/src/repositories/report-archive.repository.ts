import { getSql } from '../connection'

export const reportArchiveRepository = {
  insert: async (batchId: string): Promise<void> => {
    const sql = getSql()
    await sql`INSERT INTO report_archive (batch_id) VALUES (${batchId})`
  }
}
