export function AchievementPopup({ achievement }) {
  if (!achievement) return null

  return (
    <div 
      className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 animate-pop-in"
      data-testid="achievement-popup"
    >
      <div className="bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 rounded-2xl p-1">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 flex items-center gap-4">
          <div className="text-4xl animate-wiggle">
            {achievement.emoji}
          </div>
          <div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              🎉 新成就解鎖！
            </div>
            <div className="font-bold text-lg">
              {achievement.name}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300">
              {achievement.description}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
