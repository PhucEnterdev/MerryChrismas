import { useMemo } from 'react'

export default function Stars() {
  const stars = useMemo(() => Array.from({ length: 38 }, (_, i) => ({
    id: i,
    left: `${(i * 29 + 3) % 96}%`,
    top: `${4 + ((i * 17) % 42)}%`,
    size: i % 9 === 0 ? 3 : i % 4 === 0 ? 2 : 1,
    delay: `${-(i % 8) * 0.7}s`,
  })), [])

  return (
    <div className="stars" aria-hidden="true">
      <div className="moon"><div className="moon-glow" /></div>
      {stars.map((star) => (
        <span
          key={star.id}
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            animationDelay: star.delay,
          }}
        />
      ))}
    </div>
  )
}
