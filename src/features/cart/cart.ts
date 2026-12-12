import { createContext, useContext } from 'react'
import { COUPONS, MAX_QTY, SHIPPING } from '../../shared/config'
import { findProduct, type Product } from '../catalog'

export const STORAGE_KEY = 'tobar-cart-v1'

export interface CartLine {
  id: string
  size: string
  qty: number
}

export interface CartState {
  lines: CartLine[]
  coupon: string | null
}

export type CartAction =
  | { type: 'add'; id: string; size: string; qty: number }
  | { type: 'setQty'; id: string; size: string; qty: number }
  | { type: 'remove'; id: string; size: string }
  | { type: 'coupon'; code: string | null }
  | { type: 'clear' }
  | { type: 'replace'; state: CartState }

const clamp = (qty: number) => Math.min(MAX_QTY, Math.max(1, Math.trunc(qty)))

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'add': {
      const same = (l: CartLine) => l.id === action.id && l.size === action.size
      const lines = state.lines.some(same)
        ? state.lines.map((l) => (same(l) ? { ...l, qty: clamp(l.qty + action.qty) } : l))
        : [...state.lines, { id: action.id, size: action.size, qty: clamp(action.qty) }]
      return { ...state, lines }
    }
    case 'setQty':
      return {
        ...state,
        lines: state.lines.map((l) =>
          l.id === action.id && l.size === action.size ? { ...l, qty: clamp(action.qty) } : l,
        ),
      }
    case 'remove':
      return {
        ...state,
        lines: state.lines.filter((l) => l.id !== action.id || l.size !== action.size),
      }
    case 'coupon':
      return { ...state, coupon: action.code }
    case 'clear':
      return { lines: [], coupon: null }
    case 'replace':
      return action.state
  }
}

/** Lee el carrito guardado, descartando datos corruptos o productos que ya no existen. */
export function parseCart(raw: string | null): CartState {
  const empty: CartState = { lines: [], coupon: null }
  if (!raw) return empty
  try {
    const data = JSON.parse(raw) as Partial<CartState> | null
    const lines = Array.isArray(data?.lines)
      ? data.lines
          .filter((l) => Number.isFinite(l?.qty) && findProduct(l.id)?.sizes.includes(l.size))
          .map((l) => ({ id: l.id, size: l.size, qty: clamp(l.qty) }))
      : []
    const coupon = typeof data?.coupon === 'string' && Object.hasOwn(COUPONS, data.coupon) ? data.coupon : null
    return { lines, coupon }
  } catch {
    return empty
  }
}

export function loadCart(): CartState {
  try {
    return parseCart(localStorage.getItem(STORAGE_KEY))
  } catch {
    return parseCart(null)
  }
}

export interface CartItem extends CartLine {
  product: Product
}

/** Los precios se calculan desde el catálogo, nunca desde lo guardado en el navegador. */
export function summarize({ lines, coupon }: CartState) {
  const items: CartItem[] = lines.flatMap((l) => {
    const product = findProduct(l.id)
    return product ? [{ ...l, product }] : []
  })
  const count = items.reduce((n, i) => n + i.qty, 0)
  const subtotal = items.reduce((n, i) => n + i.qty * i.product.price, 0)
  const discount = Math.round(subtotal * (coupon ? COUPONS[coupon] : 0))
  const shipping = subtotal === 0 || subtotal >= SHIPPING.freeFrom ? 0 : SHIPPING.cost
  return { items, count, subtotal, discount, shipping, total: subtotal - discount + shipping }
}

export type CartApi = ReturnType<typeof summarize> & {
  coupon: string | null
  dispatch: (action: CartAction) => void
}

export const CartContext = createContext<CartApi | null>(null)

export function useCart() {
  const cart = useContext(CartContext)
  if (!cart) throw new Error('useCart debe usarse dentro de <CartProvider>')
  return cart
}
