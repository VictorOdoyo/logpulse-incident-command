import type { IncidentFilters as IncidentFiltersState } from '../lib/incidentSelectors'
import type { IncidentStatus, Service, Severity } from '../types'

const severities: Array<Severity | 'all'> = ['all', 'critical', 'high', 'medium', 'low']
const statuses: Array<IncidentStatus | 'all'> = ['all', 'open', 'triaging', 'mitigating', 'monitoring', 'resolved']

interface IncidentFiltersProps {
  filters: IncidentFiltersState
  services: Service[]
  onChange: (filters: IncidentFiltersState) => void
}

export function IncidentFilters({ filters, services, onChange }: IncidentFiltersProps) {
  return (
    <div className="filter-bar" aria-label="Incident filters">
      <label>
        Search
        <input
          value={filters.query}
          placeholder="Incident ID, title, commander, tag"
          onChange={(event) => onChange({ ...filters, query: event.target.value })}
        />
      </label>
      <label>
        Severity
        <select value={filters.severity} onChange={(event) => onChange({ ...filters, severity: event.target.value as Severity | 'all' })}>
          {severities.map((severity) => (
            <option key={severity} value={severity}>
              {severity}
            </option>
          ))}
        </select>
      </label>
      <label>
        Status
        <select value={filters.status} onChange={(event) => onChange({ ...filters, status: event.target.value as IncidentStatus | 'all' })}>
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </label>
      <label>
        Service
        <select value={filters.serviceId} onChange={(event) => onChange({ ...filters, serviceId: event.target.value })}>
          <option value="all">all</option>
          {services.map((service) => (
            <option key={service.id} value={service.id}>
              {service.name}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}
