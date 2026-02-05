import { PlaywrightCrawler } from 'crawlee'
import { trendingTopicRepository, reportArchiveRepository, trendingHistoryRepository } from '@trending/db'

interface WeiboTopic {
  rank: number
  title: string
  hotValue: number
  source: string
  url: string
}

export async function runWeiboCrawler(batchId: number) {
  const crawler = new PlaywrightCrawler({
    preNavigationHooks: [
      async ({ request, page }) => {
        await page.context().addCookies([
          {
            name: 'SUBP',
            value: '0033WrSXqPxfM725Ws9jqgMF55529P9D9W58fVH2OXae_edoDBP_l6rA5JpX5KMhUgL.Foq0eozE1K-fS022dJLoIEXLxKBLBonLB-BLxKBLBonL1-eLxK-LBKBLBKMLxK-L1-eL1-qLxKnLBo2LB-2t',
            domain: '.weibo.com',
            path: '/',
          },
        ])
      }
    ],
    async requestHandler({ sendRequest, request, page, enqueueLinks, log }) {
      page.on('console', (msg) => log.info(`浏览器日志: ${msg.text()}`))
      await page.waitForSelector('#pl_top_realtimehot tr td')
      const trendRowsLocator = page.locator('#pl_top_realtimehot tr')
      const trendingTopics: WeiboTopic[] = (await trendRowsLocator.evaluateAll((rows) => {
        return rows.map(row => {
          const cells = row.querySelectorAll('td')
          try {
            const rankText = cells[0]?.innerText.trim()
            const fullTitleText = cells[1]?.innerText.trim()
            if (!fullTitleText || !rankText) {
              return null
            }
            const [title, ...hotValueParts] = fullTitleText.split(' ')
            if (!hotValueParts.length) {
              return null
            }
            const link = cells[1].querySelector('a')?.href
            if (!link) return null
            const result = {
              rank: Number(rankText),
              title: title,
              hotValue: Number(hotValueParts[hotValueParts.length - 1]),
              source: 'weibo',
              url: link,
            }
            return result
          } catch (error) {
            console.error('浏览器日志:', error)
            return null
          }
        }).filter(Boolean)
      })).filter((t): t is WeiboTopic => t !== null)

      console.log(`爬取到 ${trendingTopics.length} 条微博话题`)

      let insertedCount = 0
      for (const topic of trendingTopics) {
        try {
          const { topic: savedTopic } = await trendingTopicRepository.upsert({
            source: topic.source,
            uniqueKey: topic.url,
            title: topic.title,
            url: topic.url
          })
          const insertedHistory = await trendingHistoryRepository.insert({
            topicId: savedTopic.id,
            batchId: Number(batchId),
            rank: topic.rank,
            hotScore: topic.hotValue,
            hotValueDisplay: topic.hotValue.toString(),
            metrics: JSON.stringify({
              hotValue: topic.hotValue,
            })
          })
          console.log(`已保存: `, savedTopic, insertedHistory)
          insertedCount++
        } catch (error) {
          console.error(`保存失败: `, topic, error)
        }
      }

      console.log(`成功保存 ${insertedCount} 条话题到数据库`)
    },
    maxRequestsPerCrawl: 50,
  })

  await crawler.run([{
    url: 'https://s.weibo.com/top/summary?cate=realtimehot'
  }])

  console.log('微博爬虫执行完成')
}
