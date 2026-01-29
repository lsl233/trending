import { Hono } from 'hono'
import { hotTopicService, searchService, summaryService, agentService } from '@/services'

const app = new Hono()

// 热榜相关
app.get('/hot', async (c) => {
  const platform = c.req.query('platform') as 'weibo' | 'zhihu' | undefined
  if (platform) return c.json(await hotTopicService.getPlatform(platform))
  return c.json(await hotTopicService.getAllPlatforms())
})

app.post('/hot/crawl', async (c) => c.json(await hotTopicService.crawlAndIndex()))

// 搜索相关
app.get('/search', async (c) => {
  const query = c.req.query('q')
  if (!query) return c.json({ success: false, error: '缺少搜索关键词' }, 400)
  return c.json(await searchService.search(query))
})

app.post('/search/rag', async (c) => {
  const { question } = await c.req.json()
  if (!question) return c.json({ success: false, error: '缺少问题' }, 400)
  return c.json(await searchService.ragQuery(question))
})

// 总结相关
app.post('/summary', async (c) => {
  const { urls } = await c.req.json()
  if (!urls || !Array.isArray(urls)) return c.json({ success: false, error: '缺少 URLs' }, 400)
  return c.json(await summaryService.summarize(urls))
})

app.post('/summary/aggregate', async (c) => {
  const { urls } = await c.req.json()
  if (!urls || !Array.isArray(urls)) return c.json({ success: false, error: '缺少 URLs' }, 400)
  return c.json(await summaryService.aggregate(urls))
})

// Agent 相关
app.post('/agent/ask', async (c) => {
  const { question } = await c.req.json()
  if (!question) return c.json({ success: false, error: '缺少问题' }, 400)
  return c.json(await agentService.ask(question))
})

app.post('/agent/compare', async (c) => {
  const { topics } = await c.req.json()
  if (!topics || !Array.isArray(topics)) return c.json({ success: false, error: '缺少 topics' }, 400)
  return c.json(await agentService.compare(topics))
})

app.post('/agent/summary', async (c) => {
  const { platform } = await c.req.json()
  return c.json(await agentService.summarize(platform))
})

export default app
