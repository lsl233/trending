// 爬虫统一入口
import type { Platform } from '@trending/shared'
import { WeiboCrawler } from './weibo'
import { ZhihuCrawler } from './zhihu'
import { XiaohongshuCrawler } from './xiaohongshu'
import type { CrawlerResult, BaseCrawler } from './base'

const crawlers: Record<Platform, new (platform: Platform) => BaseCrawler> = {
  weibo: WeiboCrawler,
  zhihu: ZhihuCrawler,
  xiaohongshu: XiaohongshuCrawler,
  hupu: WeiboCrawler, // 暂用微博占位
  douyin: WeiboCrawler, // 暂用微博占位
  bilibili: WeiboCrawler, // 暂用微博占位
  all: WeiboCrawler, // 暂用微博占位
}

export async function crawl(platform: Platform): Promise<CrawlerResult> {
  const CrawlerClass = crawlers[platform]
  if (!CrawlerClass) {
    return {
      platform,
      items: [],
      success: false,
      error: `Unknown platform: ${platform}`,
    }
  }
  const crawler = new CrawlerClass(platform)
  return crawler.crawl()
}

export async function crawlAll(): Promise<CrawlerResult[]> {
  const platforms = Object.keys(crawlers) as Platform[]
  const results = await Promise.all(platforms.map((p) => crawl(p)))
  return results.filter((r) => r.platform !== 'all')
}
