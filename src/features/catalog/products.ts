export const CATEGORIES = ['Calzado', 'Hombre', 'Mujer', 'Accesorios'] as const
export type Category = (typeof CATEGORIES)[number]

export interface Product {
  id: string
  name: string
  category: Category
  price: number
  oldPrice?: number
  badge?: 'Nuevo' | 'Oferta' | 'Top ventas'
  sizes: string[]
  description: string
  image: string
}

const SHOE = ['37', '38', '39', '40', '41', '42', '43']
const WEAR = ['S', 'M', 'L', 'XL']
const ONE = ['Única']

const product = (id: string, data: Omit<Product, 'id' | 'image'>): Product => ({
  id,
  image: `/img/${id}.jpg`,
  ...data,
})

export const PRODUCTS: Product[] = [
  product('volt-runner', { name: 'Volt Runner Pro', category: 'Calzado', price: 459_900, badge: 'Nuevo', sizes: SHOE, description: 'Zapatilla ultraligera con espuma reactiva y malla transpirable para tus entrenamientos más rápidos.' }),
  product('crimson-flyer', { name: 'Crimson Flyer', category: 'Calzado', price: 389_900, oldPrice: 489_900, badge: 'Oferta', sizes: SHOE, description: 'Tejido elástico que abraza el pie y suela flexible para correr con naturalidad.' }),
  product('tee-core', { name: 'Camiseta Core Dry', category: 'Hombre', price: 69_900, sizes: WEAR, description: 'Camiseta de secado rápido, suave y ligera. El básico de todos los días.' }),
  product('set-sunset', { name: 'Conjunto Sunset', category: 'Mujer', price: 229_900, badge: 'Nuevo', sizes: WEAR, description: 'Buzo corto y jogger a juego, cómodo antes y después de entrenar.' }),
  product('hoodie-move', { name: 'Hoodie Move', category: 'Hombre', price: 169_900, badge: 'Top ventas', sizes: WEAR, description: 'Sudadera con capucha de algodón perchado para calentar sin perder movilidad.' }),
  product('shadow-trainer', { name: 'Shadow Trainer', category: 'Calzado', price: 419_900, sizes: SHOE, description: 'Estabilidad y amortiguación para gimnasio, circuitos y entrenamiento cruzado.' }),
  product('jogger-flex', { name: 'Jogger Flex', category: 'Mujer', price: 119_900, oldPrice: 159_900, badge: 'Oferta', sizes: WEAR, description: 'Pretina elástica, bolsillos laterales y tela que se mueve contigo.' }),
  product('court-classic', { name: 'Court Classic', category: 'Calzado', price: 279_900, sizes: SHOE, description: 'Diseño limpio de cancha en cuero perforado. Combina con todo.' }),
  product('buzo-cloud', { name: 'Buzo Cloud', category: 'Mujer', price: 139_900, sizes: WEAR, description: 'Buzo cuello redondo de tacto suave y corte relajado.' }),
  product('retro-air', { name: 'Retro Air Coral', category: 'Calzado', price: 359_900, sizes: SHOE, description: 'Estilo retro con cámara de aire para amortiguar cada pisada.' }),
  product('reloj-pulse', { name: 'Reloj Pulse Fit', category: 'Accesorios', price: 329_900, badge: 'Top ventas', sizes: ONE, description: 'Registra pasos, ritmo cardíaco y sueño con batería para toda la semana.' }),
  product('morral-urban', { name: 'Morral Urban 22L', category: 'Accesorios', price: 149_900, sizes: ONE, description: 'Compartimento para portátil y bolsillo separado para ropa de entreno.' }),
  product('botella-hydro', { name: 'Botella Hydro 750', category: 'Accesorios', price: 59_900, sizes: ONE, description: 'Acero inoxidable de doble pared: frío por 24 horas.' }),
  product('balon-pro', { name: 'Balón Match Pro', category: 'Accesorios', price: 129_900, sizes: ['4', '5'], description: 'Balón de fútbol cosido con gran control y durabilidad.' }),
  product('kit-fuerza', { name: 'Kit Fuerza en Casa', category: 'Accesorios', price: 189_900, oldPrice: 239_900, badge: 'Oferta', sizes: ONE, description: 'Par de mancuernas y banda de resistencia con agarres.' }),
]

export const findProduct = (id: string) => PRODUCTS.find((p) => p.id === id)
