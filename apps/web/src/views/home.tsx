import { marked } from 'marked'
import { CrawlBatch } from '@/models/crawl-batch.model'
import type { FC } from 'hono/jsx'
import type { TrendingHistoryWithTopic } from '@/models/trending-history.model'
import { formatTime } from '@/utils/time'

export const Home: FC<{ latestBatch: CrawlBatch | null, histories: TrendingHistoryWithTopic[] }> = ({ latestBatch, histories }) => {
  if (!latestBatch) {
    return (
      <>
        <title>暂无数据</title>
        <div className="min-h-screen bg-white flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-slate-900 mb-4">暂无数据</h1>
            <p className="text-slate-500">请稍后再试</p>
          </div>
        </div>
      </>
    )
  }

  const htmlContent = marked.parse(latestBatch.aiSummary || '', { async: false }) as string

  return (
    <>
      <title>{latestBatch.aiSummary?.replace('## ', '') || '热榜分析'}</title>
      <link rel="stylesheet" href="/static/css/home.css" />

      <div className="min-h-screen bg-white">
        <div className="max-w-[1200px] mx-auto px-6 py-12 lg:grid lg:grid-cols-[340px_1fr] lg:gap-16">
          <aside className="mb-12 lg:mb-0 lg:sticky lg:top-12 lg:h-[calc(100vh-6rem)] lg:flex lg:flex-col">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-2 h-6 bg-orange-500 rounded-full"></span>
              <h2 className="text-sm font-bold tracking-widest text-slate-900 uppercase">
                榜单
              </h2>
            </div>

            <ul className="space-y-4 lg:flex-1 lg:overflow-y-auto">
                {histories.map((history, index) => (
                  <li key={history.id} className="group flex gap-4 items-center">
                    <span className="text-xs font-mono text-slate-300 mt-1 group-hover:text-orange-400 transition-colors">
                      {(index + 1).toString().padStart(2, '0')}
                    </span>

                    <a
                      href={`https://s.weibo.com${history.topicUrl}`}
                      target="_blank"
                      className="text-[15px] leading-snug text-slate-600 group-hover:text-orange-600 transition-colors line-clamp-1 flex-1"
                    >
                      {history.topicTitle}
                    </a>

                    <span className="group-hover:text-orange-400 text-slate-400">
                      {history.heatAtCrawl || '-'}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-slate-100 hidden lg:block">
                <p className="text-[12px] text-slate-400 leading-relaxed">
                  数据源自微博
                </p>
              </div>
            </aside>

          <main className="min-w-0">
            <article className="max-w-3xl md:max-w-full">
              <header className="mb-12">
                <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-8 leading-[1.2]">
                  {latestBatch.aiSummary?.replace('## ', '') || '热榜分析'}
                </h1>

                <div className="flex items-center justify-between pb-8 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div>
                      <div className="text-xs text-slate-400">发布于 {formatTime(latestBatch.startedAt, 'relative')}</div>
                    </div>
                  </div>
                </div>
              </header>

              <section
                className="prose prose-slate prose-lg max-w-none 
                prose-headings:font-bold prose-headings:tracking-tight
                prose-p:text-slate-700 prose-p:leading-relaxed
                prose-a:text-orange-600 prose-a:font-medium hover:prose-a:text-orange-500
                prose-img:rounded-3xl
                prose-strong:text-slate-900"
                dangerouslySetInnerHTML={{ __html: htmlContent }}
              />

              <footer className="mt-24 py-12 border-t border-slate-100">
                <div className="bg-slate-50 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="text-center md:text-left">
                    <h4 className="font-bold text-slate-900 mb-1">觉得这篇总结有帮助吗？</h4>
                    <p className="text-sm text-slate-500">点击热榜话题可以查看原始讨论</p>
                  </div>
                  <div className="flex gap-4">
                    <button className="px-6 py-2 bg-white border border-slate-200 rounded-full text-sm font-medium hover:shadow-sm transition-all">
                      分享洞察
                    </button>
                  </div>
                </div>
              </footer>
            </article>
          </main>
        </div>
      </div>
    </>
  )
}
