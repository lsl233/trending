# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Trending Monorepo - A Chinese hotlist crawling, AI analysis, and web display platform. Crawls trending topics from Weibo, Zhihu, Hupu, Douyin, Bilibili, analyzes them with AI, and displays results in a clean web interface.

## Commands

```bash
# Root level - monorepo commands
bun install              # Install dependencies
bun run dev:ai           # Start crawler-ai (cron job, no API)
bun run dev:web          # Start web app
bun run build            # Build all apps
bun run test             # Run tests

# Crawler-ai (cd apps/crawler-ai)
bun run dev              # Run with hot reload
bun run build            # Build TypeScript
bun start                # Run production

# Web app (cd apps/web)
bun run dev              # Development with hot reload (CSS + JS)
bun run build:css        # Build Tailwind CSS
bun run build:js         # Build JavaScript
bun run build            # Build everything
```

## Architecture

```
trending/
├── apps/
│   ├── crawler-ai/      # Cron job service (crawl → clean → AI → save)
│   │   ├── src/
│   │   │   ├── crawler/   # Platform crawlers (weibo, zhihu, xiaohongshu...)
│   │   │   ├── ai/        # AI summary (DeepSeek API)
│   │   │   ├── cleaner/   # Data cleaning
│   │   │   ├── scheduler/ # Cron job scheduler
│   │   │   └── config/    # Configuration
│   │   └── .env           # DATABASE_URL, DEEPSEEK_API_KEY
│   └── web/              # Hono web app (port 3002)
│       └── src/
│           ├── routes/    # API endpoints & pages
│           ├── views/     # Hono JSX components
│           ├── services/  # Business logic
│           └── ...
└── packages/shared/      # Shared types & db utilities
    └── src/
        ├── types.ts       # Platform, CrawlBatch, TrendingTopic types
        └── db/            # schema.ts, connection.ts
```

### Key Patterns

- **Crawler-ai**: Cron job (no API) - crawls on schedule, saves to shared DB
- **Web**: Reads from same database, provides API + UI
- **Shared**: Database connection, schema, and types shared between apps
- **Path Aliases**: `@/*` → `./src/*`, `@trending/shared` → shared package

### Environment Variables

```bash
# apps/crawler-ai/.env
DATABASE_URL=postgresql://user:pass@host:port/db
DEEPSEEK_API_KEY=xxx
CRAWLER_INTERVAL=0 */6 * * *  # Every 6 hours

# apps/web/.env
DATABASE_URL=postgresql://user:pass@host:port/db
```

### Important Notes

- Database uses raw `postgres` driver (not ORM)
- Web app runs on **port 3002**
- Crawler-ai is a **cron job service** (no HTTP API)
