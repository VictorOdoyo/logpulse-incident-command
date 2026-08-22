import { describe, expect, it } from 'vitest'

import { actionItems } from '../data/seed'
import { getOpenActionCount, getOverdueActionCount, isActionOverdue } from './actionSelectors'

describe('action selectors', () => {
  it('counts open and overdue actions', () => {
    expect(getOpenActionCount(actionItems)).toBe(3)
    expect(getOverdueActionCount(actionItems)).toBe(1)
  })

  it('does not mark completed actions overdue', () => {
    const completed = actionItems.find((action) => action.done)

    expect(completed).toBeDefined()
    expect(isActionOverdue(completed!)).toBe(false)
  })
})
