import type { Gift } from '../types/gift'

const giftDropDurationSeconds = 1.05

export function getGiftDeliveryDelaySeconds(gift: Gift) {
  const left = Number.parseFloat(gift.position.left)
  return Math.max(0, ((left + 36) / 154) * 24)
}

export function getGiftDeliveryTimeMs(gift: Gift) {
  return (getGiftDeliveryDelaySeconds(gift) + giftDropDurationSeconds) * 1000
}
