import { getAchievementsWithStatus } from '../utils'

export function AchievementBadges({ unlockedIds, showAll = false }) {
  const achievements = getAchievementsWithStatus(unlockedIds)
  const displayAchievements = showAll 
    ? achievements 
    : achievements.filter(a => a.unlocked)

  if (displayAchievements.length === 0 && !showAll) {
    return null
  }

  return (
    <div 
      className="mt-6"
      data-testid="achievement-badges"
    >
      <h3 className="text-center text-lg font-bold mb-4 flex items-center justify-center gap-2">
        <span>🎖️</span>
        <span>成就徽章</span>
      </h3>
      
      <div className="flex flex-wrap justify-center gap-3">
        {displayAchievements.map(achievement => (
          <div
            key={achievement.id}
            className={`badge ${achievement.unlocked ? 'badge-unlocked animate-pop-in' : 'badge-locked'}`}
            title={`${achievement.name}: ${achievement.description}`}
            data-testid={`badge-${achievement.id}`}
          >
            {achievement.emoji}
          </div>
        ))}
      </div>
    </div>
  )
}
