import React from 'react';
import { fINR } from '../utils/format';

export default function AccountPanel({ user, orders, onLogout, onClose, onReview }) {
  return (
    <div className="overlay-bg" style={{ justifyContent: 'flex-start' }}>
      <div className="account-panel" style={{
        width: 420,
        background: '#FDFBF7',
        borderRight: '2px solid #1C1E1D',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflowY: 'auto'
      }}>
        <div style={{
          padding: '18px 20px',
          borderBottom: '2px solid #1C1E1D',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span style={{ fontWeight: 700, fontSize: 16, letterSpacing: '0.06em' }}>MY ACCOUNT</span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20 }}>×</button>
        </div>
        <div style={{ padding: '24px', borderBottom: '1px solid #E8E6E0', display: 'flex', gap: 14, alignItems: 'center' }}>
          <div style={{
            width: 52,
            height: 52,
            borderRadius: '50%',
            background: '#DE5D35',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 20,
            fontWeight: 700,
            flexShrink: 0
          }}>
            {user.name[0].toUpperCase()}
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16 }}>{user.name}</div>
            <div style={{ fontSize: 12, color: '#6B6B6A', marginTop: 2 }}>{user.email}</div>
            {user.phone && <div style={{ fontSize: 12, color: '#6B6B6A' }}>{user.phone}</div>}
          </div>
        </div>
        <div style={{ padding: '20px', flex: 1 }}>
          <div style={{ fontSize: 11, letterSpacing: '0.12em', color: '#6B6B6A', fontWeight: 700, marginBottom: 14 }}>ORDER HISTORY</div>
          {orders.length === 0 ? (
            <div style={{ color: '#6B6B6A', fontSize: 13 }}>No orders yet.</div>
          ) : (
            orders.map((o) => (
              <div key={o.id} style={{ border: '1px solid #1C1E1D', padding: '16px', marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontWeight: 700, fontSize: 13 }}>{o.id}</span>
                  <span className={o.status === 'Delivered' ? 'order-delivered' : 'order-kitchen'}>{o.status}</span>
                </div>
                <div style={{ fontSize: 11, color: '#6B6B6A', marginBottom: 6 }}>{o.date}</div>
                <div style={{ fontSize: 12, marginBottom: 10, lineHeight: 1.5 }}>{o.items.join(' · ')}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 700, color: '#DE5D35', fontSize: 15 }}>{fINR(o.total)}</span>
                  {o.status === 'Delivered' && !o.reviewed && (
                    <button className="btn-outline" style={{ fontSize: 11, padding: '5px 12px' }} onClick={() => onReview(o)}>
                      Write Review
                    </button>
                  )}
                  {o.reviewed && <span style={{ fontSize: 11, color: '#2E6E1A', fontWeight: 600 }}>✓ Reviewed</span>}
                </div>
              </div>
            ))
          )}
        </div>
        <div style={{ padding: '18px 20px', borderTop: '1px solid #E8E6E0' }}>
          <button className="btn-outline" style={{ width: '100%', padding: '12px', letterSpacing: '0.06em' }} onClick={onLogout}>
            SIGN OUT
          </button>
        </div>
      </div>
      <div style={{ flex: 1 }} onClick={onClose} />
    </div>
  );
}
