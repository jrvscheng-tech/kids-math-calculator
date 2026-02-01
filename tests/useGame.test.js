import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { renderHook, act, waitFor } from '@testing-library/react'
import { useGame } from '../src/hooks/useGame'

describe('useGame hook', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorage.getItem.mockReturnValue(null)
  })

  it('should initialize with a problem', () => {
    const { result } = renderHook(() => useGame())
    
    expect(result.current.problem).toBeDefined()
    expect(result.current.problem).toHaveProperty('num1')
    expect(result.current.problem).toHaveProperty('num2')
    expect(result.current.problem).toHaveProperty('operation')
    expect(result.current.problem).toHaveProperty('answer')
  })

  it('should initialize with empty answer', () => {
    const { result } = renderHook(() => useGame())
    
    expect(result.current.userAnswer).toBe('')
  })

  it('should initialize with zero score', () => {
    const { result } = renderHook(() => useGame())
    
    expect(result.current.score).toBe(0)
  })

  it('should append digit to answer', () => {
    const { result } = renderHook(() => useGame())
    
    act(() => {
      result.current.appendDigit('5')
    })
    
    expect(result.current.userAnswer).toBe('5')
  })

  it('should append multiple digits', () => {
    const { result } = renderHook(() => useGame())
    
    act(() => {
      result.current.appendDigit('1')
      result.current.appendDigit('2')
    })
    
    expect(result.current.userAnswer).toBe('12')
  })

  it('should limit answer to 3 digits', () => {
    const { result } = renderHook(() => useGame())
    
    act(() => {
      result.current.appendDigit('1')
      result.current.appendDigit('2')
      result.current.appendDigit('3')
      result.current.appendDigit('4')
    })
    
    expect(result.current.userAnswer).toBe('123')
  })

  it('should clear answer', () => {
    const { result } = renderHook(() => useGame())
    
    act(() => {
      result.current.appendDigit('5')
      result.current.clearAnswer()
    })
    
    expect(result.current.userAnswer).toBe('')
  })

  it('should delete last digit', () => {
    const { result } = renderHook(() => useGame())
    
    act(() => {
      result.current.appendDigit('1')
      result.current.appendDigit('2')
      result.current.deleteDigit()
    })
    
    expect(result.current.userAnswer).toBe('1')
  })

  it('should reset game', () => {
    const { result } = renderHook(() => useGame())
    
    act(() => {
      result.current.appendDigit('5')
      result.current.resetGame()
    })
    
    expect(result.current.userAnswer).toBe('')
    expect(result.current.score).toBe(0)
  })

  it('should not submit empty answer', () => {
    const { result } = renderHook(() => useGame())
    
    const initialScore = result.current.score
    
    act(() => {
      result.current.submitAnswer()
    })
    
    expect(result.current.score).toBe(initialScore)
  })

  it('should generate new problem', () => {
    const { result } = renderHook(() => useGame())
    
    act(() => {
      result.current.appendDigit('5')
      result.current.newProblem()
    })
    
    expect(result.current.problem).toBeDefined()
    expect(result.current.userAnswer).toBe('')
    expect(result.current.lastResult).toBe(null)
  })

  it('should handle correct answer submission', async () => {
    vi.useFakeTimers()
    const { result } = renderHook(() => useGame())
    
    const correctAnswer = result.current.problem.answer.toString()
    
    act(() => {
      for (const digit of correctAnswer) {
        result.current.appendDigit(digit)
      }
    })
    
    act(() => {
      result.current.submitAnswer()
    })
    
    expect(result.current.lastResult).toBe('correct')
    expect(result.current.score).toBeGreaterThan(0)
    expect(result.current.streak).toBe(1)
    expect(result.current.totalCorrect).toBe(1)
    
    vi.useRealTimers()
  })

  it('should handle wrong answer submission', async () => {
    vi.useFakeTimers()
    const { result } = renderHook(() => useGame())
    
    // Get wrong answer - add 100 to correct answer to ensure it's wrong
    const wrongAnswer = (result.current.problem.answer + 100).toString()
    
    act(() => {
      for (const digit of wrongAnswer) {
        result.current.appendDigit(digit)
      }
    })
    
    act(() => {
      result.current.submitAnswer()
    })
    
    expect(result.current.lastResult).toBe('wrong')
    expect(result.current.streak).toBe(0)
    
    vi.useRealTimers()
  })
})
