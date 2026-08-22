import { formatDuration, formatTime } from '../lib/format'
import type { Incident } from '../types'

interface HandoffPanelProps {
  incidents: Incident[]
}

export function HandoffPanel({ incidents }: HandoffPanelProps) {
  const active = incidents.filter((incident) => incident.status !== 'resolved')

  return (
    <section className="panel handoff-panel">
      <h2>Commander handoff</h2>
      <p>Active incidents that need clear ownership and postmortem notes.</p>
      <div className="handoff-list">
        {active.map((incident) => (
          <article key={incident.id}>
            <strong>{incident.commander}</strong>
            <span>{incident.id} · {incident.title}</span>
            <small>
              Open {formatDuration(incident.startedAt, incident.updatedAt)} · updated {formatTime(incident.updatedAt)}
            </small>
          </article>
        ))}
      </div>
    </section>
  )
}
