import { describe, expect, it } from 'vitest'

import { incidents } from '../data/seed'
import { createIncidentSummary } from './reporting'

describe('reporting', () => {
  it('creates a plain text incident summary', () => {
    const summary = createIncidentSummary(incidents.slice(0, 1))

    expect(summary).toContain('INC-1048')
    expect(summary).toContain('Checkout authorization failures')
    expect(summary).toContain('risk')
  })
})
