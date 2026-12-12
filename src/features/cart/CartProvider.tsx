import { useEffect, useMemo, useReducer, type ReactNode } from 'react'
import { CartContext, STORAGE_KEY, cartReducer, loadCart, parseCart, summarize } from './cart'

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, loadCart)

  useEffect(() => {
    try {
      const next = JSON.stringify(state)
      if (localStorage.getItem(STORAGE_KEY) !== next) localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Sin almacenamiento disponible el carrito sigue funcionando en memoria.
    }
  }, [state])

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) dispatch({ type: 'replace', state: parseCart(e.newValue) })
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const value = useMemo(
    () => ({ ...summarize(state), coupon: state.coupon, dispatch }),
    [state],
  )

  return <CartContext value={value}>{children}</CartContext>
}
