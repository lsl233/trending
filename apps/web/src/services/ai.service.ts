import { hotApi, searchApi, summaryApi, agentApi } from '@/lib/api'

export const hotTopicService = {
  async getAllPlatforms() {
    return hotApi.getAll()
  },
  async getPlatform(platform: 'weibo' | 'zhihu') {
    return hotApi.getPlatform(platform)
  },
  async crawlAndIndex() {
    return hotApi.crawl()
  },
}

export const searchService = {
  async search(query: string) {
    return searchApi.search(query)
  },
  async ragQuery(question: string) {
    return searchApi.ragQuery(question)
  },
}

export const summaryService = {
  async summarize(urls: string[]) {
    return summaryApi.summarize(urls)
  },
  async aggregate(urls: string[]) {
    return summaryApi.aggregate(urls)
  },
}

export const agentService = {
  async ask(question: string) {
    return agentApi.ask(question)
  },
  async compare(topics: string[]) {
    return agentApi.compare(topics)
  },
  async summarize(platform?: 'weibo' | 'zhihu' | 'all') {
    return agentApi.summarize(platform)
  },
}
