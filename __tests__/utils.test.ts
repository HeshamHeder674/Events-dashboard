import { doDateRangesOverlap, formatDate, formatTime, debounce } from '@/lib/utils'

describe('Utils', () => {
  describe('doDateRangesOverlap', () => {
    it('should detect overlapping date ranges', () => {
      const start1 = new Date('2024-01-01T10:00:00')
      const end1 = new Date('2024-01-01T12:00:00')
      const start2 = new Date('2024-01-01T11:00:00')
      const end2 = new Date('2024-01-01T13:00:00')

      expect(doDateRangesOverlap(start1, end1, start2, end2)).toBe(true)
    })

    it('should not detect non-overlapping date ranges', () => {
      const start1 = new Date('2024-01-01T10:00:00')
      const end1 = new Date('2024-01-01T12:00:00')
      const start2 = new Date('2024-01-01T13:00:00')
      const end2 = new Date('2024-01-01T15:00:00')

      expect(doDateRangesOverlap(start1, end1, start2, end2)).toBe(false)
    })

    it('should handle adjacent date ranges', () => {
      const start1 = new Date('2024-01-01T10:00:00')
      const end1 = new Date('2024-01-01T12:00:00')
      const start2 = new Date('2024-01-01T12:00:00')
      const end2 = new Date('2024-01-01T14:00:00')

      expect(doDateRangesOverlap(start1, end1, start2, end2)).toBe(false)
    })
  })

  describe('formatDate', () => {
    it('should format date correctly', () => {
      const date = new Date('2024-01-15T10:00:00')
      const formatted = formatDate(date)
      expect(formatted).toContain('January')
      expect(formatted).toContain('15')
      expect(formatted).toContain('2024')
    })

    it('should handle string dates', () => {
      const formatted = formatDate('2024-01-15T10:00:00')
      expect(formatted).toContain('January')
    })
  })

  describe('formatTime', () => {
    it('should format time correctly', () => {
      const date = new Date('2024-01-15T14:30:00')
      const formatted = formatTime(date)
      expect(formatted).toMatch(/\d{1,2}:\d{2}/)
    })
  })

  describe('debounce', () => {
    jest.useFakeTimers()

    it('should debounce function calls', () => {
      const mockFn = jest.fn()
      const debouncedFn = debounce(mockFn, 500)

      debouncedFn('test1')
      debouncedFn('test2')
      debouncedFn('test3')

      expect(mockFn).not.toHaveBeenCalled()

      jest.advanceTimersByTime(500)

      expect(mockFn).toHaveBeenCalledTimes(1)
      expect(mockFn).toHaveBeenCalledWith('test3')
    })

    jest.useRealTimers()
  })
})
