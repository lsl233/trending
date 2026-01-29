// API 客户端配置
const AI_API_URL = process.env.AI_API_URL || 'http://localhost:3001'

interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  [key: string]: unknown
}

async function fetchApi<T>(path: string, options?: RequestInit): Promise<ApiResponse<T>> {
  const url = `${AI_API_URL}${path}`
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  })

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`)
  }

  return (await response.json()) as ApiResponse<T>
}

// 热榜 API
export const hotApi = {
  getAll: () => fetchApi<unknown[]>('/hot'),
  getPlatform: (platform: string) => fetchApi<unknown[]>(`/hot?platform=${platform}`),
  crawl: () => fetchApi<{ indexed: number }>('/hot/crawl', { method: 'POST' }),
}

// 搜索 API
export const searchApi = {
  search: (query: string) => fetchApi<{ results: unknown[] }>(`/search?q=${encodeURIComponent(query)}`),
  ragQuery: (question: string) => fetchApi<{ answer: string; sources: unknown[] }>('/search/rag', {
    method: 'POST',
    body: JSON.stringify({ question }),
  }),
}

// 总结 API
export const summaryApi = {
  summarize: (urls: string[]) => fetchApi<{ data: unknown[] }>('/summary', {
    method: 'POST',
    body: JSON.stringify({ urls }),
  }),
  aggregate: (urls: string[]) => fetchApi<{ analysis: string }>('/summary/aggregate', {
    method: 'POST',
    body: JSON.stringify({ urls }),
  }),
}

// Agent API
export const agentApi = {
  ask: (question: string) => fetchApi<{ answer: string }>('/agent/ask', {
    method: 'POST',
    body: JSON.stringify({ question }),
  }),
  compare: (topics: string[]) => fetchApi<{ analysis: string }>('/agent/compare', {
    method: 'POST',
    body: JSON.stringify({ topics }),
  }),
  summarize: (platform?: string) => fetchApi<{ summary: string }>('/agent/summary', {
    method: 'POST',
    body: JSON.stringify({ platform }),
  }),
}
