import { describe, it, expect, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useSound } from '../src/hooks/useSound'

describe('useSound hook', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should have playSound function', () => {
    const { result } = renderHook(() => useSound())
    
    expect(typeof result.current.playSound).toBe('function')
  })

  it('should have toggleSound function', () => {
    const { result } = renderHook(() => useSound())
    
    expect(typeof result.current.toggleSound).toBe('function')
  })

  it('should call Audio when playing sound', () => {
    const { result } = renderHook(() => useSound())
    
    act(() => {
      result.current.playSound('click')
    })
    
    expect(global.Audio).toHaveBeenCalled()
  })

  it('should handle different sound types', () => {
    const { result } = renderHook(() => useSound())
    const callsBefore = global.Audio.mock.calls.length
    
    act(() => {
      result.current.playSound('correct')
      result.current.playSound('wrong')
    })
    
    expect(global.Audio).toHaveBeenCalledTimes(callsBefore + 2)
  })
})
