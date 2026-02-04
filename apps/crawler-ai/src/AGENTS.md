# Crawler-AI Workspace Knowledge Base

## OVERVIEW

Cron job service: crawl platforms → clean data → AI summarize → persist to Postgres via @trending/shared/db.

## STRUCTURE

```
src/
├── index.ts              # [ENTRY] Batch ID gen → DB insert → runWeiboCrawler()
├── config/index.ts       # ENV vars (cron intervals, LLM settings, platform configs)
├── crawler/
│   ├── base.ts           # Abstract BaseCrawler class
│   ├── index.ts          # Unified crawl() / crawlAll() dispatcher
│   ├── weibo.ts          # ✅ PlaywrightCrawler + cookie injection (IMPLEMENTED)
│   ├── zhihu.ts          # ⚠️ Stub - "Not implemented"
│   └── xiaohongshu.ts    # ⚠️ Stub - "Not implemented"
├── ai/
│   ├── index.ts          # Re-exports summarize & SummarizeResult
│   └── summary.ts        # DeepSeek API → Chinese summary + keywords
└── cleaner/
    └── index.ts          # normalizeTitle(), cleanHeat(), processBatchItems()
```

## WHERE TO LOOK

| Task | File | Notes |
|------|------|-------|
| Cron entry point | `index.ts` | Calls `runWeiboCrawler()` directly (no scheduler yet) |
| Weibo crawler | `crawler/weibo.ts` | Uses Crawlee PlaywrightCrawler with cookie injection |
| AI summary | `ai/summary.ts` | DeepSeek completion with JSON mode |
| Data cleaning | `cleaner/index.ts` | Normalize titles, parse heat strings |
| Config | `config/index.ts` | Intervals, timeouts, API keys |

## KEY PATTERNS

1. **Crawl → Clean → AI flow**: `crawler output → cleaner.normalize → ai.summarize → db.insert`
2. **Crawlee framework**: PlaywrightCrawler with `addCookies()` for authenticated requests
3. **Batch tracking**: `genBatchId()` + `insertBatch()` + `updateBatchItems()` for audit trail
4. **DeepSeek prompts**: Chinese summarization with `response_format: { type: "json_object" }`

## ANTI-PATTERNS

1. **Empty scheduler** - `scheduler/index.ts` exists but is empty. Cron not wired; `index.ts` runs manually.
2. **Stub crawlers** - `zhihu.ts` and `xiaohongshu.ts` return "Not implemented" errors.
3. **Architectural mismatch** - `crawler/index.ts` expects `WeiboCrawler` class, but `weibo.ts` exports `runWeiboCrawler()` function.

## GOTCHAS

- Browser state: `apps/crawler-ai/storage/` (user data dir for Playwright)
- ENV: DeepSeek API key required in `.env`
- Output: `ai/summary.ts` returns `{ summary, keywords }` object
