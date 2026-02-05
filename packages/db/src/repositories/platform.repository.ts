import { getSql } from '../connection'
import { Platform } from '../types'

export const platformRepository = {
  findAll: async (): Promise<Platform[]> => {
    const sql = getSql()
    const rows = await sql`SELECT name FROM platforms`
    return rows.map((r: any) => r.name)
  }
}
