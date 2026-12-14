export default function FloatingHearts() {
  return (
    <div className="floating-hearts" aria-hidden="true">
      {Array.from({ length: 10 }, (_, i) => (
        <span key={i} style={{ '--i': i } as React.CSSProperties}>♥</span>
      ))}
    </div>
  )
}
