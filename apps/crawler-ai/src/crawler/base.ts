// 爬虫基类
import type { Platform } from '@trending/shared'

export interface CrawledItem {
  title: string
  url: string
  heat?: string
  metadata?: Record<string, unknown>
}

export interface CrawlerResult {
  platform: Platform
  items: CrawledItem[]
  success: boolean
  error?: string
}

export interface CrawlerOptions extends RequestInit {
  timeout?: number
}

export abstract class BaseCrawler {
  protected platform: Platform

  constructor(platform: Platform) {
    this.platform = platform
  }

  abstract crawl(): Promise<CrawlerResult>

  protected async fetchWithTimeout(url: string, options: CrawlerOptions = {}): Promise<Response> {
    const controller = new AbortController()
    const id = setTimeout(() => controller.abort(), options.timeout || 30000)
    const response = await fetch(url, {
      signal: controller.signal,
      ...options
    })
    clearTimeout(id)
    return response
  }
}
