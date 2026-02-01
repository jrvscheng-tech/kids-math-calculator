import { describe, it, expect, vi } from 'vitest'
import { render, screen, act } from '@testing-library/react'
import { Confetti } from '../src/components/Confetti'

describe('Confetti', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('should render confetti when show is true', () => {
    render(<Confetti show={true} />)
    
    expect(screen.getByTestId('confetti')).toBeInTheDocument()
  })

  it('should not render when show is false', () => {
    render(<Confetti show={false} />)
    
    expect(screen.queryByTestId('confetti')).not.toBeInTheDocument()
  })

  it('should remove confetti after 3 seconds', async () => {
    render(<Confetti show={true} />)
    
    expect(screen.getByTestId('confetti')).toBeInTheDocument()
    
    await act(async () => {
      vi.advanceTimersByTime(3100)
    })
    
    expect(screen.queryByTestId('confetti')).not.toBeInTheDocument()
  })

  it('should have confetti pieces as children', () => {
    render(<Confetti show={true} />)
    
    const container = screen.getByTestId('confetti')
    expect(container.children.length).toBeGreaterThan(0)
  })
})
