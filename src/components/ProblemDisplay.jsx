import { formatProblem } from '../utils'

export function ProblemDisplay({ problem, lastResult }) {
  const resultClass = lastResult === 'correct' 
    ? 'animate-bounce-in' 
    : lastResult === 'wrong' 
      ? 'animate-shake' 
      : ''

  return (
    <div 
      className={`problem-display ${resultClass}`}
      data-testid="problem-display"
    >
      <span className="text-purple-600 dark:text-purple-400">
        {problem.num1}
      </span>
      <span className="mx-4 text-pink-500">
        {problem.operation}
      </span>
      <span className="text-blue-600 dark:text-blue-400">
        {problem.num2}
      </span>
      <span className="mx-4 text-gray-600 dark:text-gray-400">
        =
      </span>
      <span className="text-green-600 dark:text-green-400">
        ?
      </span>
    </div>
  )
}
