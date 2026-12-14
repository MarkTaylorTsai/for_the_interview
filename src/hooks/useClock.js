import { useCallback, useEffect, useState } from 'react'

// Keeps a clock that can be set to any time of day.
// The custom time is stored as an offset from the real time, so the clock
// never drifts the way adding 1000 ms on every tick does.
export default function useClock() {
  const [offset, setOffset] = useState(0)
  const [datetime, setDatetime] = useState(() => new Date())

  useEffect(() => {
    const tick = () => {
      const next = new Date(Date.now() + offset)
      // Only re-render when the displayed second changes.
      setDatetime((prev) => (Math.floor(prev.getTime() / 1000) === Math.floor(next.getTime() / 1000) ? prev : next))
    }
    tick()
    const intervalId = setInterval(tick, 250)
    return () => clearInterval(intervalId)
  }, [offset])

  const setTime = useCallback((hours, minutes, seconds) => {
    const target = new Date()
    target.setHours(hours, minutes, seconds, 0)
    setOffset(target.getTime() - Date.now())
  }, [])

  const resetTime = useCallback(() => setOffset(0), [])

  return { datetime, setTime, resetTime, isCustom: offset !== 0 }
}
