import { describe, it, expect } from 'vitest'
import {
  ACHIEVEMENTS,
  checkAchievements,
  getAchievementsWithStatus
} from '../src/utils/achievements'

describe('ACHIEVEMENTS', () => {
  it('should have all required achievement properties', () => {
    ACHIEVEMENTS.forEach(achievement => {
      expect(achievement).toHaveProperty('id')
      expect(achievement).toHaveProperty('name')
      expect(achievement).toHaveProperty('description')
      expect(achievement).toHaveProperty('emoji')
      expect(achievement).toHaveProperty('condition')
      expect(typeof achievement.condition).toBe('function')
    })
  })

  it('should have unique ids', () => {
    const ids = ACHIEVEMENTS.map(a => a.id)
    const uniqueIds = new Set(ids)
    expect(ids.length).toBe(uniqueIds.size)
  })
})

describe('checkAchievements', () => {
  it('should return newly unlocked achievements', () => {
    const stats = { totalCorrect: 1, bestStreak: 0, currentScore: 10 }
    const unlocked = checkAchievements(stats, [])
    
    expect(unlocked.some(a => a.id === 'first_correct')).toBe(true)
  })

  it('should not return already unlocked achievements', () => {
    const stats = { totalCorrect: 1, bestStreak: 0, currentScore: 10 }
    const unlocked = checkAchievements(stats, ['first_correct'])
    
    expect(unlocked.some(a => a.id === 'first_correct')).toBe(false)
  })

  it('should handle streak achievements', () => {
    const stats = { totalCorrect: 5, bestStreak: 5, currentScore: 50 }
    const unlocked = checkAchievements(stats, [])
    
    expect(unlocked.some(a => a.id === 'streak_3')).toBe(true)
    expect(unlocked.some(a => a.id === 'streak_5')).toBe(true)
  })

  it('should handle score achievements', () => {
    const stats = { totalCorrect: 20, bestStreak: 5, currentScore: 100 }
    const unlocked = checkAchievements(stats, [])
    
    expect(unlocked.some(a => a.id === 'score_100')).toBe(true)
  })

  it('should return multiple achievements at once', () => {
    const stats = { totalCorrect: 10, bestStreak: 3, currentScore: 100 }
    const unlocked = checkAchievements(stats, [])
    
    expect(unlocked.length).toBeGreaterThan(1)
  })
})

describe('getAchievementsWithStatus', () => {
  it('should return all achievements with unlock status', () => {
    const result = getAchievementsWithStatus(['first_correct'])
    
    expect(result.length).toBe(ACHIEVEMENTS.length)
    
    const firstCorrect = result.find(a => a.id === 'first_correct')
    expect(firstCorrect.unlocked).toBe(true)
    
    const tenCorrect = result.find(a => a.id === 'ten_correct')
    expect(tenCorrect.unlocked).toBe(false)
  })

  it('should mark all as locked when empty array', () => {
    const result = getAchievementsWithStatus([])
    
    result.forEach(achievement => {
      expect(achievement.unlocked).toBe(false)
    })
  })
})
