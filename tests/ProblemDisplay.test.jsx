import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ProblemDisplay } from '../src/components/ProblemDisplay'

describe('ProblemDisplay', () => {
  const mockProblem = { num1: 5, num2: 3, operation: '+', answer: 8 }

  it('should render the problem', () => {
    render(<ProblemDisplay problem={mockProblem} lastResult={null} />)
    
    expect(screen.getByText('5')).toBeInTheDocument()
    expect(screen.getByText('+')).toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument()
    expect(screen.getByText('=')).toBeInTheDocument()
    expect(screen.getByText('?')).toBeInTheDocument()
  })

  it('should apply bounce animation on correct', () => {
    render(<ProblemDisplay problem={mockProblem} lastResult="correct" />)
    
    const display = screen.getByTestId('problem-display')
    expect(display).toHaveClass('animate-bounce-in')
  })

  it('should apply shake animation on wrong', () => {
    render(<ProblemDisplay problem={mockProblem} lastResult="wrong" />)
    
    const display = screen.getByTestId('problem-display')
    expect(display).toHaveClass('animate-shake')
  })

  it('should render subtraction problem', () => {
    const subProblem = { num1: 10, num2: 4, operation: '-', answer: 6 }
    render(<ProblemDisplay problem={subProblem} lastResult={null} />)
    
    expect(screen.getByText('10')).toBeInTheDocument()
    expect(screen.getByText('-')).toBeInTheDocument()
    expect(screen.getByText('4')).toBeInTheDocument()
  })
})
