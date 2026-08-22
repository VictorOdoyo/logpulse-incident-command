import { getRiskScore, getTopRiskIncidents } from '../lib/incidentSelectors'
import type { Incident } from '../types'

interface RiskPanelProps {
  incidents: Incident[]
}

export function RiskPanel({ incidents }: RiskPanelProps) {
  return (
    <section className="panel risk-panel" id="reports">
      <h2>Risk ranking</h2>
      <p>Highest priority incidents by severity, users affected, and error rate.</p>
      <div className="risk-list">
        {getTopRiskIncidents(incidents).map((incident) => (
          <article key={incident.id}>
            <strong>{incident.id}</strong>
            <span>{incident.title}</span>
            <meter min={0} max={200} value={getRiskScore(incident)} aria-label={`${incident.id} risk score`} />
            <small>Risk score {getRiskScore(incident)}</small>
          </article>
        ))}
      </div>
    </section>
  )
}
