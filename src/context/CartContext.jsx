import { createContext, useContext, useState, useCallback } from 'react'

const CartContext = createContext(null)

export const getWeightOptions = (unit) => {
  const u = (unit || '').toLowerCase()
  if (u === 'kg')    return ['½ kg', '1 kg', '1½ kg', '2 kg', '3 kg', '5 kg']
  if (u === 'g')     return ['100 g', '200 g', '250 g', '500 g', '1 kg']
  if (u === 'litre') return ['250 ml', '500 ml', '1 litre', '2 litre', '5 litre']
  if (u === '500ml') return ['500 ml', '1 litre', '2 litre']
  if (u === 'dozen') return ['½ dozen', '1 dozen', '2 dozen', '3 dozen']
  if (u === 'piece' || u === 'pcs') return ['1', '2', '3', '4', '5']
  if (u === 'bunch') return ['1 bunch', '2 bunches', '3 bunches']
  if (u === 'pack')  return ['1 pack', '2 packs', '3 packs', '5 packs']
  if (u === 'loaf')  return ['1 loaf', '2 loaves']
  if (u === '100g')  return ['100 g', '200 g', '500 g', '1 kg']
  if (u === '200g')  return ['200 g', '400 g', '500 g']
  if (u === '250g')  return ['250 g', '500 g', '1 kg']
  if (u === '500g')  return ['500 g', '1 kg', '2 kg']
  return ['1', '2', '3', '4', '5', '10']
}

export const getPriceMultiplier = (selectedWeight, unit) => {
  const u  = (unit || '').toLowerCase()
  const sw = (selectedWeight || '').toLowerCase()
  if (u === 'kg') {
    if (sw.includes('½')) return 0.5
    const m = sw.match(/(\d+\.?\d*)/); return m ? parseFloat(m[1]) : 1
  }
  if (['g','100g','200g','250g','500g'].includes(u)) {
    if (sw.includes('kg')) return 1000 / (parseFloat(u) || 100)
    const m = sw.match(/(\d+\.?\d*)\s*g/); const base = parseFloat(u) || 100
    return m ? parseFloat(m[1]) / base : 1
  }
  if (u === 'litre' || u === '500ml') {
    if (sw.includes('litre')) { const m = sw.match(/(\d+\.?\d*)/); return m ? parseFloat(m[1]) : 1 }
    if (sw.includes('ml'))    { const m = sw.match(/(\d+\.?\d*)/); return m ? parseFloat(m[1]) / (u === '500ml' ? 500 : 1000) : 1 }
    return 1
  }
  if (u === 'dozen') {
    if (sw.includes('½')) return 0.5
    const m = sw.match(/(\d+\.?\d*)/); return m ? parseFloat(m[1]) : 1
  }
  const m = sw.match(/(\d+\.?\d*)/); return m ? parseFloat(m[1]) : 1
}

export function CartProvider({ children }) {
  const [cart, setCart]         = useState([])
  const [cartOpen, setCartOpen] = useState(false)

  const addToCart = useCallback((product, selectedQty) => {
    const qty       = selectedQty || getWeightOptions(product.unit)[1] || '1'
    const linePrice = Math.round(product.price * getPriceMultiplier(qty, product.unit))
    const cartKey   = `${product.id}::${qty}`
    setCart(prev => {
      const exists = prev.find(i => i.cartKey === cartKey)
      if (exists) {
        return prev.map(i => i.cartKey === cartKey
          ? { ...i, count: i.count + 1, totalPrice: i.linePrice * (i.count + 1) }
          : i)
      }
      return [...prev, { ...product, cartKey, selectedQty: qty, linePrice, count: 1, totalPrice: linePrice }]
    })
  }, [])

  const removeFromCart = useCallback((cartKey) => {
    setCart(prev => prev.filter(i => i.cartKey !== cartKey))
  }, [])

  const updateCount = useCallback((cartKey, count) => {
    if (count <= 0) { removeFromCart(cartKey); return }
    setCart(prev => prev.map(i => i.cartKey === cartKey
      ? { ...i, count, totalPrice: i.linePrice * count }
      : i))
  }, [removeFromCart])

  const updateQty = updateCount
  const clearCart = useCallback(() => setCart([]), [])

  const totalItems = cart.reduce((s, i) => s + i.count, 0)
  const totalPrice = cart.reduce((s, i) => s + i.totalPrice, 0)

  const buildWhatsAppMsg = useCallback((name, phone, address) => {
    const lines = cart.map(i =>
      `• ${i.name} — ${i.selectedQty}${i.count > 1 ? ` × ${i.count}` : ''} = ₹${i.totalPrice}`
    )
    return encodeURIComponent([
      `🛒 *New Order — FreshMart Grocery*`, ``,
      `👤 Name: ${name}`, `📞 Phone: ${phone}`, `📍 Address: ${address}`, ``,
      `*Order Items:*`, ...lines, ``,
      `💰 *Total: ₹${totalPrice}*`, ``,
      `Please confirm my order and delivery time. Thank you!`
    ].join('\n'))
  }, [cart, totalPrice])

  return (
    <CartContext.Provider value={{
      cart, cartOpen, setCartOpen,
      addToCart, removeFromCart,
      updateCount, updateQty,
      clearCart, totalItems, totalPrice,
      buildWhatsAppMsg
    }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
