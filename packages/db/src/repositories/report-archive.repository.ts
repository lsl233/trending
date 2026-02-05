import { getSql } from '../connection'

export const reportArchiveRepository = {
  insert: async (batchId: number): Promise<void> => {
    const sql = getSql()
    await sql`INSERT INTO report_archive (batch_id) VALUES (${batchId})`
  }
}
