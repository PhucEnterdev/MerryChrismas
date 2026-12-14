import { useState } from 'react'
import Stars from './components/Stars'
import Snowfall from './components/Snowfall'
import Santa from './components/Santa'
import ChristmasHouse from './components/ChristmasHouse'
import ChristmasTree from './components/ChristmasTree'
import GiftBox from './components/GiftBox'
import GiftModal from './components/GiftModal'
import BackgroundMusic from './components/BackgroundMusic'
import { gifts } from './data/gifts'
import type { Gift } from './types/gift'

function App() {
  const [selectedGift, setSelectedGift] = useState<Gift | null>(null)
  const [openingGiftId, setOpeningGiftId] = useState<string | null>(null)

  const openGift = (gift: Gift) => {
    if (openingGiftId) return
    const surprise = gifts[Math.floor(Math.random() * gifts.length)]
    setOpeningGiftId(gift.id)
    window.setTimeout(() => {
      setSelectedGift(surprise)
      setOpeningGiftId(null)
    }, 620)
  }

  return (
    <main className="christmas-scene">
      <Stars />
      <div className="sky-haze" />
      <div className="far-hills hill-one" />
      <div className="far-hills hill-two" />
      <div className="pine-ridge ridge-back" aria-hidden="true" />
      <div className="pine-ridge ridge-front" aria-hidden="true" />
      <div className="village">
        <ChristmasHouse variant={1} className="house-left" />
        <ChristmasHouse variant={2} className="house-center" />
        <ChristmasHouse variant={3} className="house-right" />
        <ChristmasHouse variant={1} className="house-far-left" />
        <ChristmasHouse variant={2} className="house-far-right" />
      </div>
      <Santa />
      <Snowfall />

      <header className="welcome-copy">
        <span className="eyebrow">✦ GIÁNG SINH BÊN NHAU ✦</span>
        <h1>GIÁNG SINH AN LÀNH</h1>
        <p>Chúc em yêu có một mùa giáng sinh an lành bên anh.</p>
        <p className="gift-instruction">Em yêu ơi, hãy mở quà 🎁</p>
      </header>

      <div className="ground">
        <div className="ground-glow" />
        <div className="path-snow" />
      </div>

      <ChristmasTree />

      <section className="gifts" aria-label="Những món quà Giáng sinh">
        {gifts.map((gift) => (
          <GiftBox
            key={gift.id}
            gift={gift}
            opening={openingGiftId === gift.id}
            onOpen={openGift}
          />
        ))}
      </section>

      <BackgroundMusic />
      <GiftModal gift={selectedGift} onClose={() => setSelectedGift(null)} />
    </main>
  )
}

export default App
