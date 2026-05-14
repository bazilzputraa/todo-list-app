# todo-list-app

## Next.js 16 (breaking changes possible)

This is NOT the Next.js version your training data knows. APIs, conventions, and file structure may differ. If something looks off, consult `node_modules/next/dist/docs/` before writing code. Heed deprecation notices.

## Commands

| Command | Action |
|---|---|
| `npm run dev` | Start dev server (localhost:3000) |
| `npm run build` | Production build |
| `npm run lint` | ESLint (`core-web-vitals` + TypeScript rules) |

No test, typecheck, or format scripts exist. No CI config.

## Architecture

- **App Router** — entrypoint is `app/layout.tsx` → `app/page.tsx`
- **Path alias** — `@/*` maps to project root
- **Tailwind v4** — CSS-first config (no `tailwind.config.*`). Theme variables via `@theme inline` in CSS. PostCSS plugin is `@tailwindcss/postcss` (not the classic `tailwindcss`).
- **Next.js config** — `next.config.ts`, empty defaults
- **ESLint** — `eslint.config.mjs`, extends `core-web-vitals` + `typescript` from `eslint-config-next`
