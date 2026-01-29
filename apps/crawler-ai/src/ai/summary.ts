// AI 总结模块
import { config } from '../config'

export interface SummarizeResult {
  summary: string
  keywords: string[]
}

export async function summarize(items: { title: string; content: string }[]): Promise<SummarizeResult> {
  const content = items.map((i) => `- ${i.title}`).join('\n')

  const prompt = `请用简洁的中文总结以下热点话题，并提取 3-5 个关键词：

${content}

请用以下格式返回：
总结：xxx
关键词：xxx, xxx, xxx`

  const response = await fetch(config.llm.apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.llm.apiKey}`,
    },
    body: JSON.stringify({
      model: config.llm.model,
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
    }),
  })

  if (!response.ok) {
    throw new Error(`AI API error: ${response.statusText}`)
  }

  const data = await response.json()
  const text = data.choices?.[0]?.message?.content || ''

  // 简单解析
  const summaryMatch = text.match(/总结：(.+)/)
  const keywordsMatch = text.match(/关键词：(.+)/)

  return {
    summary: summaryMatch?.[1] || text.slice(0, 200),
    keywords: keywordsMatch?.[1]?.split(',').map((k: string) => k.trim()) || [],
  }
}
