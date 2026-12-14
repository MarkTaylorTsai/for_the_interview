import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { formatTime } from '../lib/time'
import useClock from './useClock'

describe('useClock', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 11, 14, 10, 0, 0, 0))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('follows the real time', () => {
    const { result } = renderHook(() => useClock())
    expect(formatTime(result.current.datetime)).toBe('10:00:00')
    act(() => vi.advanceTimersByTime(2000))
    expect(formatTime(result.current.datetime)).toBe('10:00:02')
    expect(result.current.isCustom).toBe(false)
  })

  it('runs a custom time without drift', () => {
    const { result } = renderHook(() => useClock())
    act(() => result.current.setTime(23, 59, 50))
    expect(formatTime(result.current.datetime)).toBe('23:59:50')
    expect(result.current.isCustom).toBe(true)

    // Ten minutes later the custom clock is exactly ten minutes on, and the
    // date has rolled over with it.
    act(() => vi.advanceTimersByTime(10 * 60 * 1000))
    expect(formatTime(result.current.datetime)).toBe('00:09:50')
    expect(result.current.datetime.getDate()).toBe(15)
  })

  it('goes back to the real time', () => {
    const { result } = renderHook(() => useClock())
    act(() => result.current.setTime(3, 4, 5))
    act(() => result.current.resetTime())
    expect(formatTime(result.current.datetime)).toBe('10:00:00')
    expect(result.current.isCustom).toBe(false)
  })

  it('only re-renders when the shown second changes', () => {
    let renders = 0
    renderHook(() => {
      renders += 1
      return useClock()
    })
    const before = renders
    act(() => vi.advanceTimersByTime(750)) // three ticks within the same second
    expect(renders).toBe(before)
    act(() => vi.advanceTimersByTime(250))
    expect(renders).toBe(before + 1)
  })

  it('stops ticking on unmount', () => {
    const { unmount } = renderHook(() => useClock())
    unmount()
    expect(vi.getTimerCount()).toBe(0)
  })
})
