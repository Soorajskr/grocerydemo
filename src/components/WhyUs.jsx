import './WhyUs.css'
const reasons = [
  { icon:'🌱', title:'100% Fresh Daily', desc:'Stock arrives fresh every morning. No stale vegetables, no old produce — ever.' },
  { icon:'🚀', title:'1–2 Hour Delivery', desc:'Order before 8PM and get your groceries at home within 1–2 hours anywhere in Payyanur.' },
  { icon:'💰', title:'Lowest Prices', desc:'We match or beat any local market price. Compare and see the difference.' },
  { icon:'📱', title:'Easy WhatsApp Order', desc:'Select items on our site, tap Order — your full list goes directly to our WhatsApp.' },
  { icon:'🆓', title:'Free Delivery', desc:'Completely free delivery on orders above ₹300. No hidden charges ever.' },
  { icon:'⭐', title:'Trusted Since 2005', desc:'Serving Payyanur families for 20 years. 1000+ happy regular customers.' },
]
export default function WhyUs() {
  return (
    <section className="sect-why">
      <div className="sw">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 52 }}>
          <div className="ey" style={{ justifyContent: 'center' }}>Why Choose Us</div>
          <div className="sh" style={{ textAlign: 'center' }}>Payyanur's Most <span className="o">Trusted</span> Grocery</div>
        </div>
        <div className="why-grid">
          {reasons.map((r, i) => (
            <div key={r.title} className={`wc reveal d${(i % 3) + 1}`}>
              <div className="wc-icon">{r.icon}</div>
              <div className="wc-title">{r.title}</div>
              <div className="wc-desc">{r.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
