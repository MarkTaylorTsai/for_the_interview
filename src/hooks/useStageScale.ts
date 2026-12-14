import { useEffect, useState } from 'react'

// The clock is drawn on a fixed-size stage. This returns how much to shrink
// it so it fits the window on small screens (never enlarges it).
export default function useStageScale(width, height) {
  const getScale = () => Math.min(1, window.innerWidth / width, window.innerHeight / height)
  const [scale, setScale] = useState(getScale)

  useEffect(() => {
    const onResize = () => setScale(getScale())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width, height])

  return scale
}
