export function AnswerDisplay({ answer, lastResult }) {
  const resultClass = lastResult === 'correct' 
    ? 'border-green-500 bg-green-50 dark:bg-green-900/20' 
    : lastResult === 'wrong' 
      ? 'border-red-500 bg-red-50 dark:bg-red-900/20' 
      : ''

  return (
    <div 
      className={`answer-display ${resultClass}`}
      data-testid="answer-display"
    >
      {answer || (
        <span className="text-gray-400 text-xl">輸入答案</span>
      )}
      {lastResult === 'correct' && (
        <span className="ml-2 animate-bounce-in">✅</span>
      )}
      {lastResult === 'wrong' && (
        <span className="ml-2 animate-shake">❌</span>
      )}
    </div>
  )
}
