import { Event, EventInstance, RecurrenceRule } from '@/types/event'
import { addDays, addWeeks, addMonths, addYears, isBefore, isAfter } from 'date-fns'

/**
 * Generate event instances from recurrence rules
 */
export function generateRecurringInstances(
  event: Event,
  maxInstances: number = 100
): EventInstance[] {
  if (!event.recurrence) {
    return []
  }

  const instances: EventInstance[] = []
  const rule = event.recurrence
  const startDate = new Date(event.startDate)
  const endDate = event.endDate ? new Date(event.endDate) : null
  const duration = endDate ? endDate.getTime() - startDate.getTime() : 0

  let currentDate = new Date(startDate)
  let count = 0
  const maxDate = rule.until ? new Date(rule.until) : addYears(startDate, 2) // Default 2 years max
  const maxCount = rule.count || maxInstances

  while (count < maxCount && isBefore(currentDate, maxDate)) {
    // Skip the first instance (original event)
    if (count > 0) {
      const instanceEndDate = endDate 
        ? new Date(currentDate.getTime() + duration)
        : undefined

      instances.push({
        ...event,
        id: `${event.id}-instance-${count}`,
        originalEventId: event.id,
        instanceDate: currentDate.toISOString(),
        startDate: currentDate.toISOString(),
        endDate: instanceEndDate?.toISOString(),
      })
    }

    // Calculate next occurrence
    const interval = rule.interval || 1
    
    switch (rule.frequency) {
      case 'DAILY':
        currentDate = addDays(currentDate, interval)
        break
      case 'WEEKLY':
        currentDate = addWeeks(currentDate, interval)
        break
      case 'MONTHLY':
        currentDate = addMonths(currentDate, interval)
        break
      case 'YEARLY':
        currentDate = addYears(currentDate, interval)
        break
    }

    count++
  }

  return instances
}

/**
 * Check if an event is recurring
 */
export function isRecurringEvent(event: Event): boolean {
  return !!event.recurrence
}

/**
 * Get next occurrence of a recurring event
 */
export function getNextOccurrence(event: Event): Date | null {
  if (!event.recurrence) {
    return null
  }

  const now = new Date()
  const startDate = new Date(event.startDate)

  if (isAfter(startDate, now)) {
    return startDate
  }

  const instances = generateRecurringInstances(event, 50)
  const nextInstance = instances.find(instance => 
    isAfter(new Date(instance.startDate), now)
  )

  return nextInstance ? new Date(nextInstance.startDate) : null
}

/**
 * Get all occurrences within a date range
 */
export function getOccurrencesInRange(
  event: Event,
  rangeStart: Date,
  rangeEnd: Date
): EventInstance[] {
  if (!event.recurrence) {
    const eventStart = new Date(event.startDate)
    const eventEnd = event.endDate ? new Date(event.endDate) : eventStart

    // Check if the single event falls within the range
    if (
      (isAfter(eventStart, rangeStart) || eventStart.getTime() === rangeStart.getTime()) &&
      (isBefore(eventEnd, rangeEnd) || eventEnd.getTime() === rangeEnd.getTime())
    ) {
      return []
    }
    return []
  }

  const instances = generateRecurringInstances(event)
  
  return instances.filter(instance => {
    const instanceStart = new Date(instance.startDate)
    const instanceEnd = instance.endDate ? new Date(instance.endDate) : instanceStart

    return (
      (isAfter(instanceStart, rangeStart) || instanceStart.getTime() === rangeStart.getTime()) &&
      (isBefore(instanceEnd, rangeEnd) || instanceEnd.getTime() === rangeEnd.getTime())
    )
  })
}

/**
 * Format recurrence rule to human-readable string
 */
export function formatRecurrenceRule(rule: RecurrenceRule): string {
  const interval = rule.interval || 1
  const parts: string[] = []

  // Frequency
  switch (rule.frequency) {
    case 'DAILY':
      parts.push(interval === 1 ? 'Daily' : `Every ${interval} days`)
      break
    case 'WEEKLY':
      parts.push(interval === 1 ? 'Weekly' : `Every ${interval} weeks`)
      break
    case 'MONTHLY':
      parts.push(interval === 1 ? 'Monthly' : `Every ${interval} months`)
      break
    case 'YEARLY':
      parts.push(interval === 1 ? 'Yearly' : `Every ${interval} years`)
      break
  }

  // Days of week
  if (rule.byDay && rule.byDay.length > 0) {
    parts.push(`on ${rule.byDay.join(', ')}`)
  }

  // End condition
  if (rule.count) {
    parts.push(`for ${rule.count} occurrences`)
  } else if (rule.until) {
    const untilDate = new Date(rule.until)
    parts.push(`until ${untilDate.toLocaleDateString()}`)
  }

  return parts.join(' ')
}
