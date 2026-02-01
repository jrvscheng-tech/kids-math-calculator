import { useEffect, useState } from 'react'

const COLORS = [
  '#ff7675', '#fd79a8', '#a29bfe', '#74b9ff', 
  '#00b894', '#fdcb6e', '#e17055', '#6c5ce7'
]

function ConfettiPiece({ delay, left }) {
  const color = COLORS[Math.floor(Math.random() * COLORS.length)]
  const rotation = Math.random() * 360
  
  return (
    <div
      className="confetti"
      style={{
        left: `${left}%`,
        backgroundColor: color,
        animationDelay: `${delay}s`,
        borderRadius: Math.random() > 0.5 ? '50%' : '0',
        transform: `rotate(${rotation}deg)`
      }}
    />
  )
}

export function Confetti({ show }) {
  const [pieces, setPieces] = useState([])

  useEffect(() => {
    if (show) {
      const newPieces = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        delay: Math.random() * 0.5,
        left: Math.random() * 100
      }))
      setPieces(newPieces)
      
      const timer = setTimeout(() => setPieces([]), 3000)
      return () => clearTimeout(timer)
    } else {
      setPieces([])
    }
  }, [show])

  if (pieces.length === 0) return null

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-40" data-testid="confetti">
      {pieces.map(piece => (
        <ConfettiPiece 
          key={piece.id} 
          delay={piece.delay} 
          left={piece.left} 
        />
      ))}
    </div>
  )
}
