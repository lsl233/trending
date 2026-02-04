
import { PlaywrightCrawler, Dataset } from 'crawlee';

export async function runWeiboCrawler(batchId: string) {

  // CheerioCrawler crawls the web using HTTP requests
  // and parses HTML using the Cheerio library.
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
        ]);
      }
    ],
    // Use the requestHandler to process each of the crawled pages.
    async requestHandler({ sendRequest, request, page, enqueueLinks, log }) {
      page.on('console', (msg) => log.info(`浏览器日志: ${msg.text()}`))
      await page.waitForSelector('#pl_top_realtimehot tr td')
      const trendRowsLocator = page.locator('#pl_top_realtimehot tr')
      const trendingTopics = await trendRowsLocator.evaluateAll((rows) => {
        return rows.map(row => {
          const cells = row.querySelectorAll('td');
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
            const result = {
              rank: Number(rankText),
              title: title,
              hotValue: Number(hotValueParts[hotValueParts.length - 1]),
              source: 'weibo',
              url: link,
            }
            return result;
          } catch (error) {
            console.error('浏览器日志:', error);
            return null
          }
        }).filter(Boolean)
      })

      console.log(trendingTopics, 'trendingTopics')
    },
    // headless: false,

    // Let's limit our crawls to make our tests shorter and safer.
    maxRequestsPerCrawl: 50,

  });

  // Add first URL to the queue and start the crawl.
  await crawler.run([{
    url: 'https://s.weibo.com/top/summary?cate=realtimehot'
  }]);
}
