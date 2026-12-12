// Cambia aquí los datos reales de la tienda.
export const STORE = {
  name: 'TOBAR',
  // Número de WhatsApp con código de país, solo dígitos (ej. Colombia: 57XXXXXXXXXX).
  whatsapp: '573234731567',
  email: 'santiagotobarbeltran@gmail.com',
  instagram: 'https://www.instagram.com/santiago_stb/',
}

export const SHIPPING = { freeFrom: 300_000, cost: 15_000 }

export const MAX_QTY = 10

export const COUPONS: Record<string, number> = { TOBAR10: 0.1 }

const money = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
})
export const formatPrice = (value: number) => money.format(value)

export const whatsappUrl = (message: string) =>
  `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(message)}`
