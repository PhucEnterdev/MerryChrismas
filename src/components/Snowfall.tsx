import { useMemo } from 'react'

export default function Snowfall() {
  const flakes = useMemo(() => Array.from({ length: 140 }, (_, i) => ({
    id: i,
    left: `${(i * 37) % 100}%`,
    size: 1.5 + ((i * 5) % 5),
    duration: 7 + ((i * 11) % 10),
    delay: -((i * 7) % 17),
    drift: `${-48 + ((i * 13) % 96)}px`,
    opacity: 0.3 + ((i * 7) % 60) / 100,
  })), [])

  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((flake) => (
        <span
          key={flake.id}
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            '--drift': flake.drift,
          } as React.CSSProperties}
        />
      ))}
    </div>
  )
}
