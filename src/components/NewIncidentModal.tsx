import { useEffect, useRef } from 'react'

import type { Service } from '../types'

interface NewIncidentModalProps {
  open: boolean
  services: Service[]
  onClose: () => void
}

export function NewIncidentModal({ open, services, onClose }: NewIncidentModalProps) {
  const titleRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    titleRef.current?.focus()

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="new-incident-title">
        <header>
          <h2 id="new-incident-title">New incident</h2>
          <button type="button" onClick={onClose} aria-label="Close new incident dialog">
            ×
          </button>
        </header>
        <label>
          Title
          <input ref={titleRef} placeholder="Short incident title" />
        </label>
        <label>
          Service
          <select>
            {services.map((service) => (
              <option key={service.id}>{service.name}</option>
            ))}
          </select>
        </label>
        <label>
          Severity
          <select defaultValue="high">
            <option>critical</option>
            <option>high</option>
            <option>medium</option>
            <option>low</option>
          </select>
        </label>
        <label>
          Summary
          <textarea rows={4} placeholder="What changed, who is affected, and what is happening now?" />
        </label>
        <footer>
          <button type="button" onClick={onClose}>
            Cancel
          </button>
          <button className="primary-action" type="button" onClick={onClose}>
            Create draft
          </button>
        </footer>
      </section>
    </div>
  )
}
