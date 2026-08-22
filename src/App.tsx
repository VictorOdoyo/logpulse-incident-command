import { useMemo, useState } from 'react'

import './App.css'

import { DashboardMetrics } from './components/DashboardMetrics'
import { HandoffPanel } from './components/HandoffPanel'
import { ActionList } from './components/ActionList'
import { IncidentFilters } from './components/IncidentFilters'
import { IncidentQueue } from './components/IncidentQueue'
import { NewIncidentModal } from './components/NewIncidentModal'
import { PostmortemPanel } from './components/PostmortemPanel'
import { RiskPanel } from './components/RiskPanel'
import { SignalTimeline } from './components/SignalTimeline'
import { ServiceRoster } from './components/ServiceRoster'
import { StatusBoard } from './components/StatusBoard'
import { actionItems, incidents, services, signals } from './data/seed'
import { savedViews } from './data/views'
import { useKeyboardShortcut } from './hooks/useKeyboardShortcut'
import { useLocalStorage } from './hooks/useLocalStorage'
import { filterIncidents, type IncidentFilters as IncidentFiltersState } from './lib/incidentSelectors'
import { createIncidentSummary } from './lib/reporting'

const defaultFilters: IncidentFiltersState = {
  query: '',
  severity: 'all',
  status: 'all',
  serviceId: 'all',
}

function App() {
  const [filters, setFilters] = useLocalStorage('logpulse:incident-filters', defaultFilters)
  const [incidentModalOpen, setIncidentModalOpen] = useState(false)
  const visibleIncidents = useMemo(() => filterIncidents(incidents, filters), [filters])
  useKeyboardShortcut('i', () => setIncidentModalOpen(true))

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Workspace navigation">
        <div className="brand">
          <span className="brand-mark">L</span>
          <div>
            <strong>LogPulse</strong>
            <span>Incident command</span>
          </div>
        </div>
        <nav>
          {['Overview', 'Incidents', 'Signals', 'Actions', 'Services', 'Reports'].map((item) => (
            <a className={item === 'Overview' ? 'active' : ''} href={`#${item.toLowerCase()}`} key={item}>
              {item}
            </a>
          ))}
        </nav>
      </aside>

      <main className="workspace">
        <header className="page-header">
          <div>
            <p className="eyebrow">SRE OPERATIONS ROOM</p>
            <h1>LogPulse Incident Command</h1>
            <p className="subtitle">Track live incidents, correlated telemetry, response actions, and service ownership.</p>
          </div>
          <div className="header-actions">
            <button className="primary-action" type="button" onClick={() => setIncidentModalOpen(true)}>
              New incident
            </button>
            <button className="secondary-action" type="button" onClick={() => window.navigator.clipboard?.writeText(createIncidentSummary(visibleIncidents))}>
              Copy summary
            </button>
          </div>
        </header>

        <DashboardMetrics incidents={incidents} actionItems={actionItems} signals={signals} />
        <StatusBoard incidents={incidents} />
        <RiskPanel incidents={incidents} />
        <HandoffPanel incidents={incidents} />
        <PostmortemPanel incidents={incidents} />

        <section className="placeholder-grid">
          <article className="panel" id="incidents">
            <h2>Incident queue</h2>
            <IncidentFilters filters={filters} services={services} onChange={setFilters} />
            <div className="saved-views" aria-label="Saved incident views">
              {savedViews.map((view) => (
                <button type="button" key={view.id} onClick={() => setFilters(view.filters)}>
                  {view.label}
                </button>
              ))}
              <button type="button" onClick={() => setFilters(defaultFilters)}>
                Reset filters
              </button>
            </div>
            <p>{visibleIncidents.length} incidents match the active filters.</p>
            <IncidentQueue incidents={visibleIncidents} services={services} />
          </article>
          <article className="panel" id="signals">
            <h2>Signal timeline</h2>
            <p>Telemetry, deploy, support, and security events correlated to active incidents.</p>
            <SignalTimeline signals={signals} incidents={incidents} />
          </article>
          <article className="panel" id="actions">
            <h2>Response actions</h2>
            <p>Owners, deadlines, and follow-up tasks from the active bridge.</p>
            <ActionList actions={actionItems} incidents={incidents} />
          </article>
          <article className="panel" id="services">
            <h2>Service ownership</h2>
            <p>{services.length} services are mapped to incident routes.</p>
            <ServiceRoster services={services} incidents={incidents} />
          </article>
        </section>
      </main>
      <NewIncidentModal open={incidentModalOpen} services={services} onClose={() => setIncidentModalOpen(false)} />
    </div>
  )
}

export default App
