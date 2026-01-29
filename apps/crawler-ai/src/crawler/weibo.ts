// 微博爬虫
import type { CrawlerResult } from './base'
import { BaseCrawler } from './base'

export class WeiboCrawler extends BaseCrawler {
  async crawl(): Promise<CrawlerResult> {
    // TODO: 实现微博热搜爬取
    return {
      platform: 'weibo',
      items: [],
      success: false,
      error: 'Not implemented',
    }
  }
}
