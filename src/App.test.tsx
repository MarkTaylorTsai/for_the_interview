import axe from 'axe-core'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

describe('App', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    vi.setSystemTime(new Date(2026, 11, 14, 10, 0, 0))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('sets a custom time from the dialog and returns focus to the button', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: '2026 年 12 月 14 日' })).toBeVisible()

    const edit = screen.getByRole('button', { name: '調整時間' })
    await user.click(edit)
    const hours = screen.getByLabelText('時')
    await user.clear(hours)
    await user.type(hours, '22')
    await user.click(screen.getByRole('button', { name: '確定' }))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByText(/^22:00:0\d$/)).toBeInTheDocument()
    const customEdit = screen.getByRole('button', { name: '調整時間（目前為自訂時間）' })
    expect(customEdit).toHaveFocus()

    await user.click(customEdit)
    await user.click(screen.getByRole('button', { name: '回到現在時間' }))
    expect(screen.getByText(/^10:00:0\d$/)).toBeInTheDocument()
  })

  it('has no axe violations with the dialog closed or open', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    const { container } = render(<App />)
    const check = async () => {
      const results = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } })
      return results.violations.map((violation) => `${violation.id}: ${violation.help}`)
    }
    expect(await check()).toEqual([])
    await user.click(screen.getByRole('button', { name: '調整時間' }))
    expect(await check()).toEqual([])
  })
})
