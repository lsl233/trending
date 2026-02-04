# AGENTS.md - apps/web

## OVERVIEW

Hono web app serving SSR pages + JSON APIs on port 3002.

## STRUCTURE

```
apps/web/src/
├── index.ts          [ENTRY - port 3002]
├── app.ts            [ENTRY - Hono factory]
├── assets/           # Source CSS/JS → static/ after build
├── lib/              # DB connection, helpers
├── middleware/       # Auth, caching
├── models/           # .model.ts files
├── routes/
│   ├── api/          # JSON endpoints (.route.ts)
│   └── pages/        # SSR routes (.route.tsx)
├── services/         # Business logic (.service.ts)
├── types/            # Type definitions (.type.ts)
├── utils/            # Helpers
└── views/            # JSX components
```

## WHERE TO LOOK

| Task | Location |
|------|----------|
| SSR page | `routes/pages/*.route.tsx` + `views/*.tsx` |
| API endpoint | `routes/api/*.route.ts` |
| DB query | `models/*.model.ts` |
| Business logic | `services/*.service.ts` |

## KEY PATTERNS

**Route → Service → Model:**
```
routes/api/ranking.route.ts → services/ranking.service.ts → models/*.model.ts
```

**SSR route:**
```typescript
export const aboutPage: Page = (c) => c.render(<About />);
```

## CONVENTIONS

- Suffixes: `.model.ts`, `.type.ts`, `.service.ts`, `.route.ts`/`.route.tsx`
- Path aliases: `@/*` → `./src/*`, `@trending/shared` → shared package

## ANTI-PATTERNS

1. **Mixed suffixes** - `.type.ts` vs `.model.ts` inconsistency
2. **assets/ vs static/** - Source vs build output confusion
3. **No ESLint/Prettier** - Linting not configured
4. **Bun-only dev** - `--hot` ties to Bun runtime
5. **Inconsistent exports** - Named vs default exports mixed
