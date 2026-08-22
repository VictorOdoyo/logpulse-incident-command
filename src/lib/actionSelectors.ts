import type { ActionItem } from '../types'

export function isActionOverdue(action: ActionItem, now = new Date('2026-08-20T15:25:00Z')): boolean {
  return !action.done && new Date(action.dueAt).getTime() < now.getTime()
}

export function getOpenActionCount(actions: ActionItem[]): number {
  return actions.filter((action) => !action.done).length
}

export function getOverdueActionCount(actions: ActionItem[]): number {
  return actions.filter((action) => isActionOverdue(action)).length
}
