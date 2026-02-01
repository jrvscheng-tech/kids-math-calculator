import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App from '../src/App'

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorage.getItem.mockReturnValue(null)
  })

  it('should render the app title', () => {
    render(<App />)
    
    expect(screen.getByText('數學小天才')).toBeInTheDocument()
  })

  it('should render the calculator emoji in header', () => {
    render(<App />)
    
    const header = screen.getByRole('banner')
    expect(header.textContent).toContain('🧮')
  })

  it('should render the problem display', () => {
    render(<App />)
    
    expect(screen.getByTestId('problem-display')).toBeInTheDocument()
  })

  it('should render the number pad', () => {
    render(<App />)
    
    expect(screen.getByTestId('number-pad')).toBeInTheDocument()
  })

  it('should render the score display', () => {
    render(<App />)
    
    expect(screen.getByTestId('score-display')).toBeInTheDocument()
  })

  it('should render the theme toggle', () => {
    render(<App />)
    
    expect(screen.getByTestId('theme-toggle')).toBeInTheDocument()
  })

  it('should render the reset button', () => {
    render(<App />)
    
    expect(screen.getByTestId('reset-btn')).toBeInTheDocument()
  })

  it('should render footer text', () => {
    render(<App />)
    
    expect(screen.getByText(/專為 3-6 歲小朋友設計/)).toBeInTheDocument()
  })

  it('should update answer when number is clicked', () => {
    render(<App />)
    
    fireEvent.click(screen.getByTestId('digit-5'))
    
    expect(screen.getByTestId('answer-display')).toHaveTextContent('5')
  })

  it('should clear answer when clear button is clicked', () => {
    render(<App />)
    
    fireEvent.click(screen.getByTestId('digit-5'))
    fireEvent.click(screen.getByTestId('clear-btn'))
    
    expect(screen.getByTestId('answer-display')).toHaveTextContent('輸入答案')
  })

  it('should delete last digit when delete button is clicked', () => {
    render(<App />)
    
    fireEvent.click(screen.getByTestId('digit-1'))
    fireEvent.click(screen.getByTestId('digit-2'))
    fireEvent.click(screen.getByTestId('delete-btn'))
    
    expect(screen.getByTestId('answer-display')).toHaveTextContent('1')
  })

  it('should toggle theme when theme button is clicked', () => {
    render(<App />)
    
    expect(screen.getByText('☀️')).toBeInTheDocument()
    
    fireEvent.click(screen.getByTestId('theme-toggle'))
    
    expect(screen.getByText('🌙')).toBeInTheDocument()
  })

  it('should render achievement badges section', () => {
    render(<App />)
    
    expect(screen.getByTestId('achievement-badges')).toBeInTheDocument()
  })

  it('should handle keyboard number input', () => {
    render(<App />)
    
    fireEvent.keyDown(window, { key: '7' })
    
    expect(screen.getByTestId('answer-display')).toHaveTextContent('7')
  })

  it('should handle keyboard backspace', () => {
    render(<App />)
    
    fireEvent.keyDown(window, { key: '5' })
    fireEvent.keyDown(window, { key: '3' })
    fireEvent.keyDown(window, { key: 'Backspace' })
    
    expect(screen.getByTestId('answer-display')).toHaveTextContent('5')
  })

  it('should handle keyboard escape to clear', () => {
    render(<App />)
    
    fireEvent.keyDown(window, { key: '5' })
    fireEvent.keyDown(window, { key: 'Escape' })
    
    expect(screen.getByTestId('answer-display')).toHaveTextContent('輸入答案')
  })
})
