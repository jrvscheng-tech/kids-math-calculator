// Storage utilities for persisting game state

const STORAGE_KEYS = {
  SCORE: 'kids-math-score',
  HIGH_SCORE: 'kids-math-high-score',
  ACHIEVEMENTS: 'kids-math-achievements',
  THEME: 'kids-math-theme',
  TOTAL_CORRECT: 'kids-math-total-correct',
  BEST_STREAK: 'kids-math-best-streak'
}

/**
 * Save score to localStorage
 */
export function saveScore(score) {
  try {
    localStorage.setItem(STORAGE_KEYS.SCORE, JSON.stringify(score))
  } catch (e) {
    console.warn('Failed to save score:', e)
  }
}

/**
 * Load score from localStorage
 */
export function loadScore() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.SCORE)
    return saved ? JSON.parse(saved) : 0
  } catch (e) {
    console.warn('Failed to load score:', e)
    return 0
  }
}

/**
 * Save high score to localStorage
 */
export function saveHighScore(score) {
  try {
    const currentHigh = loadHighScore()
    if (score > currentHigh) {
      localStorage.setItem(STORAGE_KEYS.HIGH_SCORE, JSON.stringify(score))
      return true
    }
    return false
  } catch (e) {
    console.warn('Failed to save high score:', e)
    return false
  }
}

/**
 * Load high score from localStorage
 */
export function loadHighScore() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.HIGH_SCORE)
    return saved ? JSON.parse(saved) : 0
  } catch (e) {
    console.warn('Failed to load high score:', e)
    return 0
  }
}

/**
 * Save achievements to localStorage
 */
export function saveAchievements(achievements) {
  try {
    localStorage.setItem(STORAGE_KEYS.ACHIEVEMENTS, JSON.stringify(achievements))
  } catch (e) {
    console.warn('Failed to save achievements:', e)
  }
}

/**
 * Load achievements from localStorage
 */
export function loadAchievements() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.ACHIEVEMENTS)
    return saved ? JSON.parse(saved) : []
  } catch (e) {
    console.warn('Failed to load achievements:', e)
    return []
  }
}

/**
 * Save theme preference
 */
export function saveTheme(isDark) {
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify(isDark))
  } catch (e) {
    console.warn('Failed to save theme:', e)
  }
}

/**
 * Load theme preference
 */
export function loadTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME)
    return saved ? JSON.parse(saved) : false
  } catch (e) {
    console.warn('Failed to load theme:', e)
    return false
  }
}

/**
 * Save stats (total correct, best streak)
 */
export function saveStats(totalCorrect, bestStreak) {
  try {
    localStorage.setItem(STORAGE_KEYS.TOTAL_CORRECT, JSON.stringify(totalCorrect))
    localStorage.setItem(STORAGE_KEYS.BEST_STREAK, JSON.stringify(bestStreak))
  } catch (e) {
    console.warn('Failed to save stats:', e)
  }
}

/**
 * Load stats
 */
export function loadStats() {
  try {
    const totalCorrect = localStorage.getItem(STORAGE_KEYS.TOTAL_CORRECT)
    const bestStreak = localStorage.getItem(STORAGE_KEYS.BEST_STREAK)
    return {
      totalCorrect: totalCorrect ? JSON.parse(totalCorrect) : 0,
      bestStreak: bestStreak ? JSON.parse(bestStreak) : 0
    }
  } catch (e) {
    console.warn('Failed to load stats:', e)
    return { totalCorrect: 0, bestStreak: 0 }
  }
}

export { STORAGE_KEYS }
