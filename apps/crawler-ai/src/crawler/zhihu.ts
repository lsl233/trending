// 知乎爬虫
import type { CrawlerResult } from './base'
import { BaseCrawler } from './base'

export class ZhihuCrawler extends BaseCrawler {
  async crawl(): Promise<CrawlerResult> {
    // TODO: 实现知乎热榜爬取
    return {
      platform: 'zhihu',
      items: [],
      success: false,
      error: 'Not implemented',
    }
  }
}
