import type { CSSProperties } from 'react'
import { toDegrees } from '../lib/time'

// Inline styles for the clock parts. Every part is centred on CLOCK_CENTER
// inside the stage and rotated by (unit / max) of a full turn.

export const CLOCK_CENTER = { top: 325, left: 800 } as const
export const COLOR = '#91A074'

const centred = (top: number = CLOCK_CENTER.top): CSSProperties => ({
  position: 'absolute',
  top: `${top}px`,
  left: `${CLOCK_CENTER.left}px`,
})

/** A clock hand: pivots on its bottom end at the centre of the clock. */
export const getRotationStyle = (unit: number, max: number, length: number): CSSProperties => ({
  ...centred(),
  width: '5px',
  height: `${length}px`,
  backgroundColor: 'transparent',
  borderRadius: '10px',
  border: `2px solid ${COLOR}`,
  overflow: 'hidden',
  transform: `translate(-50%, -100%) rotate(${toDegrees(unit, max)}deg)`,
  transformOrigin: '50% 100%',
})

/** The ring of water drops does not rotate; it only needs to be centred. */
export const getRotationForCircle1 = (length: number): CSSProperties => ({
  ...centred(),
  height: `${length}px`,
  width: `${length}px`,
  color: COLOR,
  transform: 'translate(-50%, -50%)',
  transformOrigin: 'center',
})

export const getRotationForCircle = (unit: number, max: number, length: number): CSSProperties => ({
  ...centred(),
  height: `${length}px`,
  width: `${length}px`,
  color: COLOR,
  transform: `translate(-50%, -50%) rotate(${toDegrees(unit, max)}deg)`,
  transformOrigin: 'center',
})

/** The triangle icon's visual centre sits slightly below its box centre. */
export const getRotationForTriangle = (
  unit: number,
  max: number,
  length: number,
): CSSProperties => ({
  ...centred(CLOCK_CENTER.top - 20),
  height: `${length}px`,
  width: `${length}px`,
  color: COLOR,
  transform: `translate(-50%, -50%) rotate(${toDegrees(unit, max)}deg)`,
  transformOrigin: '50% 58.5%',
})

export const getRotationForSquare = (unit: number, max: number, length: number): CSSProperties => ({
  ...centred(),
  height: `${length - 3}px`,
  width: `${length - 3}px`,
  color: COLOR,
  transform: `translate(-50%, -50%) rotate(${toDegrees(unit, max) + 45}deg)`,
  transformOrigin: 'center',
})
