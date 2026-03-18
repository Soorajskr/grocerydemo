import { useRef } from 'react'
import './Contact.css'

export default function Contact({ settings }) {
  const nameRef = useRef(); const phoneRef = useRef(); const msgRef = useRef()
  const PHONE = settings.phone || '9742481884'

  const send = () => {
    const n = nameRef.current?.value?.trim()
    const p = phoneRef.current?.value?.trim()
    const m = msgRef.current?.value?.trim()
    if (!n || !p) { alert('Please fill name and phone'); return }
    window.open(`https://wa.me/91${PHONE}?text=${encodeURIComponent(`Hello FreshMart Grocery,\nName: ${n}\nPhone: ${p}\n\n${m || 'I have an enquiry'}`)}`)
  }

  return (
    <section id="contact" className="sect-contact">
      <div className="sw">
        <div className="reveal"><div className="ey">Find Us</div><div className="sh">Visit or <span className="g">Order Online</span></div></div>
        <div className="contact-grid">
          <div className="reveal-l">
            {[
              { icon:'📍', label:'Address', val: settings.address || 'Main Road, Near Bus Stand, Payyanur, Kannur — 670307' },
              { icon:'📞', label:'Phone & WhatsApp', val: PHONE.replace(/(\d{5})(\d{5})/, '$1 $2'), href:`tel:+91${PHONE}` },
              { icon:'🕐', label:'Store Hours', val: settings.hours || '7AM – 10PM Daily' },
              { icon:'🚀', label:'Delivery', val:`Within ${settings.deliveryTime || '1–2 hours'} · Free above ₹${settings.freeDeliveryAbove || 300}` },
            ].map(i => (
              <div key={i.label} className="ci">
                <div className="ci-ic">{i.icon}</div>
                <div>
                  <div className="ci-l">{i.label}</div>
                  <div className="ci-v">{i.href ? <a href={i.href}>{i.val}</a> : i.val}</div>
                </div>
              </div>
            ))}
            <a className="btn-p" href={`https://wa.me/91${PHONE}?text=Hi, I want to order groceries`} target="_blank" rel="noreferrer" style={{ marginTop: 16, display: 'inline-flex' }}>
              🛒 Order on WhatsApp
            </a>
          </div>
          <div className="cform reveal">
            <div className="cf-title">Quick Enquiry</div>
            <div className="cf-sub">We'll respond within 15 minutes</div>
            <div className="fg"><label>Name</label><input ref={nameRef} type="text" placeholder="Your name" /></div>
            <div className="fg"><label>Phone</label><input ref={phoneRef} type="tel" placeholder={`97424 81884`} /></div>
            <div className="fg"><label>Message</label><textarea ref={msgRef} placeholder="Your query or order details..." /></div>
            <button className="btn-sub" onClick={send}>💬 Send via WhatsApp</button>
          </div>
        </div>
      </div>
    </section>
  )
}
