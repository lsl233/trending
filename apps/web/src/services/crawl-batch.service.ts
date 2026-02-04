import { crawlBatchRepository } from '@trending/db'
import type { CrawlBatch } from '@trending/db/types'

export const crawlBatchService = {
  getLatestBatch: async (): Promise<CrawlBatch | undefined> => {
    return crawlBatchRepository.findLatest()
  }
}
