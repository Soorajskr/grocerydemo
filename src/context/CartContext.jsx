import { createContext, useContext, useState, useCallback } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]) // [{id, name, price, unit, image, qty}]
  const [cartOpen, setCartOpen] = useState(false)

  const addToCart = useCallback((product) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id)
      if (exists) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { ...product, qty: 1 }]
    })
  }, [])

  const removeFromCart = useCallback((id) => {
    setCart(prev => prev.filter(i => i.id !== id))
  }, [])

  const updateQty = useCallback((id, qty) => {
    if (qty <= 0) { removeFromCart(id); return }
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i))
  }, [removeFromCart])

  const clearCart = useCallback(() => setCart([]), [])

  const totalItems = cart.reduce((s, i) => s + i.qty, 0)
  const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0)

  // Build WhatsApp message from cart
  const buildWhatsAppMsg = useCallback((name, phone, address) => {
    const lines = cart.map(i => `• ${i.name} × ${i.qty} ${i.unit} = ₹${i.price * i.qty}`)
    const msg = [
      `🛒 *New Order — FreshMart Grocery*`,
      ``,
      `👤 Name: ${name}`,
      `📞 Phone: ${phone}`,
      `📍 Delivery Address: ${address}`,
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
    <CartContext.Provider value={{ cart, cartOpen, setCartOpen, addToCart, removeFromCart, updateQty, clearCart, totalItems, totalPrice, buildWhatsAppMsg }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
