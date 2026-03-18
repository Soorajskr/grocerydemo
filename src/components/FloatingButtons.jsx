// ── FloatingButtons ──────────────────────────────────
import { useState, useEffect } from 'react'
import { useCart } from '../context/CartContext'
import './Floats.css'

export function FloatingButtons({ phone }) {
  const [showBtt, setShowBtt] = useState(false)
  const { totalItems, setCartOpen } = useCart()
  useEffect(() => {
    const fn = () => setShowBtt(window.scrollY > 400)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return (
    <>
      <div className="floats">
        <a className="fb-call" href={`tel:+91${phone}`}>📞 {phone.replace(/(\d{5})(\d{5})/, '$1 $2')}</a>
        <a className="fb-wa" href={`https://wa.me/91${phone}?text=Hi, I want to order groceries`} target="_blank" rel="noreferrer">💬 WhatsApp Order</a>
      </div>
      {totalItems > 0 && (
        <button className="cart-float" onClick={() => setCartOpen(true)}>
          🛒 <span className="cf-count">{totalItems}</span> View Cart — ₹{totalItems}+
        </button>
      )}
      {showBtt && <button className="btt" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>}
    </>
  )
}
export default FloatingButtons
