import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useTheme } from '../src/hooks/useTheme'

describe('useTheme hook', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorage.getItem.mockReturnValue(null)
    document.documentElement.classList.remove('dark')
  })

  it('should initialize with light theme by default', () => {
    const { result } = renderHook(() => useTheme())
    
    expect(result.current.isDark).toBe(false)
  })

  it('should toggle to dark theme', () => {
    const { result } = renderHook(() => useTheme())
    
    act(() => {
      result.current.toggleTheme()
    })
    
    expect(result.current.isDark).toBe(true)
  })

  it('should add dark class to html element when dark', () => {
    const { result } = renderHook(() => useTheme())
    
    act(() => {
      result.current.toggleTheme()
    })
    
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('should remove dark class when switching to light', () => {
    const { result } = renderHook(() => useTheme())
    
    act(() => {
      result.current.toggleTheme()
      result.current.toggleTheme()
    })
    
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })

  it('should save theme to localStorage', () => {
    const { result } = renderHook(() => useTheme())
    
    act(() => {
      result.current.toggleTheme()
    })
    
    expect(localStorage.setItem).toHaveBeenCalledWith('kids-math-theme', 'true')
  })

  it('should load saved theme from localStorage', () => {
    localStorage.getItem.mockReturnValue('true')
    
    const { result } = renderHook(() => useTheme())
    
    expect(result.current.isDark).toBe(true)
  })
})
