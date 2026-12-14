import { useCallback, useState } from 'react'
import './style/ClockStyling.css'
import Clock from './components/Clock'
import DateTime from './components/DateTime'
import TimeDialog from './components/TimeDialog'
import useClock from './hooks/useClock'
import useStageScale from './hooks/useStageScale'
import { FaEdit } from './style/icons'

// Size of the drawing area the clock was designed for, in pixels.
const STAGE_WIDTH = 1100
const STAGE_HEIGHT = 700

function App() {
  const { datetime, setTime, resetTime, isCustom } = useClock()
  const [isDialogOpen, setDialogOpen] = useState(false)
  const scale = useStageScale(STAGE_WIDTH, STAGE_HEIGHT)

  const closeDialog = useCallback(() => setDialogOpen(false), [])

  return (
    <main className="App">
      {/* While the dialog is open the clock behind it can't be focused or clicked. */}
      <div className="stage-wrapper" style={{ height: STAGE_HEIGHT * scale }} inert={isDialogOpen}>
        <div className="stage" style={{ transform: `translateX(-50%) scale(${scale})` }}>
          <Clock datetime={datetime} />
          <DateTime datetime={datetime} />
          <button
            type="button"
            id="editIcon"
            onClick={() => setDialogOpen(true)}
            aria-label={isCustom ? '調整時間（目前為自訂時間）' : '調整時間'}
            aria-haspopup="dialog"
            title={isCustom ? '調整時間（目前為自訂時間）' : '調整時間'}
          >
            <FaEdit size="30px" aria-hidden="true" />
          </button>
        </div>
      </div>
      {isDialogOpen && (
        <TimeDialog
          initial={datetime}
          onClose={closeDialog}
          onSave={(hours, minutes, seconds) => {
            setTime(hours, minutes, seconds)
            closeDialog()
          }}
          onReset={() => {
            resetTime()
            closeDialog()
          }}
        />
      )}
    </main>
  )
}

export default App
