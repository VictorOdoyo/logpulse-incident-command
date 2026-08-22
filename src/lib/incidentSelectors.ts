import type { Incident, IncidentStatus, Service, Severity } from '../types'

export interface IncidentFilters {
  query: string
  severity: Severity | 'all'
  status: IncidentStatus | 'all'
  serviceId: string
}

export function getServiceName(services: Service[], serviceId: string): string {
  return services.find((service) => service.id === serviceId)?.name ?? 'Unknown service'
}

export function isActiveIncident(incident: Incident): boolean {
  return incident.status !== 'resolved'
}

export function filterIncidents(incidents: Incident[], filters: IncidentFilters): Incident[] {
  const query = filters.query.trim().toLowerCase()

  return incidents.filter((incident) => {
    const matchesQuery =
      query.length === 0 ||
      incident.title.toLowerCase().includes(query) ||
      incident.id.toLowerCase().includes(query) ||
      incident.commander.toLowerCase().includes(query) ||
      incident.tags.some((tag) => tag.toLowerCase().includes(query))

    const matchesSeverity = filters.severity === 'all' || incident.severity === filters.severity
    const matchesStatus = filters.status === 'all' || incident.status === filters.status
    const matchesService = filters.serviceId === 'all' || incident.serviceId === filters.serviceId

    return matchesQuery && matchesSeverity && matchesStatus && matchesService
  })
}

export function countByStatus(incidents: Incident[]): Record<IncidentStatus, number> {
  return incidents.reduce(
    (counts, incident) => ({
      ...counts,
      [incident.status]: counts[incident.status] + 1,
    }),
    { open: 0, triaging: 0, mitigating: 0, monitoring: 0, resolved: 0 },
  )
}

export function countBySeverity(incidents: Incident[]): Record<Severity, number> {
  return incidents.reduce(
    (counts, incident) => ({
      ...counts,
      [incident.severity]: counts[incident.severity] + 1,
    }),
    { critical: 0, high: 0, medium: 0, low: 0 },
  )
}

export function getImpactedUsers(incidents: Incident[]): number {
  return incidents.filter(isActiveIncident).reduce((total, incident) => total + incident.affectedUsers, 0)
}

export function getAverageLatency(incidents: Incident[]): number {
  if (incidents.length === 0) return 0
  return Math.round(incidents.reduce((total, incident) => total + incident.latencyMs, 0) / incidents.length)
}

export function getRiskScore(incident: Incident): number {
  const severityWeight = { critical: 100, high: 70, medium: 40, low: 15 }[incident.severity]
  const impactWeight = Math.min(60, incident.affectedUsers / 500)
  const errorWeight = Math.min(40, incident.errorRate * 2)
  return Math.round(severityWeight + impactWeight + errorWeight)
}

export function getTopRiskIncidents(incidents: Incident[], limit = 3): Incident[] {
  return [...incidents].sort((first, second) => getRiskScore(second) - getRiskScore(first)).slice(0, limit)
}
