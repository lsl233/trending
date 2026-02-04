import postgres from 'postgres'

let sql: postgres.Sql | null = null

export function getDatabaseUrl(): string {
  const url = process.env.DATABASE_URL
  if (!url) {
    throw new Error('DATABASE_URL environment variable is not set')
  }
  return url
}

export function getSql(): postgres.Sql {
  if (!sql) {
    sql = postgres(getDatabaseUrl(), {
      transform: postgres.toCamel,
      max: 10,
      idle_timeout: 20,
      connect_timeout: 10
    })
  }
  return sql
}

export async function closeDatabase(): Promise<void> {
  if (sql) {
    await sql.end()
    sql = null
  }
}

export async function testConnection(): Promise<boolean> {
  try {
    const db = getSql()
    await db`SELECT 1`
    return true
  } catch {
    return false
  }
}
