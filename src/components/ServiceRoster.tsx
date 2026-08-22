import type { Incident, Service } from '../types'

interface ServiceRosterProps {
  services: Service[]
  incidents: Incident[]
}

export function ServiceRoster({ services, incidents }: ServiceRosterProps) {
  return (
    <div className="service-grid">
      {services.map((service) => {
        const activeCount = incidents.filter((incident) => incident.serviceId === service.id && incident.status !== 'resolved').length

        return (
          <article className="service-card" key={service.id}>
            <header>
              <strong>{service.name}</strong>
              <span>{activeCount} active</span>
            </header>
            <dl>
              <div>
                <dt>Owner</dt>
                <dd>{service.owner}</dd>
              </div>
              <div>
                <dt>Tier</dt>
                <dd>{service.tier}</dd>
              </div>
              <div>
                <dt>Region</dt>
                <dd>{service.region}</dd>
              </div>
            </dl>
          </article>
        )
      })}
    </div>
  )
}
