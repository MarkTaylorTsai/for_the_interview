// Pure time helpers used by the clock. Kept free of React so they are easy to test.

export const pad = (n: number): string => String(n).padStart(2, '0')

/** "HH:MM:SS" in 24-hour time. */
export const formatTime = (date: Date): string =>
  `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`

export interface DateParts {
  year: string
  /** Two-digit month, e.g. "05". */
  month: string
  /** Two-digit day, e.g. "09". */
  day: string
  /** Readable label for screen readers, e.g. "2026 年 5 月 9 日". */
  label: string
}

export const getDateParts = (date: Date): DateParts => {
  const year = String(date.getFullYear())
  const month = date.getMonth() + 1
  const day = date.getDate()
  return { year, month: pad(month), day: pad(day), label: `${year} 年 ${month} 月 ${day} 日` }
}

export interface HandPositions {
  /** 0 to <12; advances with the minutes, like a real clock. */
  hour: number
  /** 0 to <60; advances with the seconds. */
  minute: number
  /** 0 to 59. */
  second: number
}

export const getHandPositions = (date: Date): HandPositions => {
  const hours = date.getHours()
  const minutes = date.getMinutes()
  const seconds = date.getSeconds()
  return {
    hour: (hours % 12) + minutes / 60,
    minute: minutes + seconds / 60,
    second: seconds,
  }
}

/** Degrees for a value on a dial of `max` units (0 at twelve o'clock). */
export const toDegrees = (unit: number, max: number): number => (unit / max) * 360

/**
 * Offset in milliseconds that makes "now + offset" read the given time of day.
 * The date stays today's, so a custom time keeps running without drift.
 */
export const offsetForTime = (
  hours: number,
  minutes: number,
  seconds: number,
  now: Date = new Date(),
): number => {
  const target = new Date(now)
  target.setHours(hours, minutes, seconds, 0)
  return target.getTime() - now.getTime()
}

/** True when `value` is a whole number from 0 to `max` with at most two digits. */
export const isValidTimeField = (value: string | number, max: number): boolean =>
  /^\d{1,2}$/.test(String(value).trim()) && Number(value) <= max

/** How much to shrink a stage so it fits the viewport. Never enlarges it. */
export const fitScale = (
  stageWidth: number,
  stageHeight: number,
  viewportWidth: number,
  viewportHeight: number,
): number => Math.max(0.1, Math.min(1, viewportWidth / stageWidth, viewportHeight / stageHeight))
