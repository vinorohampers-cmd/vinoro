import type { HamperProduct } from '@/data/hampers'

export interface BagLineItem {
  key: string
  kind: 'curated' | 'custom'
  hamperId?: string
  name: string
  image: string
  unitPrice: number
  quantity: number
  packaging: string
  customItems?: string[]
  targetBudget?: string
  giftNote?: string
  brandingRequested?: boolean
}

export interface SubmissionResult {
  referenceId: string
  sheetSynced: boolean
  whatsappUrl: string
  message: string
}

export type LegalDocType = 'privacy' | 'terms' | 'shipping' | null

export interface ProductActionHandlers {
  onQuickView: (hamper: HamperProduct) => void
  onAddToBag: (hamper: HamperProduct, qty?: number, giftNote?: string) => void
  onToggleWishlist: (hamperId: string) => void
  wishlistIds: string[]
}
