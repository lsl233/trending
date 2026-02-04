# PROJECT KNOWLEDGE BASE

**Generated:** 2026-02-04
**Commit:** d4fe401 (feat(crawler): 重构微博爬虫使用 Crawlee 框架)
**Branch:** main

## OVERVIEW

Bun monorepo for Chinese hotlist crawling, AI analysis, and web display. Three workspaces: cron job crawler (crawler-ai), Hono web app (web), and shared types/db package.

## STRUCTURE

```
trending/
├── apps/
│   ├── crawler-ai/     # Cron job: crawl → clean → AI → DB
│   │   └── src/
│   │       ├── index.ts      [ENTRY]
│   │       ├── crawler/      # Platform crawlers (weibo, zhihu...)
│   │       ├── ai/           # DeepSeek summary
│   │       ├── cleaner/      # Data normalization
│   │       ├── scheduler/    [EMPTY - needs impl or removal]
│   │       └── config/
│   └── web/            # Hono web app (port 3002)
│       └── src/
│           ├── index.ts      [ENTRY]
│           ├── app.ts        [Hono factory]
│           ├── routes/       # api/ + pages/
│           ├── views/        # JSX components
│           ├── services/     # Business logic
│           └── models/       # Database models
└── packages/shared/    # Shared types + postgres
    └── src/
        ├── types.ts
        └── db/           # connection + schema
```

## WHERE TO LOOK

| Task | Location | Notes |
|------|----------|-------|
| Add platform crawler | `apps/crawler-ai/src/crawler/` | Follow weibo.ts pattern |
| Web routes | `apps/web/src/routes/` | api/ for JSON, pages/ for SSR |
| AI prompts | `apps/crawler-ai/src/ai/` | DeepSeek integration |
| Database ops | `packages/shared/src/db/` | Raw postgres (no ORM) |
| Types | `packages/shared/src/types.ts` | Platform, CrawlBatch, TrendingTopic |

## ANTI-PATTERNS (THIS PROJECT)

1. **Empty scheduler directory** - `apps/crawler-ai/src/scheduler/index.ts` exists but is empty. Either implement or remove.

2. **Missing package.json** - `packages/shared/` lacks `package.json` with `name`, `version`, `exports`. Workspace inference works but is fragile.

3. **No test files** - Vitest configured in all workspaces but zero test files exist.

4. **Bun-only dev** - `bun run --hot` ties development to Bun runtime. Not portable to Node.js.

5. **Shell background processes** - `dev` script uses `&` instead of `concurrently` for parallel CSS/JS watch.

## CONVENTIONS

- **Path aliases**: `@/*` → `./src/*`, `@trending/shared` → shared package
- **TypeScript**: Strict mode, ES2020 target, `react-jsx` for Hono views
- **Style**: `.type.ts` suffix for types, `.model.ts` for DB models, `.service.ts` for business logic
- **Bundler**: `@tailwindcss/cli` directly (no PostCSS config)
- **Database**: Raw `postgres` driver (no ORM)

## BUILD & TEST

```bash
# Install all
bun install

# Dev (both apps concurrently)
bun run dev
bun run dev:ai   # crawler-ai only
bun run dev:web  # web only

# Build
bun run build           # all
bun run build:ai        # tsc → dist/
bun run build:css       # tailwind → static/css
bun run build:js         # bun build → static/js

# Test (infra exists, no tests yet)
bun run test --recursive
```

## UNIQUE STYLES

- **No ORM** - Raw SQL via `postgres` driver in shared/db
- **Hono for both API + SSR** - JSX views, not React SPA
- **Crawlee framework** - Playwright/Puppeteer wrapper for crawlers
- **DeepSeek for summaries** - AI analysis of trending topics
- **Cron via node-cron** - Scheduler runs crawlers on schedule

## GOTCHAS

- Port 3002 (not 3000) for web app per `apps/web/src/index.ts`
- CLAUDE.md mentions port 3000 - outdated
- `packages/shared/` needs proper `package.json` for production deployment
- Crawler output goes to `apps/crawler-ai/storage/` (Playwright user data)
- No CI/CD - all builds/manual tests run locally
