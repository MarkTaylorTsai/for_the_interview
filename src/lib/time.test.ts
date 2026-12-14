import { describe, expect, it } from 'vitest'
import {
  fitScale,
  formatTime,
  getDateParts,
  getHandPositions,
  isValidTimeField,
  offsetForTime,
  pad,
  toDegrees,
} from './time'

describe('pad and formatTime', () => {
  it('zero-pads single digits', () => {
    expect(pad(5)).toBe('05')
    expect(pad(12)).toBe('12')
  })

  it('formats HH:MM:SS in 24-hour time', () => {
    expect(formatTime(new Date(2026, 0, 1, 9, 5, 3))).toBe('09:05:03')
    expect(formatTime(new Date(2026, 0, 1, 23, 59, 59))).toBe('23:59:59')
    expect(formatTime(new Date(2026, 0, 1, 0, 0, 0))).toBe('00:00:00')
  })
})

describe('getDateParts', () => {
  it('returns two-digit month and day and a readable label', () => {
    expect(getDateParts(new Date(2026, 4, 9))).toEqual({
      year: '2026',
      month: '05',
      day: '09',
      label: '2026 年 5 月 9 日',
    })
  })
})

describe('getHandPositions', () => {
  it('moves the hour hand with the minutes and the minute hand with the seconds', () => {
    expect(getHandPositions(new Date(2026, 0, 1, 15, 30, 30))).toEqual({
      hour: 3.5,
      minute: 30.5,
      second: 30,
    })
  })

  it('wraps the hour hand at twelve', () => {
    expect(getHandPositions(new Date(2026, 0, 1, 12, 0, 0)).hour).toBe(0)
    expect(getHandPositions(new Date(2026, 0, 1, 0, 0, 0)).hour).toBe(0)
  })
})

describe('toDegrees', () => {
  it('maps a dial position to degrees', () => {
    expect(toDegrees(15, 60)).toBe(90)
    expect(toDegrees(6, 12)).toBe(180)
    expect(toDegrees(0, 60)).toBe(0)
  })
})

describe('offsetForTime', () => {
  const now = new Date(2026, 11, 14, 10, 0, 0, 500)

  it('returns the offset that makes now read the target time', () => {
    const offset = offsetForTime(11, 30, 15, now)
    const shown = new Date(now.getTime() + offset)
    expect(formatTime(shown)).toBe('11:30:15')
    expect(shown.getDate()).toBe(14)
  })

  it('is negative for an earlier time and zero-ish for now', () => {
    expect(offsetForTime(9, 0, 0, now)).toBeLessThan(0)
    expect(offsetForTime(10, 0, 0, now)).toBe(-500)
  })
})

describe('isValidTimeField', () => {
  it.each([
    ['0', 23, true],
    ['23', 23, true],
    ['07', 59, true],
    [' 5 ', 59, true],
    ['24', 23, false],
    ['60', 59, false],
    ['', 59, false],
    ['-1', 59, false],
    ['1.5', 59, false],
    ['100', 59, false],
    ['abc', 59, false],
  ] as const)('%j with max %i is %s', (value, max, expected) => {
    expect(isValidTimeField(value, max)).toBe(expected)
  })
})

describe('fitScale', () => {
  it('never enlarges the stage', () => {
    expect(fitScale(1100, 700, 1920, 1080)).toBe(1)
  })

  it('shrinks to the tighter side', () => {
    expect(fitScale(1100, 700, 550, 1000)).toBe(0.5)
    expect(fitScale(1100, 700, 2000, 350)).toBe(0.5)
  })

  it('keeps a minimum scale', () => {
    expect(fitScale(1100, 700, 0, 0)).toBe(0.1)
  })
})
