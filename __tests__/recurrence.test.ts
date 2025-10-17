import { generateRecurringInstances, formatRecurrenceRule, getNextOccurrence } from '@/lib/recurrence'
import { Event, RecurrenceRule } from '@/types/event'

describe('Recurrence', () => {
  const baseEvent: Event = {
    id: 'event1',
    name: 'Recurring Event',
    startDate: '2024-01-01T10:00:00Z',
    endDate: '2024-01-01T12:00:00Z',
  }

  describe('generateRecurringInstances', () => {
    it('should generate daily recurring instances', () => {
      const rule: RecurrenceRule = {
        frequency: 'DAILY',
        interval: 1,
        count: 5,
      }

      const event: Event = { ...baseEvent, recurrence: rule }
      const instances = generateRecurringInstances(event, 10)

      expect(instances).toHaveLength(4) // count - 1 (original event not included)
      expect(instances[0].id).toContain('instance-1')
      expect(instances[0].originalEventId).toBe('event1')
    })

    it('should generate weekly recurring instances', () => {
      const rule: RecurrenceRule = {
        frequency: 'WEEKLY',
        interval: 1,
        count: 3,
      }

      const event: Event = { ...baseEvent, recurrence: rule }
      const instances = generateRecurringInstances(event, 10)

      expect(instances).toHaveLength(2)
    })

    it('should respect until date', () => {
      const rule: RecurrenceRule = {
        frequency: 'DAILY',
        interval: 1,
        until: '2024-01-05T00:00:00Z',
      }

      const event: Event = { ...baseEvent, recurrence: rule }
      const instances = generateRecurringInstances(event, 100)

      expect(instances.length).toBeLessThanOrEqual(4)
    })

    it('should return empty array for non-recurring events', () => {
      const instances = generateRecurringInstances(baseEvent, 10)
      expect(instances).toHaveLength(0)
    })

    it('should handle monthly recurrence', () => {
      const rule: RecurrenceRule = {
        frequency: 'MONTHLY',
        interval: 1,
        count: 3,
      }

      const event: Event = { ...baseEvent, recurrence: rule }
      const instances = generateRecurringInstances(event, 10)

      expect(instances).toHaveLength(2)
    })
  })

  describe('formatRecurrenceRule', () => {
    it('should format daily rule', () => {
      const rule: RecurrenceRule = {
        frequency: 'DAILY',
        interval: 1,
      }

      const formatted = formatRecurrenceRule(rule)
      expect(formatted).toContain('Daily')
    })

    it('should format weekly rule with interval', () => {
      const rule: RecurrenceRule = {
        frequency: 'WEEKLY',
        interval: 2,
      }

      const formatted = formatRecurrenceRule(rule)
      expect(formatted).toContain('Every 2 weeks')
    })

    it('should include count in format', () => {
      const rule: RecurrenceRule = {
        frequency: 'DAILY',
        interval: 1,
        count: 10,
      }

      const formatted = formatRecurrenceRule(rule)
      expect(formatted).toContain('10 occurrences')
    })

    it('should include until date in format', () => {
      const rule: RecurrenceRule = {
        frequency: 'WEEKLY',
        interval: 1,
        until: '2024-12-31T00:00:00Z',
      }

      const formatted = formatRecurrenceRule(rule)
      expect(formatted).toContain('until')
    })

    it('should include days of week', () => {
      const rule: RecurrenceRule = {
        frequency: 'WEEKLY',
        interval: 1,
        byDay: ['MO', 'WE', 'FR'],
      }

      const formatted = formatRecurrenceRule(rule)
      expect(formatted).toContain('MO')
      expect(formatted).toContain('WE')
      expect(formatted).toContain('FR')
    })
  })

  describe('getNextOccurrence', () => {
    it('should return null for non-recurring events', () => {
      const next = getNextOccurrence(baseEvent)
      expect(next).toBeNull()
    })

    it('should return start date if in future', () => {
      const futureEvent: Event = {
        ...baseEvent,
        startDate: new Date(Date.now() + 86400000).toISOString(), // tomorrow
        recurrence: {
          frequency: 'DAILY',
          interval: 1,
          count: 5,
        },
      }

      const next = getNextOccurrence(futureEvent)
      expect(next).not.toBeNull()
      expect(next?.getTime()).toBeGreaterThan(Date.now())
    })
  })
})
