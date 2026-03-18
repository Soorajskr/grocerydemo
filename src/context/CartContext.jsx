import { createContext, useContext, useState, useCallback } from 'react'

const CartContext = createContext(null)

// ── Weight options per unit type ──────────────────────────────
// cartKey = unique key per product + selectedQty combo
export const getWeightOptions = (unit) => {
  const u = unit?.toLowerCase()
  if (u === 'kg')     return ['½ kg','1 kg','1½ kg','2 kg','3 kg','5 kg']
  if (u === 'g')      return ['100 g','200 g','250 g','500 g','1 kg']
  if (u === 'litre')  return ['250 ml','500 ml','1 litre','2 litre','5 litre']
  if (u === '500ml')  return ['500 ml','1 litre','2 litre']
  if (u === 'dozen')  return ['½ dozen','1 dozen','2 dozen','3 dozen']
  if (u === 'piece' || u === 'pcs') return ['1 piece','2 pieces','3 pieces','4 pieces','5 pieces']
  if (u === 'bunch')  return ['1 bunch','2 bunches','3 bunches']
  if (u === 'pack')   return ['1 pack','2 packs','3 packs','5 packs']
  if (u === 'loaf')   return ['1 loaf','2 loaves']
  if (u === '100g')   return ['100 g','200 g','500 g','1 kg']
  if (u === '200g')   return ['200 g','400 g','500 g']
  if (u === '250g')   return ['250 g','500 g','1 kg']
  if (u === '500g')   return ['500 g','1 kg','2 kg']
  // default — count based
  return ['1','2','3','4','5','10']
}

// Get price multiplier from selected weight string
export const getPriceMultiplier = (selectedWeight, unit) => {
  const u = unit?.toLowerCase()
  const sw = selectedWeight?.toLowerCase() || ''
  // kg based
  if (u === 'kg') {
    if (sw.includes('½')) return 0.5
    const match = sw.match(/(\d+\.?\d*)/)
    return match ? parseFloat(match[1]) : 1
  }
  // gram based
  if (u === 'g' || u === '100g' || u === '200g' || u === '250g' || u === '500g') {
    if (sw.includes('kg')) { const m = sw.match(/(\d+\.?\d*)/); return m ? parseFloat(m[1]) * (u === 'kg' ? 1 : 1000 / parseFloat(u)) : 1 }
    const grams = sw.match(/(\d+\.?\d*)\s*g/); const base = parseFloat(u) || 100
    return grams ? parseFloat(grams[1]) / base : 1
  }
  // litre based
  if (u === 'litre' || u === '500ml') {
    if (sw.includes('litre')) { const m = sw.match(/(\d+\.?\d*)/); return m ? parseFloat(m[1]) : 1 }
    if (sw.includes('ml')) { const m = sw.match(/(\d+\.?\d*)/); const base = u === '500ml' ? 500 : 1000; return m ? parseFloat(m[1]) / base : 1 }
    return 1
  }
  // dozen
  if (u === 'dozen') {
    if (sw.includes('½')) return 0.5
    const m = sw.match(/(\d+\.?\d*)/); return m ? parseFloat(m[1]) : 1
  }
  // count / piece / pack / loaf / bunch
  const m = sw.match(/(\d+\.?\d*)/); return m ? parseFloat(m[1]) : 1
}

export function CartProvider({ children }) {
  // cart item: {id, name, price, unit, image, selectedQty, qty (number of times added), totalPrice}
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)

  // cartKey = product.id + '::' + selectedQty (allows same product in different quantities)
  const makeKey = (id, selectedQty) => `${id}::${selectedQty}`

  const addToCart = useCallback((product, selectedQty) => {
    const qty = selectedQty || getWeightOptions(product.unit)[1] || '1'
    const multiplier = getPriceMultiplier(qty, product.unit)
    const linePrice = Math.round(product.price * multiplier)
    const key = makeKey(product.id, qty)
    setCart(prev => {
      const exists = prev.find(i => i.cartKey === key)
      if (exists) {
        // increase count
        return prev.map(i => i.cartKey === key
          ? { ...i, count: i.count + 1, totalPrice: linePrice * (i.count + 1) }
          : i)
      }
      return [...prev, {
        ...product,
        cartKey: key,
        selectedQty: qty,
        multiplier,
        linePrice,
        count: 1,
        totalPrice: linePrice,
      }]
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

  const clearCart = useCallback(() => setCart([]), [])

  const totalItems = cart.reduce((s, i) => s + i.count, 0)
  const totalPrice = cart.reduce((s, i) => s + i.totalPrice, 0)

  const buildWhatsAppMsg = useCallback((name, phone, address) => {
    const lines = cart.map(i =>
      `• ${i.name} — ${i.selectedQty}${i.count > 1 ? ` × ${i.count}` : ''} = ₹${i.totalPrice}`
    )
    const msg = [
      `🛒 *New Order — FreshMart Grocery*`,
      ``,
      `👤 Name: ${name}`,
      `📞 Phone: ${phone}`,
      `📍 Address: ${address}`,
      ``,
      `*Order Items:*`,
      ...lines,
      ``,
      `💰 *Total: ₹${totalPrice}*`,
      ``,
      `Please confirm my order and delivery time. Thank you!`
    ].join('\n')
    return encodeURIComponent(msg)
  }, [cart, totalPrice])

  return (
    <CartContext.Provider value={{
      cart, cartOpen, setCartOpen,
      addToCart, removeFromCart, updateCount,
      clearCart, totalItems, totalPrice, buildWhatsAppMsg,
      getWeightOptions, getPriceMultiplier
    }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
