import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Clock from './Clock'
import DateTime from './DateTime'

describe('Clock', () => {
  it('shows the zero-padded digital time and labels the analog clock', () => {
    render(<Clock datetime={new Date(2026, 0, 1, 9, 5, 3)} />)
    expect(screen.getByText('09:05:03')).toHaveAttribute('datetime', '09:05:03')
    expect(screen.getByRole('img', { name: '類比時鐘，現在時間 09:05:03' })).toBeInTheDocument()
  })

  it('rotates each hand to the right angle', () => {
    render(<Clock datetime={new Date(2026, 0, 1, 15, 30, 30)} />)
    expect(screen.getByTestId('second-hand').style.transform).toContain('rotate(180deg)')
    expect(screen.getByTestId('minute-hand').style.transform).toContain('rotate(183deg)')
    expect(screen.getByTestId('hour-hand').style.transform).toContain('rotate(105deg)')
  })

  it('draws twelve drops in the ring', () => {
    render(<Clock datetime={new Date(2026, 0, 1)} />)
    expect(screen.getByTestId('drop-ring').querySelectorAll('svg')).toHaveLength(12)
  })
})

describe('DateTime', () => {
  it('shows the date with a readable heading', () => {
    render(<DateTime datetime={new Date(2026, 4, 9)} />)
    expect(screen.getByRole('heading', { level: 1, name: '2026 年 5 月 9 日' })).toBeInTheDocument()
    expect(document.getElementById('month')).toHaveTextContent('05月')
    expect(document.getElementById('day')).toHaveTextContent('09')
  })
})
