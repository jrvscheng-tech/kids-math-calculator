import { describe, it, expect, vi } from 'vitest'
import { 
  randomInt, 
  generateProblem, 
  checkAnswer, 
  calculateScore, 
  formatProblem 
} from '../src/utils/math'

describe('randomInt', () => {
  it('should return a number within the range', () => {
    for (let i = 0; i < 100; i++) {
      const result = randomInt(0, 10)
      expect(result).toBeGreaterThanOrEqual(0)
      expect(result).toBeLessThanOrEqual(10)
    }
  })

  it('should return exact value when min equals max', () => {
    expect(randomInt(5, 5)).toBe(5)
  })
})

describe('generateProblem', () => {
  it('should generate a valid addition problem', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0) // Will select addition
    
    const problem = generateProblem(20)
    
    expect(problem.operation).toBe('+')
    expect(problem.num1).toBeGreaterThanOrEqual(0)
    expect(problem.num2).toBeGreaterThanOrEqual(0)
    expect(problem.num1 + problem.num2).toBeLessThanOrEqual(20)
    expect(problem.answer).toBe(problem.num1 + problem.num2)
    
    vi.restoreAllMocks()
  })

  it('should generate a valid subtraction problem', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.9) // Will select subtraction
    
    const problem = generateProblem(20)
    
    expect(problem.operation).toBe('-')
    expect(problem.num1).toBeGreaterThanOrEqual(problem.num2)
    expect(problem.answer).toBe(problem.num1 - problem.num2)
    expect(problem.answer).toBeGreaterThanOrEqual(0)
    
    vi.restoreAllMocks()
  })

  it('should never produce negative results', () => {
    for (let i = 0; i < 100; i++) {
      const problem = generateProblem(20)
      expect(problem.answer).toBeGreaterThanOrEqual(0)
    }
  })

  it('should respect maxNumber parameter', () => {
    for (let i = 0; i < 50; i++) {
      const problem = generateProblem(10)
      expect(problem.num1).toBeLessThanOrEqual(10)
      expect(problem.num2).toBeLessThanOrEqual(10)
      expect(problem.answer).toBeLessThanOrEqual(10)
    }
  })
})

describe('checkAnswer', () => {
  it('should return true for correct answer', () => {
    const problem = { num1: 5, num2: 3, operation: '+', answer: 8 }
    expect(checkAnswer(problem, 8)).toBe(true)
  })

  it('should return false for incorrect answer', () => {
    const problem = { num1: 5, num2: 3, operation: '+', answer: 8 }
    expect(checkAnswer(problem, 7)).toBe(false)
  })

  it('should handle zero correctly', () => {
    const problem = { num1: 0, num2: 0, operation: '+', answer: 0 }
    expect(checkAnswer(problem, 0)).toBe(true)
  })
})

describe('calculateScore', () => {
  it('should return base points with no streak', () => {
    expect(calculateScore(10, 0)).toBe(10)
  })

  it('should add streak bonus', () => {
    expect(calculateScore(10, 1)).toBe(15) // 10 + 5
    expect(calculateScore(10, 2)).toBe(20) // 10 + 10
    expect(calculateScore(10, 3)).toBe(25) // 10 + 15
  })

  it('should cap streak bonus at 10x', () => {
    expect(calculateScore(10, 10)).toBe(60) // 10 + 50
    expect(calculateScore(10, 15)).toBe(60) // 10 + 50 (capped)
  })
})

describe('formatProblem', () => {
  it('should format addition problem correctly', () => {
    const problem = { num1: 5, num2: 3, operation: '+', answer: 8 }
    expect(formatProblem(problem)).toBe('5 + 3 = ?')
  })

  it('should format subtraction problem correctly', () => {
    const problem = { num1: 10, num2: 4, operation: '-', answer: 6 }
    expect(formatProblem(problem)).toBe('10 - 4 = ?')
  })
})
