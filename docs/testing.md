# Testing Strategy

LogPulse uses Vitest and Testing Library.

## Unit Tests

Selector tests cover:

- Incident filtering
- Severity and status counts
- Service lookup fallback behavior
- Risk ranking
- Open and overdue action counts

## Interaction Tests

App tests cover:

- Applying a saved incident view
- Opening the new incident modal
- Focusing the first field
- Closing the modal with Escape

## Commands

```bash
pnpm lint
pnpm test
pnpm build
```
