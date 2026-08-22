import type { Incident } from '../types'
import { getRiskScore } from './incidentSelectors'

export function createIncidentSummary(incidents: Incident[]): string {
  return incidents
    .map((incident) => `${incident.id}: ${incident.title} (${incident.severity}, ${incident.status}, risk ${getRiskScore(incident)})`)
    .join('\n')
}
