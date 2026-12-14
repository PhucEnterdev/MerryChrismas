export type GiftKind = 'message' | 'memory' | 'wish' | 'playful' | 'special'

export interface Gift {
  id: string
  title: string
  message: string
  kind: GiftKind
  color: string
  accent: string
  boxImage: string
  image?: string
  size: 'small' | 'medium' | 'large'
  position: {
    left: string
    bottom: string
  }
}
