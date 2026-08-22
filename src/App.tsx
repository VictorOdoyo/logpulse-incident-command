import './App.css'

import { actionItems, incidents, services, signals } from './data/seed'
import { formatNumber } from './lib/format'
import { countBySeverity, getAverageLatency, getImpactedUsers } from './lib/incidentSelectors'

const severityCounts = countBySeverity(incidents)
const activeIncidents = incidents.filter((incident) => incident.status !== 'resolved')
const openActions = actionItems.filter((action) => !action.done)

function App() {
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
          <button className="primary-action" type="button">
            New incident
          </button>
        </header>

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
            <strong>{openActions.length}</strong>
            <small>{signals.length} correlated signals</small>
          </article>
        </section>

        <section className="placeholder-grid">
          <article className="panel" id="incidents">
            <h2>Incident queue</h2>
            <p>Filtered incident list will live here.</p>
          </article>
          <article className="panel" id="signals">
            <h2>Signal timeline</h2>
            <p>Telemetry, deploy, support, and security signals will live here.</p>
          </article>
          <article className="panel" id="actions">
            <h2>Response actions</h2>
            <p>Owners, deadlines, and follow-up tasks will live here.</p>
          </article>
          <article className="panel" id="services">
            <h2>Service ownership</h2>
            <p>{services.length} services are mapped to incident routes.</p>
          </article>
        </section>
      </main>
    </div>
  )
}

export default App
