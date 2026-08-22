import { formatTime } from '../lib/format'
import { isActionOverdue } from '../lib/actionSelectors'
import type { ActionItem, Incident } from '../types'

interface ActionListProps {
  actions: ActionItem[]
  incidents: Incident[]
}

export function ActionList({ actions, incidents }: ActionListProps) {
  return (
    <div className="action-list">
      {actions.map((action) => {
        const incident = incidents.find((item) => item.id === action.incidentId)

        return (
          <article className={`action-card ${action.done ? 'done' : ''} ${isActionOverdue(action) ? 'overdue' : ''}`} key={action.id}>
            <input type="checkbox" checked={action.done} readOnly aria-label={`${action.task} completion`} />
            <div>
              <strong>{action.task}</strong>
              <span>{action.owner}</span>
              <small>{incident?.id ?? action.incidentId} · due {formatTime(action.dueAt)}</small>
              {isActionOverdue(action) && <em>Overdue</em>}
            </div>
          </article>
        )
      })}
    </div>
  )
}
