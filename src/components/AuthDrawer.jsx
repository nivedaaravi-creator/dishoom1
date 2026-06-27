import React, { useState } from 'react';

export default function AuthDrawer({ onClose, onLogin }) {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  
  const submit = () => {
    if (!email) return;
    onLogin({ name: name || email.split('@')[0], email, phone });
    onClose();
  };

  return (
    <div className="overlay-bg" style={{ justifyContent: 'flex-end' }}>
      <div style={{ flex: 1 }} onClick={onClose} />
      <div className="side-drawer" style={{
        width: 390,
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
          <span style={{ fontWeight: 700, fontSize: 16, letterSpacing: '0.06em' }}>WELCOME</span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20 }}>×</button>
        </div>
        <div style={{ padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid #1C1E1D', marginBottom: 6 }}>
            {['login', 'signup'].map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                style={{
                  flex: 1,
                  padding: '10px',
                  border: 'none',
                  background: 'none',
                  fontFamily: 'Georgia, serif',
                  fontSize: 12,
                  cursor: 'pointer',
                  letterSpacing: '0.06em',
                  borderBottom: mode === m ? '2px solid #DE5D35' : '2px solid transparent',
                  color: mode === m ? '#DE5D35' : '#6B6B6A',
                  fontWeight: mode === m ? 700 : 400,
                  transition: 'all 0.15s'
                }}
              >
                {m === 'login' ? 'SIGN IN' : 'REGISTER'}
              </button>
            ))}
          </div>
          {mode === 'signup' && (
            <input
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          )}
          <input
            placeholder="Email address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {mode === 'signup' && (
            <input
              placeholder="Phone Number"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          )}
          <input placeholder="Password" type="password" />
          <button
            className="btn-terra"
            style={{ padding: '13px', fontSize: 13, letterSpacing: '0.06em', marginTop: 6 }}
            onClick={submit}
          >
            {mode === 'login' ? 'SIGN IN →' : 'CREATE ACCOUNT →'}
          </button>
          <p style={{ fontSize: 11, color: '#6B6B6A', textAlign: 'center', lineHeight: 1.6 }}>
            By continuing you agree to our Terms & Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
}
