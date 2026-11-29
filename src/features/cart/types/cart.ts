import { DeliveryType, ItemStatus } from '@/features/item/types/item'

/**
 * 장바구니 아이템
 */
export interface CartItem {
  cartItemId: number
  itemId: number
  name: string
  price: number
  quantity: number
  thumbnailUrl: string
  deliveryType: DeliveryType
  // Older cart responses omit these fields; treat that response as stock-unknown.
  itemStatus?: ItemStatus
  stockQuantity?: number
  checked: boolean // UI 전용 (API 요청 시 제외)
}

export const getCartItemAvailableStock = (item: CartItem): number | undefined => {
  if (typeof item.stockQuantity !== 'number' || !Number.isFinite(item.stockQuantity)) {
    return undefined
  }

  return Math.max(0, Math.floor(item.stockQuantity))
}

export const canChangeCartItemQuantity = (item: CartItem): boolean => {
  const availableStock = getCartItemAvailableStock(item)
  const hasInactiveStatus =
    item.itemStatus !== undefined && item.itemStatus !== 'ACTIVE'

  return !hasInactiveStatus && availableStock !== 0
}

export interface CartResponse {
  cartId: number
  totalPrice: number
  totalCount: number // 헤더 장바구니 최종 갯수 표시하기 위함
  items: CartItem[]
}
/**
 * 장바구니 추가 요청
 */
export interface CartAddRequest {
  itemId: number
  quantity: number
}

/**
 * 장바구니 수량 변경 요청
 */
export interface CartUpdateRequest {
  cartItemId: number
  quantity: number
}

export interface CartDeleteRequest {
  cartItemIds: number[]
}
