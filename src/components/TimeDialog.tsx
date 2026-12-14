import { Fragment, useEffect, useRef, useState, type FormEvent } from 'react'
import { isValidTimeField } from '../lib/time'
import { FaXmark, GiCheckMark } from '../style/icons'

type FieldName = 'hours' | 'minutes' | 'seconds'

const FIELDS: { name: FieldName; label: string; max: number }[] = [
  { name: 'hours', label: '時', max: 23 },
  { name: 'minutes', label: '分', max: 59 },
  { name: 'seconds', label: '秒', max: 59 },
]

export interface TimeDialogProps {
  initial: Date
  onSave: (hours: number, minutes: number, seconds: number) => void
  onReset: () => void
  onClose: () => void
}

const FOCUSABLE = 'input, button:not([disabled])'

/** Keeps Tab and Shift+Tab cycling through the dialog's own controls. */
const trapFocus = (event: KeyboardEvent, dialog: HTMLElement | null) => {
  if (!dialog) return
  const items = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE))
  const first = items[0]
  const last = items[items.length - 1]
  if (!first || !last) return
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

const TimeDialog = ({ initial, onSave, onReset, onClose }: TimeDialogProps) => {
  const [values, setValues] = useState<Record<FieldName, string>>({
    hours: String(initial.getHours()),
    minutes: String(initial.getMinutes()),
    seconds: String(initial.getSeconds()),
  })
  const dialogRef = useRef<HTMLDivElement>(null)
  const firstInput = useRef<HTMLInputElement>(null)

  // Focus the first field on open; Escape closes and Tab stays inside the
  // dialog. The opener gets focus back when the dialog unmounts.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    firstInput.current?.focus()
    firstInput.current?.select()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Tab') trapFocus(event, dialogRef.current)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      opener?.focus()
    }
  }, [onClose])

  const allValid = FIELDS.every(({ name, max }) => isValidTimeField(values[name], max))

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!allValid) return
    onSave(Number(values.hours), Number(values.minutes), Number(values.seconds))
  }

  return (
    // The backdrop click is a mouse shortcut; keyboard users close with Escape
    // or the cancel button.
    <div
      className="dialog-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        // Only a press on the backdrop itself closes the dialog.
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        className="time-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="time-dialog-title"
        aria-describedby={allValid ? undefined : 'time-dialog-error'}
      >
        <h2 id="time-dialog-title" className="dialog-title">
          時間調整
        </h2>
        <form onSubmit={handleSubmit} noValidate>
          <div className="label">
            {FIELDS.map(({ name, label, max }, index) => {
              const valid = isValidTimeField(values[name], max)
              return (
                <Fragment key={name}>
                  <input
                    ref={index === 0 ? firstInput : undefined}
                    id={`time-${name}`}
                    name={name}
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={max}
                    className={`input-style${valid ? '' : ' invalid'}`}
                    value={values[name]}
                    onChange={(event) =>
                      setValues((prev) => ({ ...prev, [name]: event.target.value }))
                    }
                    aria-invalid={!valid}
                  />
                  <label htmlFor={`time-${name}`}>{label}</label>
                </Fragment>
              )
            })}
          </div>
          {!allValid && (
            <p id="time-dialog-error" className="dialog-error" role="alert">
              請輸入 0–23 時、0–59 分、0–59 秒
            </p>
          )}
          <div className="dialog-actions">
            <button type="button" className="text-button" onClick={onReset}>
              回到現在時間
            </button>
            <button
              type="button"
              className="icon-button"
              onClick={onClose}
              aria-label="取消"
              title="取消"
            >
              <FaXmark size="30px" aria-hidden="true" />
            </button>
            <button
              type="submit"
              className="icon-button"
              disabled={!allValid}
              aria-label="確定"
              title="確定"
            >
              <GiCheckMark size="30px" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default TimeDialog
