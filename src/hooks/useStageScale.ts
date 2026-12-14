import { useEffect, useState } from 'react'
import { fitScale } from '../lib/time'

// The clock is drawn on a fixed-size stage. This returns how much to shrink
// it so it fits the window on small screens (never enlarges it).
export default function useStageScale(width: number, height: number): number {
  const [scale, setScale] = useState(() =>
    fitScale(width, height, window.innerWidth, window.innerHeight),
  )

  useEffect(() => {
    const onResize = () => setScale(fitScale(width, height, window.innerWidth, window.innerHeight))
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [width, height])

  return scale
}
