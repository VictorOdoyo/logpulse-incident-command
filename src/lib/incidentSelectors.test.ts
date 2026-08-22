import { describe, expect, it } from 'vitest'

import { incidents, services } from '../data/seed'
import {
  countBySeverity,
  countByStatus,
  filterIncidents,
  getRiskScore,
  getServiceName,
  getTopRiskIncidents,
} from './incidentSelectors'

describe('incident selectors', () => {
  it('filters incidents by query severity status and service', () => {
    const result = filterIncidents(incidents, {
      query: 'processor',
      severity: 'critical',
      status: 'mitigating',
      serviceId: 'svc-checkout',
    })

    expect(result).toHaveLength(1)
    expect(result[0].id).toBe('INC-1048')
  })

  it('counts incidents by status and severity', () => {
    expect(countByStatus(incidents).mitigating).toBe(1)
    expect(countBySeverity(incidents).high).toBe(2)
  })

  it('falls back when a service is missing', () => {
    expect(getServiceName(services, 'missing')).toBe('Unknown service')
  })

  it('orders top risk incidents by computed risk score', () => {
    const top = getTopRiskIncidents(incidents, 2)

    expect(top[0].id).toBe('INC-1048')
    expect(getRiskScore(top[0])).toBeGreaterThan(getRiskScore(top[1]))
  })
})
