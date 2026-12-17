# API Sentinel

API Sentinel is a starting point for a web app that monitors API uptime and response times.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The health endpoint is available at `/api/health`.

## Project layout

- `src/app` contains routes and layouts.
- `src/components` contains reusable UI, grouped by dashboard and shared UI.
- `src/lib`, `src/server`, and `src/types` are for shared utilities, server code, and TypeScript types.
- `worker` is reserved for the future monitoring process.
- `prisma` is reserved for the future database schema.
