import React, { useEffect, useRef, useState } from 'react'
import { FaXmark, GiCheckMark } from '../style/Icon'

const FIELDS = [
  { name: 'hours', label: '時', max: 23 },
  { name: 'minutes', label: '分', max: 59 },
  { name: 'seconds', label: '秒', max: 59 },
]

const isValid = (value, max) => /^\d{1,2}$/.test(String(value)) && Number(value) <= max

const TimeDialog = ({ initial, onSave, onReset, onClose }) => {
  const [values, setValues] = useState({
    hours: initial.getHours(),
    minutes: initial.getMinutes(),
    seconds: initial.getSeconds(),
  })
  const firstInput = useRef(null)

  useEffect(() => {
    firstInput.current?.focus()
    const onKeyDown = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const allValid = FIELDS.every(({ name, max }) => isValid(values[name], max))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!allValid) return
    onSave(Number(values.hours), Number(values.minutes), Number(values.seconds))
  }

  return (
    <div className="dialog-backdrop" onClick={onClose}>
      <form
        className="time-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="time-dialog-title"
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="time-dialog-title" className="dialog-title">
          時間調整
        </h2>
        <div className="label">
          {FIELDS.map(({ name, label, max }, index) => (
            <React.Fragment key={name}>
              <input
                ref={index === 0 ? firstInput : undefined}
                id={`time-${name}`}
                type="number"
                inputMode="numeric"
                min="0"
                max={max}
                className={`input-style${isValid(values[name], max) ? '' : ' invalid'}`}
                value={values[name]}
                onChange={(e) => setValues((prev) => ({ ...prev, [name]: e.target.value }))}
                aria-invalid={!isValid(values[name], max)}
              />
              <label htmlFor={`time-${name}`}>{label}</label>
            </React.Fragment>
          ))}
        </div>
        {!allValid && (
          <p className="dialog-error" role="alert">
            請輸入 0–23 時、0–59 分、0–59 秒
          </p>
        )}
        <div className="dialog-actions">
          <button type="button" className="text-button" onClick={onReset}>
            回到現在時間
          </button>
          <button type="button" className="icon-button" onClick={onClose} aria-label="取消">
            <FaXmark size="30px" />
          </button>
          <button type="submit" className="icon-button" disabled={!allValid} aria-label="確定">
            <GiCheckMark size="30px" />
          </button>
        </div>
      </form>
    </div>
  )
}

export default TimeDialog
