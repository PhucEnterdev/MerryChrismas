import { useEffect, useState } from 'react'
import type { Gift } from '../types/gift'
import { getGiftDeliveryDelaySeconds, getGiftDeliveryTimeMs } from '../utils/giftDelivery'

interface GiftBoxProps {
  gift: Gift
  opening: boolean
  onOpen: (gift: Gift) => void
}

export default function GiftBox({ gift, opening, onOpen }: GiftBoxProps) {
  const sizeClass = `gift-${gift.size}`
  const deliveryDelay = getGiftDeliveryDelaySeconds(gift)
  const deliveryTime = getGiftDeliveryTimeMs(gift)
  const [delivered, setDelivered] = useState(false)

  useEffect(() => {
    const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 0
      : deliveryTime
    const timer = window.setTimeout(() => setDelivered(true), delay)
    return () => window.clearTimeout(timer)
  }, [deliveryTime])

  return (
    <button
      type="button"
      className={`gift-box gift-${gift.id} ${sizeClass} ${opening ? 'is-opening' : ''}`}
      disabled={!delivered}
      style={{
        left: gift.position.left,
        bottom: gift.position.bottom,
        '--gift-color': gift.color,
        '--gift-accent': gift.accent,
        '--delivery-delay': `${deliveryDelay}s`,
      } as React.CSSProperties}
      onClick={() => onOpen(gift)}
      aria-label={`Mở hộp quà ${gift.title}`}
    >
      <span className="gift-drop">
        <span className="gift-float">
          {opening && (
            <span className="gift-sparkles" aria-hidden="true">
              {Array.from({ length: 12 }, (_, i) => <i key={i} style={{ '--spark': i } as React.CSSProperties}>✦</i>)}
            </span>
          )}
          <img className="gift-art" src={gift.boxImage} alt="" draggable="false" />
        </span>
      </span>
    </button>
  )
}
