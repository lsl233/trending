import { runWeiboCrawler } from './crawler/weibo'
import { reportArchiveRepository } from '@trending/db'

function generateBatchId(): number {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  return Number(`${year}${month}${day}${hours}${minutes}`)
}

async function insertBatchId(batchId: number): Promise<void> {
  await reportArchiveRepository.insert(batchId)
}

const main = async () => {
  const batchId = generateBatchId()
  console.log('Generated batchId:', batchId)
  await insertBatchId(batchId)
  console.log('BatchId inserted into report_archive table')
  await runWeiboCrawler(batchId)
}

main().catch(console.error)