// 数据清洗模块

export function cleanTitle(title: string): string {
  return title.trim().replace(/\s+/g, ' ')
}

export function cleanContent(content: string): string {
  return content
    .trim()
    .replace(/[\r\n]+/g, '\n')
    .replace(/\s+/g, ' ')
    .slice(0, 5000) // 限制长度
}

export function extractHeat(heat: string | number | undefined): string | undefined {
  if (!heat) return undefined
  const str = String(heat)
  // 提取数字 + 单位
  const match = str.match(/[\d.]+[万千万亿]?|[\d,]+/)
  return match ? match[0] : undefined
}

export function cleanItems<T extends { title?: string; content?: string; heat?: unknown }>(
  items: T[]
): T[] {
  return items
    .filter((item) => item.title && item.title.length > 0)
    .map((item) => ({
      ...item,
      title: item.title ? cleanTitle(item.title) : item.title,
      content: item.content ? cleanContent(item.content) : item.content,
      heat: typeof item.heat === 'string' || typeof item.heat === 'number' ? extractHeat(item.heat) : item.heat,
    }))
}
