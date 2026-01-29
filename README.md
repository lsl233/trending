# Trending Monorepo

热榜爬取 + AI 分析 + Web 展示的 Monorepo 项目。

## 项目结构

```
trending/
├── apps/
│   ├── crawler-ai/   # 后端服务 (端口 3001)
│   └── web/          # 前端 (端口 3000)
└── packages/
    └── shared/       # 共享类型定义
```

## 快速开始

```bash
# 根目录安装依赖
cd trending
bun install

# 配置环境变量
cd apps/crawler-ai && cp .env.example .env
# 编辑 .env 添加 DEEPSEEK_API_KEY

# 启动所有服务
bun run dev

# 或分别启动
bun run dev:ai  # crawler-ai (3001)
bun run dev:web # web (3000)
```

## 共享包

`@trending/shared` 包含:
- `Platform` 类型
- `CrawlResult` 接口
- `ApiResponse` 类型
- 平台配置常量

```typescript
import { PLATFORM_CONFIGS, type Platform } from '@trending/shared'
```

## 端口

| 服务 | 端口 | 说明 |
|------|------|------|
| crawler-ai | 3001 | AI 服务 API |
| web | 3000 | 前端页面 |

## 相关文档

- [crawler-ai](./apps/crawler-ai/README.md)
- [web](./apps/web/README.md)
