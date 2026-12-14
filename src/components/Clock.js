import React from 'react'
import { PiTriangleThin } from '../style/Icon'
import DashedCircle from '../style/circle'
import {
  getRotationStyle,
  getRotationForCircle1,
  getRotationForCircle,
  getRotationForTriangle,
  getRotationForSquare,
} from '../style/rotation'

const pad = (n) => String(n).padStart(2, '0')

export const formatTime = (date) => `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`

const Clock = ({ datetime }) => {
  const hours = datetime.getHours()
  const minutes = datetime.getMinutes()
  const seconds = datetime.getSeconds()

  // Hands move smoothly: the hour hand also advances with the minutes and the
  // minute hand with the seconds, like a real analog clock.
  const hourPosition = (hours % 12) + minutes / 60
  const minutePosition = minutes + seconds / 60

  return (
    <div className="clock">
      <div id="circle" aria-hidden="true"></div>
      <time id="time" dateTime={formatTime(datetime)} aria-live="off">
        {formatTime(datetime)}
      </time>
      <div role="img" aria-label={`類比時鐘，現在時間 ${formatTime(datetime)}`}>
        <div className="hand second-hand" style={getRotationStyle(seconds, 60, 170)}></div>
        <div className="hand minute-hand" style={getRotationStyle(minutePosition, 60, 105)}></div>
        <div className="hand hour-hand" style={getRotationStyle(hourPosition, 12, 50)}></div>
        <PiTriangleThin style={getRotationForTriangle(minutePosition, 60, 235)} aria-hidden="true" />
        <div id="square" style={{ ...getRotationForSquare(seconds, 60, 250), fontSize: '200px' }}></div>
        <div className="circle5" style={{ ...getRotationForCircle1(230), fontSize: '15px' }}>
          <span>
            <DashedCircle />
          </span>
        </div>
        <div id="circle2" style={{ ...getRotationForCircle(hourPosition, 12, 105), fontSize: '350px' }}></div>
      </div>
    </div>
  )
}

export default Clock
