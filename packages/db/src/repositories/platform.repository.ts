import { getSql } from '../connection'
import { PlatformEntity, InsertPlatform } from '../types'

export const platformRepository = {
  findAll: async (): Promise<PlatformEntity[]> => {
    const sql = getSql()
    const rows = await sql`SELECT * FROM platforms ORDER BY id`
    return rows as unknown as PlatformEntity[]
  },

  findById: async (id: number): Promise<PlatformEntity | undefined> => {
    const sql = getSql()
    const rows = await sql`SELECT * FROM platforms WHERE id = ${id}`
    return rows[0] as unknown as PlatformEntity | undefined
  },

  findByName: async (name: string): Promise<PlatformEntity | undefined> => {
    const sql = getSql()
    const rows = await sql`SELECT * FROM platforms WHERE name = ${name}`
    return rows[0] as unknown as PlatformEntity | undefined
  },

  create: async (dto: InsertPlatform): Promise<PlatformEntity> => {
    const sql = getSql()
    const rows = await sql`INSERT INTO platforms ${sql(dto)} RETURNING *`
    return rows[0] as unknown as PlatformEntity
  },

  upsert: async (dto: InsertPlatform): Promise<PlatformEntity> => {
    const sql = getSql()
    const rows = await sql`
      INSERT INTO platforms (name, display_name, color, icon)
      VALUES (${dto.name}, ${dto.display_name}, ${dto.color}, ${dto.icon})
      ON CONFLICT (name) DO UPDATE SET
        display_name = EXCLUDED.display_name,
        color = EXCLUDED.color,
        icon = EXCLUDED.icon
      RETURNING *
    `
    return rows[0] as unknown as PlatformEntity
  },

  delete: async (id: number): Promise<boolean> => {
    const sql = getSql()
    const result = await sql`DELETE FROM platforms WHERE id = ${id}`
    return result.count > 0
  }
}
