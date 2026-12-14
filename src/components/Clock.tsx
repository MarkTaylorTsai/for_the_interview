import { formatTime, getHandPositions } from '../lib/time'
import { PiTriangleThin } from '../style/icons'
import {
  getRotationForCircle,
  getRotationForCircle1,
  getRotationForSquare,
  getRotationForTriangle,
  getRotationStyle,
} from '../style/rotation'
import DashedCircle from './DashedCircle'

interface ClockProps {
  datetime: Date
}

const Clock = ({ datetime }: ClockProps) => {
  // Hands move smoothly: the hour hand also advances with the minutes and the
  // minute hand with the seconds, like a real analog clock.
  const hands = getHandPositions(datetime)
  const time = formatTime(datetime)

  return (
    <div className="clock">
      <div id="circle" aria-hidden="true"></div>
      <time id="time" dateTime={time}>
        {time}
      </time>
      <div role="img" aria-label={`類比時鐘，現在時間 ${time}`}>
        <div
          className="hand second-hand"
          data-testid="second-hand"
          style={getRotationStyle(hands.second, 60, 170)}
        ></div>
        <div
          className="hand minute-hand"
          data-testid="minute-hand"
          style={getRotationStyle(hands.minute, 60, 105)}
        ></div>
        <div
          className="hand hour-hand"
          data-testid="hour-hand"
          style={getRotationStyle(hands.hour, 12, 50)}
        ></div>
        <PiTriangleThin style={getRotationForTriangle(hands.minute, 60, 235)} aria-hidden="true" />
        <div
          id="square"
          style={{ ...getRotationForSquare(hands.second, 60, 250), fontSize: '200px' }}
        ></div>
        <div className="circle5" style={{ ...getRotationForCircle1(230), fontSize: '15px' }}>
          <span>
            <DashedCircle />
          </span>
        </div>
        <div
          id="circle2"
          style={{ ...getRotationForCircle(hands.hour, 12, 105), fontSize: '350px' }}
        ></div>
      </div>
    </div>
  )
}

export default Clock
