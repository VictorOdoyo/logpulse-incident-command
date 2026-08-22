import { countByStatus } from '../lib/incidentSelectors'
import type { Incident, IncidentStatus } from '../types'

const lanes: IncidentStatus[] = ['open', 'triaging', 'mitigating', 'monitoring', 'resolved']

interface StatusBoardProps {
  incidents: Incident[]
}

export function StatusBoard({ incidents }: StatusBoardProps) {
  const counts = countByStatus(incidents)

  return (
    <section className="panel board-panel" id="overview">
      <h2>Status board</h2>
      <p>Live operational lanes grouped by response state.</p>
      <div className="status-board">
        {lanes.map((lane) => (
          <article className="lane" key={lane}>
            <header>
              <span>{lane}</span>
              <strong>{counts[lane]}</strong>
            </header>
            {incidents
              .filter((incident) => incident.status === lane)
              .map((incident) => (
                <div className="lane-card" key={incident.id}>
                  <strong>{incident.id}</strong>
                  <span>{incident.title}</span>
                </div>
              ))}
          </article>
        ))}
      </div>
    </section>
  )
}
