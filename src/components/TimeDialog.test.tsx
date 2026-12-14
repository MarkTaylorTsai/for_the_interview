import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import TimeDialog from './TimeDialog'

const setup = () => {
  const props = { onSave: vi.fn(), onReset: vi.fn(), onClose: vi.fn() }
  render(<TimeDialog initial={new Date(2026, 0, 1, 8, 15, 30)} {...props} />)
  return { user: userEvent.setup(), ...props }
}

describe('TimeDialog', () => {
  it('opens with the current time and focuses the hours', () => {
    setup()
    expect(screen.getByRole('dialog', { name: '時間調整' })).toBeInTheDocument()
    expect(screen.getByLabelText('時')).toHaveValue(8)
    expect(screen.getByLabelText('分')).toHaveValue(15)
    expect(screen.getByLabelText('秒')).toHaveValue(30)
    expect(screen.getByLabelText('時')).toHaveFocus()
  })

  it('saves a valid time as numbers', async () => {
    const { user, onSave } = setup()
    await user.clear(screen.getByLabelText('時'))
    await user.type(screen.getByLabelText('時'), '21')
    await user.click(screen.getByRole('button', { name: '確定' }))
    expect(onSave).toHaveBeenCalledWith(21, 15, 30)
  })

  it('also saves with Enter', async () => {
    const { user, onSave } = setup()
    await user.type(screen.getByLabelText('秒'), '{Enter}')
    expect(onSave).toHaveBeenCalledWith(8, 15, 30)
  })

  it('blocks an out-of-range value and explains why', async () => {
    const { user, onSave } = setup()
    await user.clear(screen.getByLabelText('分'))
    await user.type(screen.getByLabelText('分'), '75')
    expect(screen.getByRole('alert')).toHaveTextContent('0–59 分')
    expect(screen.getByLabelText('分')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByRole('button', { name: '確定' })).toBeDisabled()
    await user.type(screen.getByLabelText('分'), '{Enter}')
    expect(onSave).not.toHaveBeenCalled()
  })

  it('closes with Escape, the cancel button or a click on the backdrop', async () => {
    const { user, onClose } = setup()
    await user.keyboard('{Escape}')
    await user.click(screen.getByRole('button', { name: '取消' }))
    await user.click(document.querySelector('.dialog-backdrop')!)
    expect(onClose).toHaveBeenCalledTimes(3)
  })

  it('does not close on a click inside the dialog', async () => {
    const { user, onClose } = setup()
    await user.click(screen.getByRole('heading', { name: '時間調整' }))
    expect(onClose).not.toHaveBeenCalled()
  })

  it('resets to the real time', async () => {
    const { user, onReset } = setup()
    await user.click(screen.getByRole('button', { name: '回到現在時間' }))
    expect(onReset).toHaveBeenCalledOnce()
  })

  it('keeps Tab inside the dialog', async () => {
    const { user } = setup()
    const hours = screen.getByLabelText('時')
    const save = screen.getByRole('button', { name: '確定' })
    await user.tab({ shift: true })
    expect(save).toHaveFocus()
    await user.tab()
    expect(hours).toHaveFocus()
  })
})
