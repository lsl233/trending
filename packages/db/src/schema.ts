export const schema = `
-- 平台配置表
CREATE TABLE IF NOT EXISTS platforms (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  display_name VARCHAR(100) NOT NULL,
  color VARCHAR(20) NOT NULL,
  icon VARCHAR(10) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 爬取批次表
CREATE TABLE IF NOT EXISTS crawl_batches (
  id SERIAL PRIMARY KEY,
  platform VARCHAR(50) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',
  started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP,
  topic_count INTEGER DEFAULT 0,
  ai_summary TEXT,
  error_message TEXT
);

-- 热榜话题表
CREATE TABLE IF NOT EXISTS trending_topics (
  id SERIAL PRIMARY KEY,
  platform VARCHAR(50) NOT NULL,
  title VARCHAR(500) NOT NULL,
  url VARCHAR(1000) NOT NULL,
  heat VARCHAR(100),
  metadata JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(platform, url)
);

-- 话题历史表（关联批次）
CREATE TABLE IF NOT EXISTS trending_history (
  id SERIAL PRIMARY KEY,
  topic_id INTEGER NOT NULL REFERENCES trending_topics(id) ON DELETE CASCADE,
  batch_id INTEGER NOT NULL REFERENCES crawl_batches(id) ON DELETE CASCADE,
  rank INTEGER NOT NULL,
  heat_at_crawl VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 报告归档表
CREATE TABLE IF NOT EXISTS report_archive (
  id SERIAL PRIMARY KEY,
  batch_id VARCHAR(20) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 索引
CREATE INDEX IF NOT EXISTS idx_trending_topics_platform ON trending_topics(platform);
CREATE INDEX IF NOT EXISTS idx_trending_topics_created_at ON trending_topics(created_at);
CREATE INDEX IF NOT EXISTS idx_crawl_batches_platform ON crawl_batches(platform);
CREATE INDEX IF NOT EXISTS idx_crawl_batches_started_at ON crawl_batches(started_at);
CREATE INDEX IF NOT EXISTS idx_trending_history_batch ON trending_history(batch_id);
CREATE INDEX IF NOT EXISTS idx_report_archive_batch_id ON report_archive(batch_id);
`

export async function initSchema(): Promise<void> {
  const { getSql } = await import('./connection')
  const sql = getSql()
  await sql.unsafe(schema)
}
