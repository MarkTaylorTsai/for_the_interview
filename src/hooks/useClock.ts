import { useCallback, useEffect, useState } from 'react'
import { offsetForTime } from '../lib/time'

export interface ClockState {
  datetime: Date
  setTime: (hours: number, minutes: number, seconds: number) => void
  resetTime: () => void
  /** True while a custom time is set. */
  isCustom: boolean
}

const TICK_MS = 250

// Keeps a clock that can be set to any time of day.
// The custom time is stored as an offset from the real time, so the clock
// never drifts the way adding 1000 ms on every tick does.
export default function useClock(): ClockState {
  const [offset, setOffset] = useState(0)
  const [datetime, setDatetime] = useState(() => new Date())

  useEffect(() => {
    const tick = () => {
      const next = new Date(Date.now() + offset)
      // Only re-render when the displayed second changes.
      setDatetime((prev) =>
        Math.floor(prev.getTime() / 1000) === Math.floor(next.getTime() / 1000) ? prev : next,
      )
    }
    tick()
    const intervalId = setInterval(tick, TICK_MS)
    return () => clearInterval(intervalId)
  }, [offset])

  const setTime = useCallback((hours: number, minutes: number, seconds: number) => {
    setOffset(offsetForTime(hours, minutes, seconds))
  }, [])

  const resetTime = useCallback(() => setOffset(0), [])

  return { datetime, setTime, resetTime, isCustom: offset !== 0 }
}
