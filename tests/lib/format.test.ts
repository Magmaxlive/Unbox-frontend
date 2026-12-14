import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'
import {
  formatCounts,
  formatDate,
  formatDuration,
  isoDuration,
  timeAgo,
} from '@/lib/format'

describe('formatDuration', () => {
  it('rounds "20.29" to 0:20', () => {
    expect(formatDuration('20.29')).toBe('0:20')
  })
  it('returns null for null input', () => {
    expect(formatDuration(null)).toBeNull()
  })
  it('returns null for garbage input', () => {
    expect(formatDuration('abc')).toBeNull()
  })
  it('pads seconds', () => {
    expect(formatDuration('65')).toBe('1:05')
  })
})

describe('isoDuration', () => {
  it('rounds "20.29" to PT0M20S', () => {
    expect(isoDuration('20.29')).toBe('PT0M20S')
  })
  it('returns undefined for null', () => {
    expect(isoDuration(null)).toBeUndefined()
  })
  it('returns undefined for 0', () => {
    expect(isoDuration('0')).toBeUndefined()
  })
  it('handles minutes and seconds together', () => {
    expect(isoDuration('125')).toBe('PT2M5S')
  })
})

describe('timeAgo', () => {
  const NOW = new Date('2026-06-15T12:00:00Z').getTime()

  beforeAll(() => {
    vi.useFakeTimers()
    vi.setSystemTime(NOW)
  })
  afterAll(() => {
    vi.useRealTimers()
  })

  it('returns "just now" for < 1 minute', () => {
    expect(timeAgo(new Date(NOW - 30_000).toISOString())).toBe('just now')
  })
  it('returns minutes for < 60 min', () => {
    expect(timeAgo(new Date(NOW - 5 * 60_000).toISOString())).toBe('5 min ago')
  })
  it('returns hours for < 24 h', () => {
    expect(timeAgo(new Date(NOW - 3 * 60 * 60_000).toISOString())).toBe('3 h ago')
  })
  it('returns days for < 7 d', () => {
    expect(timeAgo(new Date(NOW - 2 * 24 * 60 * 60_000).toISOString())).toBe('2 d ago')
  })
  it('older than 7 d returns a New Zealand date string', () => {
    const iso = new Date(NOW - 30 * 24 * 60 * 60_000).toISOString()
    const result = timeAgo(iso)
    // Should match the NZ date for 16 May 2026 (en-NZ: "16 May 2026").
    expect(result).toMatch(/\d{1,2}\s\w{3}\s2026/)
    expect(result).not.toContain('ago')
  })
})

describe('formatDate', () => {
  it('formats to en-NZ short format', () => {
    const result = formatDate('2026-06-15T00:00:00Z')
    expect(result).toMatch(/\d{1,2}\s\w{3}\s2026/)
  })
})

describe('formatCounts', () => {
  it('uses singular "video" for 1', () => {
    expect(formatCounts(1, 0)).toBe('1 video')
  })
  it('uses plural "videos" for >1', () => {
    expect(formatCounts(3, 0)).toBe('3 videos')
  })
  it('uses singular "blog" for 1', () => {
    expect(formatCounts(0, 1)).toBe('1 blog')
  })
  it('joins both counts with " · "', () => {
    expect(formatCounts(3, 2)).toBe('3 videos · 2 blogs')
  })
  it('omits zero counts', () => {
    expect(formatCounts(0, 0)).toBe('')
    expect(formatCounts(5, 0)).toBe('5 videos')
    expect(formatCounts(0, 5)).toBe('5 blogs')
  })
})
