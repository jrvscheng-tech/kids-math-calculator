import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ScoreDisplay } from '../src/components/ScoreDisplay'

describe('ScoreDisplay', () => {
  it('should display current score', () => {
    render(<ScoreDisplay score={150} highScore={200} streak={0} />)
    
    expect(screen.getByTestId('current-score')).toHaveTextContent('150')
  })

  it('should display high score', () => {
    render(<ScoreDisplay score={150} highScore={200} streak={0} />)
    
    expect(screen.getByTestId('high-score')).toHaveTextContent('200')
  })

  it('should display streak when greater than 0', () => {
    render(<ScoreDisplay score={150} highScore={200} streak={5} />)
    
    expect(screen.getByTestId('streak-count')).toHaveTextContent('5')
  })

  it('should not display streak when 0', () => {
    render(<ScoreDisplay score={150} highScore={200} streak={0} />)
    
    expect(screen.queryByTestId('streak-count')).not.toBeInTheDocument()
  })

  it('should show fire emoji for streak', () => {
    render(<ScoreDisplay score={150} highScore={200} streak={3} />)
    
    expect(screen.getByText('🔥')).toBeInTheDocument()
  })

  it('should show star emoji for score', () => {
    render(<ScoreDisplay score={100} highScore={100} streak={0} />)
    
    expect(screen.getByText('⭐')).toBeInTheDocument()
  })

  it('should show trophy emoji for high score', () => {
    render(<ScoreDisplay score={100} highScore={100} streak={0} />)
    
    expect(screen.getByText('🏆')).toBeInTheDocument()
  })
})
