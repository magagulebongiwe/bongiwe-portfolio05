# Bongiwe Portfolio

Software engineering portfolio of Bongiwe Magagule, Software Engineer.

## Objectives

Present experience, projects, skills, education and achievements to recruiters, accurately and accessibly.

## Stack

Next.js (App Router), React, TypeScript (strict), Tailwind CSS, Motion, Lucide, Zod, Vitest, React Testing Library, Playwright, ESLint, Prettier, Docker, GitHub Actions, Vercel.

## Architecture and folders

Server components by default. The contact flow is: hook -> API route -> Zod schema -> delivery service.

- `src/app`: routes, API and error boundaries
- `src/components`: shared UI
- `src/features`: feature-specific client logic
- `src/services`: external calls
- `src/schemas`, `src/types`: validation and types
- `src/data`: verified portfolio content
- `src/lib`: constants and utilities
- `tests`: unit, integration and end-to-end

## Local development

Requires Node 22+.

    npm ci
    cp .env.example .env.local
    npm run dev

## Environment variables

`CONTACT_WEBHOOK_URL` (server only): endpoint receiving contact messages. Without it the API returns 503.

## Testing

    npm run lint
    npm run typecheck
    npm test
    npx playwright install --with-deps chromium && npm run test:e2e

## Docker

    docker compose up --build

## Production and deployment

`npm run build`, then use Docker to run the standalone output. For Vercel, import the repository and set the environment variable; Docker is not needed.

## Git workflow

Branch from `main` (for example `feat/navigation`) and use conventional commits: `feat:`, `fix:`, `test:`, `docs:`, `chore:`.
