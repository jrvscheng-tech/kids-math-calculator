// Math utilities for generating problems and checking answers

/**
 * Generate a random integer between min and max (inclusive)
 */
export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

/**
 * Generate a math problem for kids (addition or subtraction)
 * Ensures subtraction results are non-negative
 */
export function generateProblem(maxNumber = 20) {
  const operations = ['+', '-']
  const operation = operations[randomInt(0, 1)]
  
  let num1, num2
  
  if (operation === '+') {
    // For addition, ensure sum doesn't exceed maxNumber
    num1 = randomInt(0, maxNumber)
    num2 = randomInt(0, maxNumber - num1)
  } else {
    // For subtraction, ensure result is non-negative
    num1 = randomInt(0, maxNumber)
    num2 = randomInt(0, num1)
  }
  
  return {
    num1,
    num2,
    operation,
    answer: operation === '+' ? num1 + num2 : num1 - num2
  }
}

/**
 * Check if the user's answer is correct
 */
export function checkAnswer(problem, userAnswer) {
  return problem.answer === userAnswer
}

/**
 * Calculate score with streak bonus
 * Base: 10 points per correct answer
 * Streak bonus: +5 points for each consecutive correct answer
 */
export function calculateScore(basePoints, streak) {
  const streakBonus = Math.min(streak, 10) * 5 // Cap at 10x streak
  return basePoints + streakBonus
}

/**
 * Format problem as a string for display
 */
export function formatProblem(problem) {
  return `${problem.num1} ${problem.operation} ${problem.num2} = ?`
}
