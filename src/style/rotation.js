// Inline styles for the clock parts. Every part is centred on CLOCK_CENTER
// inside the stage and rotated by (unit / max) of a full turn.

export const CLOCK_CENTER = { top: 325, left: 800 }
const COLOR = '#91A074'

const toDegrees = (unit, max) => (unit / max) * 360

// A clock hand: pivots on its bottom end at the centre of the clock.
const getRotationStyle = (unit, max, length) => ({
  position: 'absolute',
  top: `${CLOCK_CENTER.top}px`,
  left: `${CLOCK_CENTER.left}px`,
  width: '5px',
  height: `${length}px`,
  backgroundColor: 'transparent',
  borderRadius: '10px',
  border: `2px solid ${COLOR}`,
  overflow: 'hidden',
  transform: `translate(-50%, -100%) rotate(${toDegrees(unit, max)}deg)`,
  transformOrigin: '50% 100%',
})

// The ring of water drops does not rotate; it only needs to be centred.
const getRotationForCircle1 = (length) => ({
  position: 'absolute',
  top: `${CLOCK_CENTER.top}px`,
  left: `${CLOCK_CENTER.left}px`,
  height: `${length}px`,
  width: `${length}px`,
  color: COLOR,
  transform: 'translate(-50%, -50%)',
  transformOrigin: 'center',
})

const getRotationForCircle = (unit, max, length) => ({
  position: 'absolute',
  top: `${CLOCK_CENTER.top}px`,
  left: `${CLOCK_CENTER.left}px`,
  height: `${length}px`,
  width: `${length}px`,
  color: COLOR,
  transform: `translate(-50%, -50%) rotate(${toDegrees(unit, max)}deg)`,
  transformOrigin: 'center',
})

// The triangle icon's visual centre sits slightly below its box centre.
const getRotationForTriangle = (unit, max, length) => ({
  position: 'absolute',
  top: `${CLOCK_CENTER.top - 20}px`,
  left: `${CLOCK_CENTER.left}px`,
  height: `${length}px`,
  width: `${length}px`,
  color: COLOR,
  transform: `translate(-50%, -50%) rotate(${toDegrees(unit, max)}deg)`,
  transformOrigin: '50% 58.5%',
})

const getRotationForSquare = (unit, max, length) => ({
  position: 'absolute',
  top: `${CLOCK_CENTER.top}px`,
  left: `${CLOCK_CENTER.left}px`,
  height: `${length - 3}px`,
  width: `${length - 3}px`,
  color: COLOR,
  transform: `translate(-50%, -50%) rotate(${toDegrees(unit, max) + 45}deg)`,
  transformOrigin: 'center',
})

export { getRotationStyle, getRotationForCircle1, getRotationForCircle, getRotationForTriangle, getRotationForSquare }
