export function ScoreDisplay({ score, highScore, streak }) {
  return (
    <div 
      className="flex flex-wrap justify-center gap-4 mb-6"
      data-testid="score-display"
    >
      <div className="score-display flex items-center gap-2">
        <span>⭐</span>
        <span data-testid="current-score">{score}</span>
        <span className="text-sm opacity-80">分</span>
      </div>
      
      <div className="score-display flex items-center gap-2" style={{background: 'linear-gradient(135deg, #fdcb6e 0%, #e17055 100%)'}}>
        <span>🏆</span>
        <span data-testid="high-score">{highScore}</span>
        <span className="text-sm opacity-80">最高</span>
      </div>
      
      {streak > 0 && (
        <div className="score-display flex items-center gap-2 animate-pulse-glow" style={{background: 'linear-gradient(135deg, #ff7675 0%, #fd79a8 100%)'}}>
          <span className="streak-flame">🔥</span>
          <span data-testid="streak-count">{streak}</span>
          <span className="text-sm opacity-80">連續</span>
        </div>
      )}
    </div>
  )
}
