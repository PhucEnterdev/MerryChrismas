import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X, Sparkles } from 'lucide-react'
import type { Gift } from '../types/gift'
import FloatingHearts from './FloatingHearts'

interface GiftModalProps {
  gift: Gift | null
  onClose: () => void
}

export default function GiftModal({ gift, onClose }: GiftModalProps) {
  const [failedImageId, setFailedImageId] = useState<string | null>(null)

  useEffect(() => {
    if (!gift) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [gift, onClose])

  return (
    <AnimatePresence>
      {gift && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
          role="presentation"
        >
          <motion.section
            className={`gift-modal ${gift.kind === 'special' ? 'special-modal' : ''}`}
            initial={{ opacity: 0, y: 35, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="gift-modal-title"
          >
            <button className="modal-close" type="button" onClick={onClose} aria-label="Đóng món quà">
              <X size={20} />
            </button>

            {gift.kind === 'special' ? (
              <>
                <FloatingHearts />
                <div className="polaroid">
                  {failedImageId !== gift.id ? (
                    <img src={gift.image} alt="Khoảnh khắc Giáng sinh đáng nhớ" onError={() => setFailedImageId(gift.id)} />
                  ) : (
                    <div className="photo-fallback">
                      <div className="fallback-hearts">✦</div>
                      <span>Món quà của yêu thương</span>
                      <small>Gửi bạn trong đêm Giáng sinh</small>
                    </div>
                  )}
                  <span className="photo-caption">Gửi bạn · Đêm Giáng sinh</span>
                </div>
                <div className="special-copy">
                  <Sparkles size={18} />
                  <h2 id="gift-modal-title">{gift.title}</h2>
                  <p>{gift.message}</p>
                </div>
              </>
            ) : (
              <div className="normal-gift-copy">
                <img className="gift-reward-art" src={gift.boxImage} alt="" />
                <span className="gift-eyebrow">Hộp quà đêm Giáng sinh</span>
                <h2 id="gift-modal-title">{gift.title}</h2>
                <p>{gift.message}</p>
              </div>
            )}
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
