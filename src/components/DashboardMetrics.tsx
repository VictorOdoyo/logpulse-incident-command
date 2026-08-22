import type { ActionItem, Incident, Signal } from '../types'
import { getOpenActionCount, getOverdueActionCount } from '../lib/actionSelectors'
import { formatNumber } from '../lib/format'
import { countBySeverity, getAverageLatency, getImpactedUsers } from '../lib/incidentSelectors'

interface DashboardMetricsProps {
  incidents: Incident[]
  actionItems: ActionItem[]
  signals: Signal[]
}

export function DashboardMetrics({ incidents, actionItems, signals }: DashboardMetricsProps) {
  const severityCounts = countBySeverity(incidents)
  const activeIncidents = incidents.filter((incident) => incident.status !== 'resolved')
  const openActions = getOpenActionCount(actionItems)
  const overdueActions = getOverdueActionCount(actionItems)

  return (
    <section className="metric-grid" aria-label="Incident metrics">
      <article>
        <span>Active incidents</span>
        <strong>{activeIncidents.length}</strong>
        <small>{severityCounts.critical} critical right now</small>
      </article>
      <article>
        <span>Impacted users</span>
        <strong>{formatNumber(getImpactedUsers(incidents))}</strong>
        <small>Across active customer paths</small>
      </article>
      <article>
        <span>Average latency</span>
        <strong>{getAverageLatency(activeIncidents)}ms</strong>
        <small>Current active incident mean</small>
      </article>
      <article>
        <span>Open actions</span>
        <strong>{openActions}</strong>
        <small>{overdueActions} overdue · {signals.length} signals</small>
      </article>
    </section>
  )
}
