import { useState, useCallback, useEffect } from 'react'
import { 
  generateProblem, 
  checkAnswer, 
  calculateScore,
  saveScore,
  loadScore,
  saveHighScore,
  loadHighScore,
  saveStats,
  loadStats,
  saveAchievements,
  loadAchievements,
  checkAchievements
} from '../utils'

export function useGame() {
  const [problem, setProblem] = useState(() => generateProblem())
  const [userAnswer, setUserAnswer] = useState('')
  const [score, setScore] = useState(() => loadScore())
  const [highScore, setHighScore] = useState(() => loadHighScore())
  const [streak, setStreak] = useState(0)
  const [totalCorrect, setTotalCorrect] = useState(() => loadStats().totalCorrect)
  const [bestStreak, setBestStreak] = useState(() => loadStats().bestStreak)
  const [unlockedAchievements, setUnlockedAchievements] = useState(() => loadAchievements())
  const [lastResult, setLastResult] = useState(null) // 'correct' | 'wrong' | null
  const [newAchievement, setNewAchievement] = useState(null)

  // Generate new problem
  const newProblem = useCallback(() => {
    setProblem(generateProblem())
    setUserAnswer('')
    setLastResult(null)
  }, [])

  // Append digit to answer
  const appendDigit = useCallback((digit) => {
    setUserAnswer(prev => {
      if (prev.length >= 3) return prev // Max 3 digits
      return prev + digit
    })
  }, [])

  // Clear answer
  const clearAnswer = useCallback(() => {
    setUserAnswer('')
  }, [])

  // Delete last digit
  const deleteDigit = useCallback(() => {
    setUserAnswer(prev => prev.slice(0, -1))
  }, [])

  // Submit answer
  const submitAnswer = useCallback(() => {
    if (userAnswer === '') return false

    const numAnswer = parseInt(userAnswer, 10)
    const isCorrect = checkAnswer(problem, numAnswer)

    if (isCorrect) {
      const newStreak = streak + 1
      const points = calculateScore(10, newStreak)
      const newScore = score + points
      const newTotalCorrect = totalCorrect + 1
      const newBestStreak = Math.max(bestStreak, newStreak)

      setStreak(newStreak)
      setScore(newScore)
      setTotalCorrect(newTotalCorrect)
      setBestStreak(newBestStreak)
      setLastResult('correct')

      // Save to storage
      saveScore(newScore)
      saveStats(newTotalCorrect, newBestStreak)
      
      // Check high score
      if (saveHighScore(newScore)) {
        setHighScore(newScore)
      }

      // Check achievements
      const stats = {
        totalCorrect: newTotalCorrect,
        bestStreak: newBestStreak,
        currentScore: newScore
      }
      const newlyUnlocked = checkAchievements(stats, unlockedAchievements)
      if (newlyUnlocked.length > 0) {
        const updatedAchievements = [...unlockedAchievements, ...newlyUnlocked.map(a => a.id)]
        setUnlockedAchievements(updatedAchievements)
        saveAchievements(updatedAchievements)
        setNewAchievement(newlyUnlocked[0])
        setTimeout(() => setNewAchievement(null), 3000)
      }

      // Generate new problem after a short delay
      setTimeout(newProblem, 1500)
    } else {
      setStreak(0)
      setLastResult('wrong')
      setTimeout(() => setLastResult(null), 1000)
    }

    return isCorrect
  }, [userAnswer, problem, streak, score, totalCorrect, bestStreak, unlockedAchievements, newProblem])

  // Reset game
  const resetGame = useCallback(() => {
    setScore(0)
    setStreak(0)
    saveScore(0)
    newProblem()
  }, [newProblem])

  return {
    problem,
    userAnswer,
    score,
    highScore,
    streak,
    totalCorrect,
    bestStreak,
    lastResult,
    newAchievement,
    unlockedAchievements,
    appendDigit,
    clearAnswer,
    deleteDigit,
    submitAnswer,
    resetGame,
    newProblem
  }
}
