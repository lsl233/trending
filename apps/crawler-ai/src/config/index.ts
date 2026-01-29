// 配置文件
export const config = {
  // 爬虫定时配置 (cron 格式)
  crawler: {
    interval: process.env.CRAWLER_INTERVAL || '0 */6 * * *', // 默认每 6 小时
    timeout: parseInt(process.env.CRAWLER_TIMEOUT || '30000'),
  },
  // LLM 配置
  llm: {
    apiUrl: process.env.DEEPSEEK_API_URL || 'https://api.deepseek.com/chat/completions',
    apiKey: process.env.DEEPSEEK_API_KEY || '',
    model: process.env.DEEPSEEK_MODEL || 'deepseek-chat',
  },
  // 平台配置
  platforms: ['weibo', 'zhihu', 'xiaohongshu', 'douyin', 'bilibili'] as const,
}
