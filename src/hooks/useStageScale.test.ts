import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import useStageScale from './useStageScale'

const setViewport = (width: number, height: number) => {
  Object.defineProperty(window, 'innerWidth', { configurable: true, value: width })
  Object.defineProperty(window, 'innerHeight', { configurable: true, value: height })
}

describe('useStageScale', () => {
  afterEach(() => setViewport(1024, 768))

  it('scales the stage to the window and follows resizes', () => {
    setViewport(2200, 1400)
    const { result } = renderHook(() => useStageScale(1100, 700))
    expect(result.current).toBe(1)

    act(() => {
      setViewport(550, 1000)
      window.dispatchEvent(new Event('resize'))
    })
    expect(result.current).toBe(0.5)
  })
})
