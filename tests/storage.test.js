import { describe, it, expect, vi, beforeEach } from 'vitest'
import {
  saveScore,
  loadScore,
  saveHighScore,
  loadHighScore,
  saveAchievements,
  loadAchievements,
  saveTheme,
  loadTheme,
  saveStats,
  loadStats
} from '../src/utils/storage'

describe('Storage utilities', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorage.getItem.mockReturnValue(null)
  })

  describe('Score storage', () => {
    it('should save score to localStorage', () => {
      saveScore(100)
      expect(localStorage.setItem).toHaveBeenCalledWith('kids-math-score', '100')
    })

    it('should load score from localStorage', () => {
      localStorage.getItem.mockReturnValue('150')
      expect(loadScore()).toBe(150)
    })

    it('should return 0 when no score saved', () => {
      localStorage.getItem.mockReturnValue(null)
      expect(loadScore()).toBe(0)
    })
  })

  describe('High score storage', () => {
    it('should save new high score if higher', () => {
      localStorage.getItem.mockReturnValue('50')
      const result = saveHighScore(100)
      expect(result).toBe(true)
      expect(localStorage.setItem).toHaveBeenCalledWith('kids-math-high-score', '100')
    })

    it('should not save if score is lower', () => {
      localStorage.getItem.mockReturnValue('100')
      const result = saveHighScore(50)
      expect(result).toBe(false)
    })

    it('should load high score from localStorage', () => {
      localStorage.getItem.mockReturnValue('200')
      expect(loadHighScore()).toBe(200)
    })
  })

  describe('Achievement storage', () => {
    it('should save achievements array', () => {
      const achievements = ['first_correct', 'ten_correct']
      saveAchievements(achievements)
      expect(localStorage.setItem).toHaveBeenCalledWith(
        'kids-math-achievements',
        JSON.stringify(achievements)
      )
    })

    it('should load achievements from localStorage', () => {
      localStorage.getItem.mockReturnValue('["first_correct"]')
      expect(loadAchievements()).toEqual(['first_correct'])
    })

    it('should return empty array when no achievements', () => {
      localStorage.getItem.mockReturnValue(null)
      expect(loadAchievements()).toEqual([])
    })
  })

  describe('Theme storage', () => {
    it('should save theme preference', () => {
      saveTheme(true)
      expect(localStorage.setItem).toHaveBeenCalledWith('kids-math-theme', 'true')
    })

    it('should load theme from localStorage', () => {
      localStorage.getItem.mockReturnValue('true')
      expect(loadTheme()).toBe(true)
    })

    it('should return false when no theme saved', () => {
      localStorage.getItem.mockReturnValue(null)
      expect(loadTheme()).toBe(false)
    })
  })

  describe('Stats storage', () => {
    it('should save stats', () => {
      saveStats(50, 10)
      expect(localStorage.setItem).toHaveBeenCalledWith('kids-math-total-correct', '50')
      expect(localStorage.setItem).toHaveBeenCalledWith('kids-math-best-streak', '10')
    })

    it('should load stats from localStorage', () => {
      localStorage.getItem
        .mockReturnValueOnce('30')
        .mockReturnValueOnce('5')
      
      const stats = loadStats()
      expect(stats.totalCorrect).toBe(30)
      expect(stats.bestStreak).toBe(5)
    })

    it('should return zeros when no stats saved', () => {
      localStorage.getItem.mockReturnValue(null)
      const stats = loadStats()
      expect(stats.totalCorrect).toBe(0)
      expect(stats.bestStreak).toBe(0)
    })
  })
})
