import { useEffect } from 'react'
import { useGame, useTheme, useSound } from './hooks'
import {
  ProblemDisplay,
  AnswerDisplay,
  NumberPad,
  ScoreDisplay,
  ThemeToggle,
  AchievementBadges,
  AchievementPopup,
  Confetti
} from './components'

function App() {
  const {
    problem,
    userAnswer,
    score,
    highScore,
    streak,
    lastResult,
    newAchievement,
    unlockedAchievements,
    appendDigit,
    clearAnswer,
    deleteDigit,
    submitAnswer,
    resetGame
  } = useGame()

  const { isDark, toggleTheme } = useTheme()
  const { playSound } = useSound()

  // Play sound on result
  useEffect(() => {
    if (lastResult === 'correct') {
      playSound('correct')
    } else if (lastResult === 'wrong') {
      playSound('wrong')
    }
  }, [lastResult, playSound])

  // Handle keyboard input
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key >= '0' && e.key <= '9') {
        appendDigit(e.key)
        playSound('click')
      } else if (e.key === 'Enter') {
        submitAnswer()
      } else if (e.key === 'Backspace') {
        deleteDigit()
        playSound('click')
      } else if (e.key === 'Escape') {
        clearAnswer()
        playSound('click')
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [appendDigit, submitAnswer, deleteDigit, clearAnswer, playSound])

  return (
    <div className="min-h-screen p-4 flex flex-col items-center justify-center">
      {/* Header */}
      <header className="w-full max-w-md flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <span className="text-3xl">🧮</span>
          <span>數學小天才</span>
        </h1>
        <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
      </header>

      {/* Score Display */}
      <ScoreDisplay score={score} highScore={highScore} streak={streak} />

      {/* Game Card */}
      <main className="game-card w-full max-w-md">
        {/* Problem */}
        <ProblemDisplay problem={problem} lastResult={lastResult} />

        {/* Answer */}
        <div className="flex justify-center my-6">
          <AnswerDisplay answer={userAnswer} lastResult={lastResult} />
        </div>

        {/* Number Pad */}
        <NumberPad
          onDigit={appendDigit}
          onClear={clearAnswer}
          onDelete={deleteDigit}
          onSubmit={submitAnswer}
          playSound={playSound}
        />

        {/* Skip/Reset */}
        <div className="flex justify-center gap-4 mt-6">
          <button
            className="px-4 py-2 rounded-xl bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            onClick={resetGame}
            data-testid="reset-btn"
          >
            🔄 重新開始
          </button>
        </div>
      </main>

      {/* Achievements */}
      <AchievementBadges unlockedIds={unlockedAchievements} showAll />

      {/* Confetti Effect */}
      <Confetti show={lastResult === 'correct'} />

      {/* Achievement Popup */}
      <AchievementPopup achievement={newAchievement} />

      {/* Footer */}
      <footer className="mt-8 text-center text-sm opacity-60">
        <p>🎓 專為 3-6 歲小朋友設計</p>
        <p>鍵盤也可以輸入喔！</p>
      </footer>
    </div>
  )
}

export default App
