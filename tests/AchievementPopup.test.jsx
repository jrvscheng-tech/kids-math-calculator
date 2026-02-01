import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { AchievementPopup } from '../src/components/AchievementPopup'

describe('AchievementPopup', () => {
  const mockAchievement = {
    id: 'first_correct',
    name: '第一步',
    description: '答對第一題',
    emoji: '🌟'
  }

  it('should render achievement popup', () => {
    render(<AchievementPopup achievement={mockAchievement} />)
    
    expect(screen.getByTestId('achievement-popup')).toBeInTheDocument()
  })

  it('should display achievement name', () => {
    render(<AchievementPopup achievement={mockAchievement} />)
    
    expect(screen.getByText('第一步')).toBeInTheDocument()
  })

  it('should display achievement description', () => {
    render(<AchievementPopup achievement={mockAchievement} />)
    
    expect(screen.getByText('答對第一題')).toBeInTheDocument()
  })

  it('should display achievement emoji', () => {
    render(<AchievementPopup achievement={mockAchievement} />)
    
    expect(screen.getByText('🌟')).toBeInTheDocument()
  })

  it('should display unlock message', () => {
    render(<AchievementPopup achievement={mockAchievement} />)
    
    expect(screen.getByText(/新成就解鎖/)).toBeInTheDocument()
  })

  it('should render nothing when achievement is null', () => {
    const { container } = render(<AchievementPopup achievement={null} />)
    
    expect(container.firstChild).toBeNull()
  })
})
