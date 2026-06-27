import React, { useState } from 'react';
import { fINR } from '../utils/format';

export default function AdminPortal({ special, setSpecial, orders, revenue, onClose }) {
  const [n, setN] = useState(special.name);
  const [p, setP] = useState(special.price);
  const [d, setD] = useState(special.desc);
  const active = orders.filter((o) => o.status === 'In the Kitchen').length;

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()} style={{ padding: '28px', maxWidth: 560 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
          <div>
            <div style={{ fontSize: 9, letterSpacing: '0.18em', color: '#6B6B6A', marginBottom: 4 }}>SYSTEM ACCESS //</div>
            <div style={{ fontWeight: 700, fontSize: 18, letterSpacing: '0.04em' }}>ADMIN PORTAL</div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20 }}>×</button>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 12,
          margin: '20px 0',
          borderTop: '1px solid #1C1E1D',
          paddingTop: 20
        }}>
          <div style={{ background: '#1C1E1D', color: '#FDFBF7', padding: '22px', textAlign: 'center' }}>
            <div style={{ fontSize: 9, letterSpacing: '0.14em', opacity: 0.55, marginBottom: 8 }}>TOTAL REVENUE</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: '#DE5D35' }}>{fINR(revenue)}</div>
          </div>
          <div style={{ background: '#1C1E1D', color: '#FDFBF7', padding: '22px', textAlign: 'center' }}>
            <div style={{ fontSize: 9, letterSpacing: '0.14em', opacity: 0.55, marginBottom: 8 }}>ACTIVE DELIVERIES</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: '#C9A84C' }}>{active}</div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #D5D2CC', paddingTop: 20 }}>
          <div style={{ fontSize: 11, letterSpacing: '0.1em', fontWeight: 700, marginBottom: 16 }}>TODAY'S SPECIAL CUSTOMISER</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <label style={{ fontSize: 11, letterSpacing: '0.06em', color: '#6B6B6A', display: 'block', marginBottom: 5 }}>DISH NAME</label>
              <input value={n} onChange={(e) => setN(e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: 11, letterSpacing: '0.06em', color: '#6B6B6A', display: 'block', marginBottom: 5 }}>PRICE (₹)</label>
              <input type="number" value={p} onChange={(e) => setP(e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: 11, letterSpacing: '0.06em', color: '#6B6B6A', display: 'block', marginBottom: 5 }}>DESCRIPTION</label>
              <textarea value={d} onChange={(e) => setD(e.target.value)} rows={3} />
            </div>
            <button
              className="btn-terra"
              style={{ padding: '13px', fontSize: 13, letterSpacing: '0.06em' }}
              onClick={() => {
                setSpecial({ name: n, price: parseInt(p) || special.price, desc: d });
                onClose();
              }}
            >
              APPLY TO LIVE SITE →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
