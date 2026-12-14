interface ChristmasHouseProps {
  variant: 1 | 2 | 3
  className: string
}

const houseImages = {
  1: '/images/ngoinha1.png',
  2: '/images/ngoinha2.png',
  3: '/images/ngoinha3.png',
} as const

export default function ChristmasHouse({ variant, className }: ChristmasHouseProps) {
  return (
    <div className={`house house-${variant} ${className}`}>
      <img src={houseImages[variant]} alt="" draggable="false" />
    </div>
  )
}
