# Architecture

LogPulse is a client-side React dashboard organized around realistic incident-response data.

## Data Model

- Services describe ownership, tier, and region.
- Incidents describe severity, state, commander, impact, latency, and tags.
- Signals describe correlated telemetry and support events.
- Action items describe response tasks, owners, deadlines, and completion state.
- Saved views describe reusable filter presets.

## Runtime Shape

The app uses static seed data so it can run without credentials or external APIs. Business logic
lives in selector modules, while components focus on rendering and interaction.

## State

- Incident filters live in React state.
- Filter preferences are persisted to `localStorage`.
- Modal visibility is local UI state.
- Keyboard shortcuts are handled through a small reusable hook.
