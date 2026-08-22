import type { IncidentFilters } from '../lib/incidentSelectors'

export interface SavedView {
  id: string
  label: string
  filters: IncidentFilters
}

export const savedViews: SavedView[] = [
  {
    id: 'critical-active',
    label: 'Critical active',
    filters: { query: '', severity: 'critical', status: 'mitigating', serviceId: 'all' },
  },
  {
    id: 'auth-latency',
    label: 'Auth latency',
    filters: { query: 'latency', severity: 'all', status: 'all', serviceId: 'svc-auth' },
  },
  {
    id: 'customer-impact',
    label: 'Customer impact',
    filters: { query: 'customer-impact', severity: 'all', status: 'all', serviceId: 'all' },
  },
]
