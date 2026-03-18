// ── Footer ───────────────────────────────────────────
import './Footer.css'
export function Footer({ settings }) {
  const PHONE = settings.phone || '9742481884'
  return (
    <footer>
      <div className="sw">
        <div className="foot-grid">
          <div>
            <div className="foot-brand"><div className="foot-logo">🛒</div><span>{settings.shopName || 'FreshMart Grocery'}</span></div>
            <p className="foot-desc">Fresh vegetables, fruits, and daily essentials delivered to your door. Order via WhatsApp — fast, easy, affordable.</p>
            <div className="foot-phones">
              <a href={`tel:+91${PHONE}`}>📞 {PHONE.replace(/(\d{5})(\d{5})/, '$1 $2')}</a>
              <a href={`https://wa.me/91${PHONE}?text=Hi, I want to order groceries`} target="_blank" rel="noreferrer">💬 WhatsApp Order</a>
            </div>
          </div>
          <div className="foot-col">
            <h4>Categories</h4>
            {['Vegetables','Fruits','Rice & Grains','Pulses','Dairy & Eggs'].map(c => <a key={c} href="#categories">{c}</a>)}
          </div>
          <div className="foot-col">
            <h4>Services</h4>
            {['Home Delivery','WhatsApp Order','Fresh Daily Stock','Bulk Orders','Free Delivery'].map(s => <a key={s} href="#">{s}</a>)}
          </div>
          <div className="foot-col">
            <h4>Contact</h4>
            <a href={`tel:+91${PHONE}`}>📞 {PHONE.replace(/(\d{5})(\d{5})/, '$1 $2')}</a>
            <a href={`https://wa.me/91${PHONE}`} target="_blank" rel="noreferrer">💬 WhatsApp</a>
            <a href="#">📍 Payyanur, Kannur</a>
            <a href="#">🕐 {settings.hours || '7AM–10PM Daily'}</a>
          </div>
        </div>
        <div className="foot-bottom">
          <p>© 2026 <strong>{settings.shopName || 'FreshMart Grocery'}</strong> · Payyanur, Kannur — 670307</p>
          <p className="foot-credit">Website by cheershop.in</p>
        </div>
      </div>
    </footer>
  )
}
export default Footer
