import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { AnswerDisplay } from '../src/components/AnswerDisplay'

describe('AnswerDisplay', () => {
  it('should show placeholder when no answer', () => {
    render(<AnswerDisplay answer="" lastResult={null} />)
    
    expect(screen.getByText('輸入答案')).toBeInTheDocument()
  })

  it('should display the answer', () => {
    render(<AnswerDisplay answer="42" lastResult={null} />)
    
    expect(screen.getByText('42')).toBeInTheDocument()
  })

  it('should show checkmark on correct', () => {
    render(<AnswerDisplay answer="8" lastResult="correct" />)
    
    expect(screen.getByText('✅')).toBeInTheDocument()
  })

  it('should show X on wrong', () => {
    render(<AnswerDisplay answer="7" lastResult="wrong" />)
    
    expect(screen.getByText('❌')).toBeInTheDocument()
  })

  it('should apply correct styling on correct answer', () => {
    render(<AnswerDisplay answer="8" lastResult="correct" />)
    
    const display = screen.getByTestId('answer-display')
    expect(display).toHaveClass('border-green-500')
  })

  it('should apply error styling on wrong answer', () => {
    render(<AnswerDisplay answer="7" lastResult="wrong" />)
    
    const display = screen.getByTestId('answer-display')
    expect(display).toHaveClass('border-red-500')
  })
})
