import type { Incident } from '../types'

const requiredNotes = ['Impact quantified', 'Timeline started', 'Owner assigned', 'Customer update drafted']

interface PostmortemPanelProps {
  incidents: Incident[]
}

export function PostmortemPanel({ incidents }: PostmortemPanelProps) {
  const candidates = incidents.filter((incident) => incident.severity !== 'low' && incident.status !== 'resolved')

  return (
    <section className="panel postmortem-panel">
      <h2>Postmortem readiness</h2>
      <p>High-impact incidents that need documentation before resolution.</p>
      <div className="postmortem-list">
        {candidates.map((incident) => (
          <article key={incident.id}>
            <strong>{incident.id}</strong>
            <span>{incident.title}</span>
            <ul>
              {requiredNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
