// ── Ticker ──────────────────────────────────────────
import './Ticker.css'
const items = ['Free Delivery above ₹300','Fresh Stock Daily','100% Fresh Guaranteed','Order via WhatsApp','Delivery in 1–2 Hours','Call 97424 81884','500+ Products Available','Vegetables · Fruits · Groceries']
export function Ticker() {
  const d = [...items,...items]
  return (
    <div className="ticker">
      <div className="ticker-label">🟢 FRESH</div>
      <div className="ticker-track">
        <div className="tw">{d.map((t,i)=><span className="ti" key={i}><strong>{t.split('·')[0].trim()}</strong>{t.includes('·') ? ' · ' + t.split('·').slice(1).join('·') : ''} <span className="td"/></span>)}</div>
      </div>
    </div>
  )
}
export default Ticker
