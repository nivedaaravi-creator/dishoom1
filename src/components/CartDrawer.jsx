import React from 'react';
import { fINR, fINRs } from '../utils/format';

export default function CartDrawer({ cart, onClose, onRemove, onQty, onOrder, loggedIn }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  return (
    <div className="overlay-bg" style={{ justifyContent: 'flex-end' }}>
      <div style={{ flex: 1 }} onClick={onClose} />
      <div className="side-drawer" style={{
        width: 380,
        background: '#FDFBF7',
        borderLeft: '2px solid #1C1E1D',
        display: 'flex',
        flexDirection: 'column',
        height: '100%'
      }}>
        <div style={{
          padding: '18px 20px',
          borderBottom: '2px solid #1C1E1D',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span style={{ fontWeight: 700, fontSize: 16, letterSpacing: '0.06em' }}>YOUR ORDER</span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20, lineHeight: 1 }}>×</button>
        </div>
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {cart.length === 0 ? (
            <div style={{ padding: 40, textAlign: 'center', color: '#6B6B6A', fontSize: 14 }}>Your cart is empty</div>
          ) : (
            cart.map((ci) => (
              <div key={ci.id} style={{ padding: '14px 18px', borderBottom: '1px solid #E8E6E0', display: 'flex', gap: 10, alignItems: 'center' }}>
                <span style={{ fontSize: 26 }}>{ci.emoji}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{ci.name}</div>
                  <div style={{ fontSize: 12, color: '#DE5D35', marginTop: 2 }}>{fINRs(ci.price)} each</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <button onClick={() => onQty(ci.id, -1)} style={{ width: 26, height: 26, border: '1px solid #1C1E1D', background: '#FDFBF7', cursor: 'pointer', fontSize: 15 }}>−</button>
                  <span style={{ fontSize: 14, fontWeight: 700, minWidth: 18, textAlign: 'center' }}>{ci.qty}</span>
                  <button onClick={() => onQty(ci.id, 1)} style={{ width: 26, height: 26, border: '1px solid #1C1E1D', background: '#FDFBF7', cursor: 'pointer', fontSize: 15 }}>+</button>
                </div>
                <button onClick={() => onRemove(ci.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#999', fontSize: 16 }}>🗑</button>
              </div>
            ))
          )}
        </div>
        {cart.length > 0 && (
          <div style={{ padding: '18px 20px', borderTop: '2px solid #1C1E1D' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
              <span style={{ fontWeight: 600, fontSize: 15 }}>Total</span>
              <span style={{ fontWeight: 700, fontSize: 19, color: '#DE5D35' }}>{fINR(total)}</span>
            </div>
            <button className="btn-terra" style={{ width: '100%', padding: '14px', fontSize: 13, letterSpacing: '0.06em' }}
              onClick={() => { if (!loggedIn) { alert('Please sign in to place an order.'); return; } onOrder(total); }}>
              {loggedIn ? 'PLACE ORDER →' : 'SIGN IN TO ORDER'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
