import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { ThemeToggle } from '../src/components/ThemeToggle'

describe('ThemeToggle', () => {
  it('should render sun icon in light mode', () => {
    render(<ThemeToggle isDark={false} onToggle={() => {}} />)
    
    expect(screen.getByText('☀️')).toBeInTheDocument()
  })

  it('should render moon icon in dark mode', () => {
    render(<ThemeToggle isDark={true} onToggle={() => {}} />)
    
    expect(screen.getByText('🌙')).toBeInTheDocument()
  })

  it('should call onToggle when clicked', () => {
    const onToggle = vi.fn()
    render(<ThemeToggle isDark={false} onToggle={onToggle} />)
    
    fireEvent.click(screen.getByTestId('theme-toggle'))
    
    expect(onToggle).toHaveBeenCalledTimes(1)
  })

  it('should have correct aria-label for light mode', () => {
    render(<ThemeToggle isDark={false} onToggle={() => {}} />)
    
    expect(screen.getByTestId('theme-toggle')).toHaveAttribute(
      'aria-label',
      '切換到深色模式'
    )
  })

  it('should have correct aria-label for dark mode', () => {
    render(<ThemeToggle isDark={true} onToggle={() => {}} />)
    
    expect(screen.getByTestId('theme-toggle')).toHaveAttribute(
      'aria-label',
      '切換到淺色模式'
    )
  })
})
