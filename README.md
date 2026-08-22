# LogPulse Incident Command

LogPulse Incident Command is a React and TypeScript operations dashboard for incident response teams.
It tracks active incidents, service ownership, correlated telemetry signals, commander handoffs, and
response actions using local seed data.

The project is public-safe: it contains no private logs, credentials, customer records, or external
service integrations.

## Features

- Incident metrics for active incidents, impacted users, latency, and overdue actions
- Search, severity, status, and service filters
- Saved incident views for common response slices
- Incident queue table with severity/status indicators
- Status board grouped by response state
- Risk ranking based on severity, user impact, and error rate
- Correlated signal timeline for errors, traffic, deploys, latency, and security events
- Response action tracker with overdue indicators
- Service ownership roster by owner, tier, and region
- New incident modal with first-field focus and Escape close
- Local persistence for incident filters
- Vitest coverage for selectors and app interactions
- GitHub Actions CI for lint, tests, and production build

## Tech Stack

- React
- TypeScript
- Vite
- Vitest
- Testing Library
- oxlint
- pnpm

## Getting Started

Install dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

Run tests:

```bash
pnpm test
```

Run lint:

```bash
pnpm lint
```

Build for production:

```bash
pnpm build
```

## Project Structure

```text
src/
  components/   Dashboard panels and interaction surfaces
  data/         Local incident, service, signal, action, and saved-view data
  hooks/        Local persistence and keyboard shortcuts
  lib/          Selectors, formatters, risk scoring, and action helpers
  test/         Vitest setup
  types.ts      Domain model
```

## Documentation

- [Architecture](docs/architecture.md)
- [Incident workflows](docs/workflows.md)
- [Testing strategy](docs/testing.md)

## License

MIT
