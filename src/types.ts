export type Severity = 'critical' | 'high' | 'medium' | 'low'
export type IncidentStatus = 'open' | 'triaging' | 'mitigating' | 'monitoring' | 'resolved'
export type SignalKind = 'error' | 'latency' | 'traffic' | 'deploy' | 'security'

export interface Service {
  id: string
  name: string
  owner: string
  tier: 'customer-facing' | 'internal' | 'data'
  region: string
}

export interface Incident {
  id: string
  title: string
  serviceId: string
  severity: Severity
  status: IncidentStatus
  commander: string
  startedAt: string
  updatedAt: string
  affectedUsers: number
  errorRate: number
  latencyMs: number
  summary: string
  tags: string[]
}

export interface Signal {
  id: string
  incidentId: string
  kind: SignalKind
  source: string
  message: string
  timestamp: string
  confidence: number
}

export interface ActionItem {
  id: string
  incidentId: string
  owner: string
  task: string
  dueAt: string
  done: boolean
}
