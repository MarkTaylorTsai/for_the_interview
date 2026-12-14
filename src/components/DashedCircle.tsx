import type { CSSProperties } from 'react'
import { IoMdWater } from '../style/icons'
import { COLOR } from '../style/rotation'

const TOTAL_POINTS = 12
const CIRCLE_RADIUS = 118 // 圓的大小
const POINT_RADIUS = 10 // 小圓的大小
const DASH_GAP = 360 / TOTAL_POINTS

const ringStyle: CSSProperties = {
  position: 'absolute',
  top: '183px',
  left: '68px',
  transform: 'translate(-50%, -50%)',
  width: `${CIRCLE_RADIUS * 2}px`,
  height: `${CIRCLE_RADIUS * 2}px`,
  borderRadius: '50%',
}

/** Ring of twelve water drops, one per hour, each pointing outwards. */
const DashedCircle = () => (
  <div style={ringStyle} aria-hidden="true" data-testid="drop-ring">
    {Array.from({ length: TOTAL_POINTS }, (_, index) => {
      const angle = (DASH_GAP * index * Math.PI) / 180
      const cx = 50 + CIRCLE_RADIUS * Math.cos(angle)
      const cy = 50 + CIRCLE_RADIUS * Math.sin(angle)
      return (
        <IoMdWater
          key={index}
          style={{
            position: 'absolute',
            top: `${cy - POINT_RADIUS}px`,
            left: `${cx - POINT_RADIUS}px`,
            transform: `rotate(${270 + 30 * index}deg)`,
            transformOrigin: 'center',
          }}
          size={POINT_RADIUS * 2}
          color={COLOR}
        />
      )
    })}
  </div>
)

export default DashedCircle
