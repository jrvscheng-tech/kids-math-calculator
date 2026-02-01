import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { NumberPad } from '../src/components/NumberPad'

describe('NumberPad', () => {
  const mockHandlers = {
    onDigit: vi.fn(),
    onClear: vi.fn(),
    onDelete: vi.fn(),
    onSubmit: vi.fn(),
    playSound: vi.fn()
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should render all digit buttons', () => {
    render(<NumberPad {...mockHandlers} />)
    
    for (let i = 0; i <= 9; i++) {
      expect(screen.getByTestId(`digit-${i}`)).toBeInTheDocument()
    }
  })

  it('should call onDigit when number is clicked', () => {
    render(<NumberPad {...mockHandlers} />)
    
    fireEvent.click(screen.getByTestId('digit-5'))
    
    expect(mockHandlers.onDigit).toHaveBeenCalledWith('5')
    expect(mockHandlers.playSound).toHaveBeenCalledWith('click')
  })

  it('should call onClear when clear button clicked', () => {
    render(<NumberPad {...mockHandlers} />)
    
    fireEvent.click(screen.getByTestId('clear-btn'))
    
    expect(mockHandlers.onClear).toHaveBeenCalled()
  })

  it('should call onDelete when delete button clicked', () => {
    render(<NumberPad {...mockHandlers} />)
    
    fireEvent.click(screen.getByTestId('delete-btn'))
    
    expect(mockHandlers.onDelete).toHaveBeenCalled()
  })

  it('should call onSubmit when submit button clicked', () => {
    render(<NumberPad {...mockHandlers} />)
    
    fireEvent.click(screen.getByTestId('submit-btn'))
    
    expect(mockHandlers.onSubmit).toHaveBeenCalled()
  })

  it('should render submit button with correct text', () => {
    render(<NumberPad {...mockHandlers} />)
    
    expect(screen.getByTestId('submit-btn')).toHaveTextContent('確定')
  })
})
