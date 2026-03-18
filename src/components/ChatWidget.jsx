import { useState } from 'react'
import './ChatWidget.css'

export default function ChatWidget({ phone }) {
  const [open, setOpen] = useState(false)
  const opts = [
    { icon:'🛒', label:'Place an Order', msg:'Hi, I want to order groceries' },
    { icon:'🥬', label:'Check Fresh Stock', msg:'Hi, what vegetables are fresh today?' },
    { icon:'🚀', label:'Delivery Enquiry', msg:'Hi, what is the delivery time and charges?' },
    { icon:'💰', label:'Price Enquiry', msg:'Hi, I want to know today\'s prices' },
  ]
  return (
    <div className="chat-wrap">
      {open && (
        <div className="chat-box">
          <div className="cb-head">
            <div className="cb-av">🛒</div>
            <div>
              <div className="cb-name">FreshMart Grocery</div>
              <div className="cb-st"><div className="cb-dot"/>Fresh stock today!</div>
            </div>
          </div>
          <div className="cb-body">
            <div className="cb-msg">👋 Hello! Fresh vegetables and fruits are in stock. How can we help you today?</div>
            <div className="cb-opts">
              {opts.map(o => (
                <a key={o.label} className="cb-opt" href={`https://wa.me/91${phone}?text=${encodeURIComponent(o.msg)}`} target="_blank" rel="noreferrer">
                  {o.icon} {o.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
      <button className="chat-btn" onClick={() => setOpen(!open)}>
        {open ? '✕' : '💬'}
      </button>
    </div>
  )
}
