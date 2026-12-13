# Pola

A simple online shop for Sri Lanka: groceries, household items and goods from local makers, priced in LKR. Portfolio demo: sample data, no real payments.

## Run locally

Needs Node 22+ (Vercel uses Node 26) and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

| Script | Does |
| --- | --- |
| `pnpm dev` | Dev server |
| `pnpm build` | Production build |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | Generate route types, then `tsc --noEmit` |
| `pnpm test` | Unit tests (Vitest) |
