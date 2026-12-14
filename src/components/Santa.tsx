import { motion } from 'motion/react'

export default function Santa() {
  return (
    <div className="santa-route" aria-label="Ông già Noel đang bay qua bầu trời">
      <div className="santa-facing">
        <motion.div
          className="santa-flight"
          animate={{ y: [0, -7, 3, 0], rotate: [0, -1, 1, 0] }}
          transition={{
            y: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
            rotate: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <img src="/images/pngegg.png" alt="" />
        </motion.div>
      </div>
    </div>
  )
}
