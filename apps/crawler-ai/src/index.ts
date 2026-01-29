// crawler-ai 入口
import { initSchema, getSql, closeDatabase } from '@trending/shared/db'
import { crawlAll } from './crawler'
import { summarize } from './ai'
import { startScheduler, addTask } from './scheduler'
import { config } from './config'

// 主爬取任务
async function runCrawlTask(): Promise<void> {
  console.log('Starting crawl task...')

  try {
    // 1. 爬取所有平台
    const results = await crawlAll()

    for (const result of results) {
      if (!result.success) {
        console.error(`Crawl failed for ${result.platform}: ${result.error}`)
        continue
      }

      console.log(`Crawled ${result.items.length} items from ${result.platform}`)

      // 2. AI 总结
      if (result.items.length > 0) {
        const summary = await summarize(
          result.items.map((item) => ({
            title: item.title,
            content: item.title,
          }))
        )
        console.log(`Summary for ${result.platform}:`, summary)
      }
    }
  } catch (error) {
    console.error('Crawl task failed:', error)
  }
}

// 启动
async function main(): Promise<void> {
  console.log('Starting crawler-ai service...')

  // 初始化数据库
  await initSchema()
  console.log('Database initialized')

  // 注册任务
  addTask(runCrawlTask)

  // 启动定时器
  startScheduler()

  // 立即执行一次
  await runCrawlTask()
}

// 优雅退出
process.on('SIGINT', async () => {
  console.log('Shutting down...')
  await closeDatabase()
  process.exit(0)
})

process.on('SIGTERM', async () => {
  console.log('Shutting down...')
  await closeDatabase()
  process.exit(0)
})

main().catch(console.error)
