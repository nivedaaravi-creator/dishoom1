import React, { useState } from 'react';
import Stars from './Stars';

export default function ReviewModal({ order, onClose, onSubmit }) {
  const [rating, setRating] = useState(0);
  const [text, setText] = useState('');
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()} style={{ padding: '28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
          <span style={{ fontWeight: 700, fontSize: 16, letterSpacing: '0.04em' }}>WRITE A REVIEW</span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20 }}>×</button>
        </div>
        <p style={{ fontSize: 12, color: '#6B6B6A', marginBottom: 6 }}>Order {order.id} · {order.date}</p>
        <p style={{ fontSize: 13, marginBottom: 20, color: '#6B6B6A' }}>{order.items.join(', ')}</p>
        <div style={{ marginBottom: 8, fontSize: 12, letterSpacing: '0.08em', fontWeight: 700 }}>YOUR RATING</div>
        <Stars rating={rating} setRating={setRating} />
        <div style={{ marginTop: 20, marginBottom: 8, fontSize: 12, letterSpacing: '0.08em', fontWeight: 700 }}>YOUR EXPERIENCE</div>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={4} placeholder="Tell us about your experience..." />
        <button className="btn-terra" style={{ width: '100%', padding: '13px', marginTop: 16, fontSize: 13, letterSpacing: '0.06em' }}
          onClick={() => { if (rating > 0 && text.trim()) { onSubmit(order.id, rating, text); onClose(); } }}>
          SUBMIT REVIEW
        </button>
      </div>
    </div>
  );
}
