import { formatNumber, formatPercent, formatTime } from '../lib/format'
import { getServiceName } from '../lib/incidentSelectors'
import type { Incident, Service } from '../types'

interface IncidentQueueProps {
  incidents: Incident[]
  services: Service[]
}

export function IncidentQueue({ incidents, services }: IncidentQueueProps) {
  if (incidents.length === 0) {
    return (
      <div className="empty-state">
        <strong>No incidents match these filters</strong>
        <span>Adjust search, severity, status, or service to widen the queue.</span>
      </div>
    )
  }

  return (
    <div className="table-wrap">
      <table className="incident-table">
        <thead>
          <tr>
            <th>Incident</th>
            <th>Service</th>
            <th>Severity</th>
            <th>Status</th>
            <th>Commander</th>
            <th>Impact</th>
            <th>Updated</th>
          </tr>
        </thead>
        <tbody>
          {incidents.map((incident) => (
            <tr key={incident.id}>
              <td>
                <strong>{incident.title}</strong>
                <span>{incident.id}</span>
              </td>
              <td>{getServiceName(services, incident.serviceId)}</td>
              <td>
                <span className={`badge severity-${incident.severity}`}>{incident.severity}</span>
              </td>
              <td>
                <span className="badge status">{incident.status}</span>
              </td>
              <td>{incident.commander}</td>
              <td>
                <strong>{formatNumber(incident.affectedUsers)}</strong>
                <span>{formatPercent(incident.errorRate)} errors</span>
              </td>
              <td>{formatTime(incident.updatedAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
