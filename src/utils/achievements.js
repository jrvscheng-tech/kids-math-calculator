// Achievement definitions and logic

export const ACHIEVEMENTS = [
  {
    id: 'first_correct',
    name: '第一步',
    description: '答對第一題',
    emoji: '🌟',
    condition: (stats) => stats.totalCorrect >= 1
  },
  {
    id: 'ten_correct',
    name: '小小數學家',
    description: '累計答對 10 題',
    emoji: '🧮',
    condition: (stats) => stats.totalCorrect >= 10
  },
  {
    id: 'fifty_correct',
    name: '數學高手',
    description: '累計答對 50 題',
    emoji: '🏆',
    condition: (stats) => stats.totalCorrect >= 50
  },
  {
    id: 'hundred_correct',
    name: '數學大師',
    description: '累計答對 100 題',
    emoji: '👑',
    condition: (stats) => stats.totalCorrect >= 100
  },
  {
    id: 'streak_3',
    name: '連續達人',
    description: '連續答對 3 題',
    emoji: '🔥',
    condition: (stats) => stats.bestStreak >= 3
  },
  {
    id: 'streak_5',
    name: '火力全開',
    description: '連續答對 5 題',
    emoji: '⚡',
    condition: (stats) => stats.bestStreak >= 5
  },
  {
    id: 'streak_10',
    name: '完美連擊',
    description: '連續答對 10 題',
    emoji: '💎',
    condition: (stats) => stats.bestStreak >= 10
  },
  {
    id: 'score_100',
    name: '百分達人',
    description: '單次遊戲得到 100 分',
    emoji: '💯',
    condition: (stats) => stats.currentScore >= 100
  },
  {
    id: 'score_500',
    name: '分數王',
    description: '單次遊戲得到 500 分',
    emoji: '🎯',
    condition: (stats) => stats.currentScore >= 500
  }
]

/**
 * Check for newly unlocked achievements
 */
export function checkAchievements(stats, unlockedIds) {
  const newlyUnlocked = []
  
  for (const achievement of ACHIEVEMENTS) {
    if (!unlockedIds.includes(achievement.id) && achievement.condition(stats)) {
      newlyUnlocked.push(achievement)
    }
  }
  
  return newlyUnlocked
}

/**
 * Get all achievements with their unlock status
 */
export function getAchievementsWithStatus(unlockedIds) {
  return ACHIEVEMENTS.map(achievement => ({
    ...achievement,
    unlocked: unlockedIds.includes(achievement.id)
  }))
}
