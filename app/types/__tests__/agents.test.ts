import { describe, it, expect } from 'vitest'
import type { AgentSignal, AnalystReport } from '../agents'

describe('Agent Types', () => {
  it('should define valid agent signal structure', () => {
    const signal: AgentSignal = {
      agent: 'fundamentals',
      signal: 'bullish',
      confidence: 0.85,
      reasoning: 'Strong fundamentals',
      timestamp: '2026-01-15T00:00:00.000Z'
    }
    expect(signal.agent).toBe('fundamentals')
    expect(signal.signal).toBe('bullish')
  })

  it('should allow neutral signal', () => {
    const signal: AgentSignal = {
      agent: 'technical',
      signal: 'neutral',
      confidence: 0.5,
      reasoning: 'Market indecision',
      timestamp: '2026-01-15T00:00:00.000Z'
    }
    expect(signal.signal).toBe('neutral')
  })
})