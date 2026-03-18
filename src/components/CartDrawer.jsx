import { useRef, useState } from 'react'
import { useCart } from '../context/CartContext'
import './CartDrawer.css'

export default function CartDrawer({ settings }) {
  const { cart, cartOpen, setCartOpen, updateCount, removeFromCart, clearCart, totalItems, totalPrice, buildWhatsAppMsg } = useCart()
  const [step, setStep] = useState('cart') // 'cart' | 'checkout'
  const nameRef = useRef(); const phoneRef = useRef(); const addrRef = useRef()
  const PHONE = settings.phone || '9742481884'
  const freeAbove = settings.freeDeliveryAbove || 300

  const placeOrder = () => {
    const name = nameRef.current?.value?.trim()
    const phone = phoneRef.current?.value?.trim()
    const addr = addrRef.current?.value?.trim()
    if (!name || !phone || !addr) { alert('Please fill all fields'); return }
    const msg = buildWhatsAppMsg(name, phone, addr)
    window.open(`https://wa.me/91${PHONE}?text=${msg}`)
    clearCart(); setCartOpen(false); setStep('cart')
  }

  if (!cartOpen) return null

  return (
    <div className="cart-overlay" onClick={e => { if (e.target.classList.contains('cart-overlay')) { setCartOpen(false); setStep('cart') } }}>
      <div className="cart-drawer">
        {/* Header */}
        <div className="cd-head">
          <div>
            <div className="cd-title">
              {step === 'cart' ? `🛒 My Cart (${totalItems} items)` : '📋 Checkout Details'}
            </div>
            {step === 'cart' && cart.length > 0 && <div className="cd-sub">Review your items before ordering</div>}
          </div>
          <button className="cd-close" onClick={() => { setCartOpen(false); setStep('cart') }}>✕</button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <div className="ce-icon">🛒</div>
            <div className="ce-title">Your cart is empty</div>
            <div className="ce-sub">Add some fresh groceries!</div>
            <button className="btn-p" onClick={() => { setCartOpen(false); document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }) }}>
              🥬 Start Shopping
            </button>
          </div>
        ) : step === 'cart' ? (
          <>
            {/* Free delivery banner */}
            {totalPrice < freeAbove && (
              <div className="free-banner">
                🚀 Add ₹{freeAbove - totalPrice} more for <strong>FREE delivery!</strong>
                <div className="free-bar"><div className="free-fill" style={{ width: `${(totalPrice / freeAbove) * 100}%` }} /></div>
              </div>
            )}
            {totalPrice >= freeAbove && (
              <div className="free-banner free-ok">🎉 You get <strong>FREE delivery!</strong></div>
            )}

            {/* Items */}
            <div className="cart-items">
              {cart.map(item => (
                <div key={item.cartKey} className="ci-row">
                  <span className="ci-emoji">{item.image || '📦'}</span>
                  <div className="ci-info">
                    <div className="ci-name">{item.name}</div>
                    <div className="ci-qty-label">{item.selectedQty} · ₹{item.linePrice} each</div>
                  </div>
                  <div className="ci-qty">
                    <button className="qb sm" onClick={() => updateCount(item.cartKey, item.count - 1)}>−</button>
                    <span className="qn sm">{item.count}</span>
                    <button className="qb sm" onClick={() => updateCount(item.cartKey, item.count + 1)}>+</button>
                  </div>
                  <div className="ci-total">₹{item.totalPrice}</div>
                  <button className="ci-del" onClick={() => removeFromCart(item.cartKey)}>🗑️</button>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="cart-summary">
              <div className="cs-row"><span>Subtotal ({totalItems} items)</span><span>₹{totalPrice}</span></div>
              <div className="cs-row"><span>Delivery</span><span className={totalPrice >= freeAbove ? 'free-txt' : ''}>{totalPrice >= freeAbove ? 'FREE 🎉' : `₹30`}</span></div>
              <div className="cs-row total"><span>Total</span><span>₹{totalPrice >= freeAbove ? totalPrice : totalPrice + 30}</span></div>
            </div>

            <div className="cart-actions">
              <button className="btn-p full-btn" onClick={() => setStep('checkout')}>Proceed to Order →</button>
              <button className="clear-btn" onClick={clearCart}>Clear Cart</button>
            </div>
          </>
        ) : (
          <>
            {/* Checkout form */}
            <div className="checkout-form">
              <div className="order-summary">
                <div className="os-title">Order Summary</div>
                {cart.map(i => (
                  <div key={i.id} className="os-item">
                    <span>{i.image} {i.name} × {i.qty}</span>
                    <span>₹{i.price * i.qty}</span>
                  </div>
                ))}
                <div className="os-total">
                  <span>Total</span>
                  <span>₹{totalPrice >= freeAbove ? totalPrice : totalPrice + 30}</span>
                </div>
              </div>

              <div className="fg"><label>Your Name *</label><input ref={nameRef} type="text" placeholder="Full name" /></div>
              <div className="fg"><label>Phone Number *</label><input ref={phoneRef} type="tel" placeholder="97424 81884" /></div>
              <div className="fg"><label>Delivery Address *</label><textarea ref={addrRef} placeholder="House no, Street, Area, Landmark..." style={{height:80}} /></div>

              <div className="wa-note">
                📱 Your order will be sent to our WhatsApp (<strong>{PHONE.replace(/(\d{5})(\d{5})/, '$1 $2')}</strong>). We'll confirm and deliver within {settings.deliveryTime || '1–2 hours'}.
              </div>

              <button className="wa-order-btn" onClick={placeOrder}>
                <span>💬</span>
                <div>
                  <div className="wob-main">Send Order via WhatsApp</div>
                  <div className="wob-sub">Tap to open WhatsApp with your order</div>
                </div>
              </button>

              <button className="back-btn" onClick={() => setStep('cart')}>← Back to Cart</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
