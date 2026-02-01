import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { AchievementBadges } from '../src/components/AchievementBadges'

describe('AchievementBadges', () => {
  it('should render unlocked achievements', () => {
    render(<AchievementBadges unlockedIds={['first_correct']} />)
    
    expect(screen.getByTestId('badge-first_correct')).toBeInTheDocument()
    expect(screen.getByTestId('badge-first_correct')).toHaveClass('badge-unlocked')
  })

  it('should not render anything when no achievements and showAll is false', () => {
    render(<AchievementBadges unlockedIds={[]} showAll={false} />)
    
    expect(screen.queryByTestId('achievement-badges')).not.toBeInTheDocument()
  })

  it('should render all achievements when showAll is true', () => {
    render(<AchievementBadges unlockedIds={[]} showAll={true} />)
    
    expect(screen.getByTestId('achievement-badges')).toBeInTheDocument()
    expect(screen.getByTestId('badge-first_correct')).toHaveClass('badge-locked')
  })

  it('should show correct emoji for achievement', () => {
    render(<AchievementBadges unlockedIds={['first_correct']} />)
    
    expect(screen.getByTestId('badge-first_correct')).toHaveTextContent('🌟')
  })

  it('should render section title', () => {
    render(<AchievementBadges unlockedIds={['first_correct']} />)
    
    expect(screen.getByText('成就徽章')).toBeInTheDocument()
  })

  it('should render multiple unlocked achievements', () => {
    render(<AchievementBadges unlockedIds={['first_correct', 'streak_3']} />)
    
    expect(screen.getByTestId('badge-first_correct')).toHaveClass('badge-unlocked')
    expect(screen.getByTestId('badge-streak_3')).toHaveClass('badge-unlocked')
  })
})
