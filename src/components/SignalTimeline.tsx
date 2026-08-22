import { formatTime } from '../lib/format'
import type { Incident, Signal } from '../types'

interface SignalTimelineProps {
  signals: Signal[]
  incidents: Incident[]
}

export function SignalTimeline({ signals, incidents }: SignalTimelineProps) {
  return (
    <div className="signal-list">
      {signals.map((signal) => {
        const incident = incidents.find((item) => item.id === signal.incidentId)

        return (
          <article className="signal-card" key={signal.id}>
            <header>
              <span className={`signal-kind signal-${signal.kind}`}>{signal.kind}</span>
              <strong>{signal.source}</strong>
              <small>{signal.confidence}% confidence</small>
            </header>
            <p>{signal.message}</p>
            <footer>
              <span>{incident?.id ?? signal.incidentId}</span>
              <span>{formatTime(signal.timestamp)}</span>
            </footer>
          </article>
        )
      })}
    </div>
  )
}
