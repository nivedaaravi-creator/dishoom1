import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { apiSendOtp, apiVerifyOtp } from '../../utils/api';

// ─── Google Icon ──────────────────────────────────────────────────────────────
const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 48 48">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
  </svg>
);

// ─── Shared styles ────────────────────────────────────────────────────────────
const inputClass = 'w-full bg-slate-100 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#D4AF37] text-slate-800 tracking-wide transition-colors';
const inputDarkClass = 'w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#D4AF37] text-slate-100 tracking-wide transition-colors';
const labelClass = 'block text-[9px] uppercase tracking-widest text-slate-500 font-extrabold mb-1';
const labelDarkClass = 'block text-[9px] uppercase tracking-widest text-slate-400 font-bold mb-1';

// ─── Password strength ────────────────────────────────────────────────────────
const getPasswordStrength = (pw) => {
  if (!pw) return { score: 0, label: '', color: '', checks: [] };
  const checks = [
    { label: '8+ characters',     pass: pw.length >= 8 },
    { label: 'Uppercase (A-Z)',    pass: /[A-Z]/.test(pw) },
    { label: 'Lowercase (a-z)',    pass: /[a-z]/.test(pw) },
    { label: 'Number (0-9)',       pass: /[0-9]/.test(pw) },
    { label: 'Special (!@#$%^&*)', pass: /[^A-Za-z0-9]/.test(pw) },
  ];
  const score = checks.filter(c => c.pass).length;
  const levels = [
    { label: '', color: 'bg-slate-200' },
    { label: 'Very Weak',  color: 'bg-red-500' },
    { label: 'Weak',       color: 'bg-orange-500' },
    { label: 'Fair',       color: 'bg-yellow-500' },
    { label: 'Strong',     color: 'bg-blue-500' },
    { label: 'Very Strong',color: 'bg-green-500' },
  ];
  return { score, ...levels[score], checks };
};

function PasswordStrengthMeter({ password }) {
  const { score, label, color, checks } = useMemo(() => getPasswordStrength(password), [password]);
  if (!password) return null;
  return (
    <div className="mt-2 space-y-2">
      <div className="flex gap-1">
        {[1,2,3,4,5].map(i => (
          <div key={i} className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${i <= score ? color : 'bg-slate-200'}`} />
        ))}
      </div>
      {label && (
        <p className={`text-[9px] font-bold uppercase tracking-widest ${score<=1?'text-red-500':score===2?'text-orange-500':score===3?'text-yellow-600':score===4?'text-blue-500':'text-green-600'}`}>{label}</p>
      )}
      <div className="grid grid-cols-2 gap-x-2 gap-y-0.5">
        {checks.map((c,i) => (
          <div key={i} className="flex items-center gap-1">
            <span className={`text-[10px] ${c.pass?'text-green-500':'text-slate-400'}`}>{c.pass?'✓':'○'}</span>
            <span className={`text-[9px] ${c.pass?'text-green-600 font-medium':'text-slate-400'}`}>{c.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── OTP Input (6 boxes) ─────────────────────────────────────────────────────
function OtpInput({ value, onChange }) {
  const inputs = useRef([]);
  const digits = value.split('').concat(Array(6).fill('')).slice(0,6);

  const handleChange = (i, e) => {
    const v = e.target.value.replace(/\D/g, '').slice(-1);
    const next = [...digits];
    next[i] = v;
    onChange(next.join(''));
    if (v && i < 5) inputs.current[i+1]?.focus();
  };
  const handleKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) {
      inputs.current[i-1]?.focus();
    }
  };
  const handlePaste = (e) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g,'').slice(0,6);
    if (pasted) { onChange(pasted.padEnd(6,'').slice(0,6)); inputs.current[Math.min(pasted.length,5)]?.focus(); }
    e.preventDefault();
  };

  return (
    <div className="flex gap-2 justify-center my-4" onPaste={handlePaste}>
      {digits.map((d, i) => (
        <input
          key={i}
          ref={el => inputs.current[i] = el}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={d}
          onChange={e => handleChange(i, e)}
          onKeyDown={e => handleKeyDown(i, e)}
          className={`w-11 h-12 text-center text-lg font-bold rounded-xl border-2 bg-slate-100 text-slate-900 outline-none transition-all duration-200 ${d ? 'border-[#D4AF37] bg-amber-50' : 'border-slate-200 focus:border-[#D4AF37]'}`}
        />
      ))}
    </div>
  );
}

// ─── Countdown Timer ──────────────────────────────────────────────────────────
function Countdown({ seconds, onExpire }) {
  const [left, setLeft] = useState(seconds);
  useEffect(() => {
    setLeft(seconds);
    const t = setInterval(() => setLeft(s => { if (s<=1){clearInterval(t);onExpire();return 0;} return s-1; }), 1000);
    return () => clearInterval(t);
  }, [seconds]);
  const m = String(Math.floor(left/60)).padStart(2,'0');
  const s = String(left%60).padStart(2,'0');
  return <span className={`font-mono font-bold ${left<=60?'text-red-500':'text-[#D4AF37]'}`}>{m}:{s}</span>;
}

// ─── Shared sub-components ────────────────────────────────────────────────────
const GoogleButton = () => (
  <button type="button" onClick={() => { window.location.href='http://localhost:4000/api/auth/google'; }}
    className="w-full flex items-center justify-center gap-3 border border-slate-200 bg-white text-slate-700 rounded-xl py-3 text-xs font-bold uppercase tracking-widest hover:bg-slate-50 shadow-sm hover:shadow-md transition-all duration-200 hover:scale-[1.01]">
    <GoogleIcon /> Continue with Google
  </button>
);
const Divider = () => (
  <div className="flex items-center gap-3 my-2">
    <div className="flex-1 h-px bg-slate-200" />
    <span className="text-[9px] uppercase tracking-widest font-bold text-slate-400">or</span>
    <div className="flex-1 h-px bg-slate-200" />
  </div>
);
const ErrorMsg = ({ msg }) => msg ? (
  <div className="bg-red-50 border border-red-200 text-red-600 text-[10px] rounded-xl px-3 py-2.5 font-medium leading-relaxed">⚠ {msg}</div>
) : null;
const SuccessMsg = ({ msg }) => msg ? (
  <div className="bg-green-50 border border-green-200 text-green-700 text-[10px] rounded-xl px-3 py-2.5 font-medium leading-relaxed">✓ {msg}</div>
) : null;

function EyeIcon({ show }) {
  return show ? (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/>
    </svg>
  ) : (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
    </svg>
  );
}
function PasswordInput({ value, onChange, placeholder, className, id }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input id={id} type={show?'text':'password'} value={value} onChange={onChange} placeholder={placeholder} className={`${className} pr-10`} required />
      <button type="button" onClick={()=>setShow(s=>!s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors" tabIndex={-1}>
        <EyeIcon show={show}/>
      </button>
    </div>
  );
}

// ─── BRAND HEADER ─────────────────────────────────────────────────────────────
const BrandHeader = ({ sub = 'BOMBAY CAFE & COOKERY' }) => (
  <>
    <div className="inline-block bg-slate-900 rounded-xl px-8 py-2.5 text-white font-serif font-extrabold uppercase tracking-widest text-xs mb-2 shadow">DISHOOM</div>
    <p className="text-[10px] text-[#D4AF37] uppercase tracking-[0.25em] font-extrabold mb-4">{sub}</p>
  </>
);

// ─── MAIN MODAL ───────────────────────────────────────────────────────────────
export default function AuthModal() {
  const { authModalOpen, setAuthModalOpen, authView, setAuthView, handleLogin, handleSignup, handleAdminLogin } = useApp();

  // Login
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass,  setLoginPass]  = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  // Signup — step 1: form fields
  const [signupName,    setSignupName]    = useState('');
  const [signupEmail,   setSignupEmail]   = useState('');
  const [signupPhone,   setSignupPhone]   = useState('');
  const [signupAddress, setSignupAddress] = useState('');
  const [signupPass,    setSignupPass]    = useState('');
  const [signupConfirm, setSignupConfirm] = useState('');
  const [signupError,   setSignupError]   = useState('');
  const [signupLoading, setSignupLoading] = useState(false);

  // Signup — step 2: OTP
  const [signupStep, setSignupStep] = useState('form'); // 'form' | 'otp'
  const [otpValue,   setOtpValue]   = useState('');
  const [otpError,   setOtpError]   = useState('');
  const [otpSuccess, setOtpSuccess] = useState('');
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpExpired, setOtpExpired] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(false);

  // Admin
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPass,  setAdminPass]  = useState('');

  const { score: pwScore } = useMemo(() => getPasswordStrength(signupPass), [signupPass]);
  const confirmMatch    = signupConfirm && signupConfirm === signupPass;
  const confirmMismatch = signupConfirm && signupConfirm !== signupPass;

  if (!authModalOpen) return null;

  const close = () => {
    setAuthModalOpen(false);
    setLoginError(''); setSignupError('');
    setSignupStep('form'); setOtpValue(''); setOtpError(''); setOtpSuccess('');
  };

  // ── LOGIN
  const onLogin = async (e) => {
    e.preventDefault(); setLoginError(''); setLoginLoading(true);
    try { await handleLogin(loginEmail, loginPass); setLoginEmail(''); setLoginPass(''); }
    catch (err) { setLoginError(err.message || 'Login failed.'); }
    finally { setLoginLoading(false); }
  };

  // ── STEP 1 → Send OTP
  const onSendOtp = async (e) => {
    e.preventDefault(); setSignupError('');
    if (pwScore < 5) { setSignupError('Please complete all 5 password requirements.'); return; }
    if (!confirmMatch) { setSignupError('Passwords do not match.'); return; }
    setSignupLoading(true);
    try {
      await apiSendOtp({ email: signupEmail, name: signupName });
      setSignupStep('otp');
      setOtpExpired(false);
      setOtpValue('');
      setOtpError('');
      setOtpSuccess('');
    } catch (err) { setSignupError(err.message || 'Failed to send OTP.'); }
    finally { setSignupLoading(false); }
  };

  // ── STEP 2 → Verify OTP & Create Account
  const onVerifyOtp = async () => {
    if (otpValue.length < 6) { setOtpError('Please enter the full 6-digit OTP.'); return; }
    setOtpError(''); setOtpLoading(true);
    try {
      await apiVerifyOtp({ email: signupEmail, otp: otpValue });
      setOtpSuccess('Email verified! Creating your account…');
      // Now create the account
      await handleSignup({ name: signupName, email: signupEmail, password: signupPass, confirmPassword: signupConfirm, phone: signupPhone, address: signupAddress });
    } catch (err) { setOtpError(err.message || 'Verification failed.'); setOtpSuccess(''); }
    finally { setOtpLoading(false); }
  };

  // ── Resend OTP
  const onResendOtp = async () => {
    setOtpError(''); setOtpSuccess(''); setOtpValue(''); setResendCooldown(true);
    try {
      await apiSendOtp({ email: signupEmail, name: signupName });
      setOtpExpired(false);
      setOtpSuccess('New OTP sent to your email!');
    } catch (err) { setOtpError(err.message || 'Failed to resend OTP.'); }
    setTimeout(() => setResendCooldown(false), 30000);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-[100] flex items-center justify-center p-4">
      <div onClick={close} className="absolute inset-0" />

      {/* ══ LOGIN ══════════════════════════════════════════════════════════ */}
      {authView === 'login' && (
        <div className="relative bg-white border border-slate-200 rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center z-10 max-h-[90vh] overflow-y-auto">
          <button onClick={close} className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 text-xl">×</button>
          <BrandHeader />
          <GoogleButton /><Divider />
          <form onSubmit={onLogin} className="space-y-4 text-left">
            <ErrorMsg msg={loginError} />
            <div>
              <label className={labelClass}>EMAIL</label>
              <input type="email" required value={loginEmail} onChange={e=>{setLoginEmail(e.target.value);setLoginError('');}} placeholder="concierge@dishoom.com" className={inputClass}/>
            </div>
            <div>
              <label className={labelClass}>PASSWORD</label>
              <PasswordInput id="login-pw" value={loginPass} onChange={e=>{setLoginPass(e.target.value);setLoginError('');}} placeholder="••••••••" className={inputClass}/>
            </div>
            <button type="submit" disabled={loginLoading} className="w-full bg-slate-900 text-white font-bold uppercase tracking-widest text-xs py-3.5 rounded-xl hover:bg-[#D4AF37] hover:text-slate-900 transition-all duration-300 shadow mt-1 disabled:opacity-60 disabled:cursor-not-allowed">
              {loginLoading ? 'SIGNING IN…' : 'SIGN IN →'}
            </button>
          </form>
          <div className="mt-5 text-[10px] uppercase tracking-widest text-slate-400">
            First time? <button onClick={()=>{setAuthView('signup');setLoginError('');}} className="text-[#D4AF37] font-bold hover:underline">CREATE ACCOUNT</button>
          </div>
        </div>
      )}

      {/* ══ SIGNUP — STEP 1: FORM ══════════════════════════════════════════ */}
      {authView === 'signup' && signupStep === 'form' && (
        <div className="relative bg-white border border-slate-200 rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center z-10 max-h-[90vh] overflow-y-auto">
          <button onClick={close} className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 text-xl">×</button>
          <BrandHeader sub="JOIN THE LOUNGE" />
          <GoogleButton /><Divider />

          <form onSubmit={onSendOtp} className="space-y-3.5 text-left">
            <ErrorMsg msg={signupError} />

            <div>
              <label className={labelClass}>FULL NAME</label>
              <input type="text" required value={signupName} onChange={e=>{setSignupName(e.target.value);setSignupError('');}} placeholder="Vikram Malhotra" className={inputClass}/>
            </div>
            <div>
              <label className={labelClass}>EMAIL</label>
              <input type="email" required value={signupEmail} onChange={e=>{setSignupEmail(e.target.value);setSignupError('');}} placeholder="vikram@lounge.com" className={inputClass}/>
            </div>
            <div>
              <label className={labelClass}>CONTACT NO. <span className="text-slate-400 normal-case tracking-normal font-normal">(optional)</span></label>
              <input type="tel" value={signupPhone} onChange={e=>setSignupPhone(e.target.value)} placeholder="+91 98765 43210" className={inputClass}/>
            </div>
            <div>
              <label className={labelClass}>ADDRESS <span className="text-slate-400 normal-case tracking-normal font-normal">(optional)</span></label>
              <input type="text" value={signupAddress} onChange={e=>setSignupAddress(e.target.value)} placeholder="7 Marine Drive, Bombay" className={inputClass}/>
            </div>
            <div>
              <label className={labelClass}>PASSWORD</label>
              <PasswordInput id="signup-pw" value={signupPass} onChange={e=>{setSignupPass(e.target.value);setSignupError('');}} placeholder="Min. 8 chars, mixed, number, symbol" className={inputClass}/>
              <PasswordStrengthMeter password={signupPass}/>
            </div>
            <div>
              <label className={labelClass}>CONFIRM PASSWORD</label>
              <PasswordInput id="signup-confirm" value={signupConfirm} onChange={e=>{setSignupConfirm(e.target.value);setSignupError('');}} placeholder="Re-enter password"
                className={`${inputClass} ${confirmMismatch?'border-red-400 focus:border-red-400':confirmMatch?'border-green-400 focus:border-green-400':''}`}/>
              {confirmMismatch && <p className="text-[9px] text-red-500 mt-1 font-medium">✗ Passwords do not match</p>}
              {confirmMatch    && <p className="text-[9px] text-green-600 mt-1 font-medium">✓ Passwords match</p>}
            </div>

            <button type="submit" disabled={signupLoading || pwScore < 5 || !confirmMatch}
              className="w-full bg-slate-900 text-white font-bold uppercase tracking-widest text-xs py-3.5 rounded-xl hover:bg-[#D4AF37] hover:text-slate-900 transition-all duration-300 shadow mt-1 disabled:opacity-40 disabled:cursor-not-allowed">
              {signupLoading ? 'SENDING OTP…' : '✉ SEND VERIFICATION OTP →'}
            </button>
            {(pwScore < 5 || !signupConfirm) && (
              <p className="text-[9px] text-slate-400 text-center">{pwScore<5?`Complete password requirements (${pwScore}/5)`:'Confirm your password to continue'}</p>
            )}
          </form>

          <div className="mt-4 text-[10px] uppercase tracking-widest text-slate-400">
            Already a member? <button onClick={()=>{setAuthView('login');setSignupError('');}} className="text-[#D4AF37] font-bold hover:underline">SIGN IN</button>
          </div>
        </div>
      )}

      {/* ══ SIGNUP — STEP 2: OTP VERIFICATION ════════════════════════════ */}
      {authView === 'signup' && signupStep === 'otp' && (
        <div className="relative bg-white border border-slate-200 rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center z-10">
          <button onClick={close} className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 text-xl">×</button>

          {/* Email icon */}
          <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <svg width="28" height="28" fill="none" stroke="#D4AF37" strokeWidth="1.5" viewBox="0 0 24 24">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
          </div>

          <div className="inline-block bg-slate-900 rounded-xl px-6 py-2 text-white font-serif font-extrabold uppercase tracking-widest text-xs mb-2 shadow">DISHOOM</div>
          <h3 className="text-sm font-bold text-slate-900 mt-3 mb-1">Verify Your Email</h3>
          <p className="text-[10px] text-slate-500 mb-1">
            We sent a 6-digit code to
          </p>
          <p className="text-[11px] font-bold text-slate-800 mb-4">{signupEmail}</p>

          {/* Timer */}
          {!otpExpired && (
            <div className="text-[10px] text-slate-500 mb-2">
              Code expires in <Countdown seconds={600} onExpire={() => setOtpExpired(true)} />
            </div>
          )}
          {otpExpired && (
            <div className="text-[10px] text-red-500 font-bold mb-2">⏱ OTP Expired</div>
          )}

          <ErrorMsg msg={otpError} />
          <SuccessMsg msg={otpSuccess} />

          {/* 6-box OTP input */}
          <OtpInput value={otpValue} onChange={setOtpValue} />

          <button
            onClick={onVerifyOtp}
            disabled={otpLoading || otpValue.length < 6 || otpExpired}
            className="w-full bg-slate-900 text-white font-bold uppercase tracking-widest text-xs py-3.5 rounded-xl hover:bg-[#D4AF37] hover:text-slate-900 transition-all duration-300 shadow disabled:opacity-40 disabled:cursor-not-allowed mb-4"
          >
            {otpLoading ? 'VERIFYING…' : 'VERIFY & CREATE ACCOUNT →'}
          </button>

          {/* Resend */}
          <div className="text-[10px] text-slate-400">
            Didn't receive it?{' '}
            {resendCooldown ? (
              <span className="text-slate-400">Resend in 30s…</span>
            ) : (
              <button onClick={onResendOtp} className="text-[#D4AF37] font-bold hover:underline">Resend OTP</button>
            )}
          </div>

          {/* Back */}
          <button onClick={()=>{setSignupStep('form');setOtpValue('');setOtpError('');setOtpSuccess('');}}
            className="mt-3 text-[9px] text-slate-400 hover:text-slate-600 uppercase tracking-widest font-medium">
            ← Edit my details
          </button>
        </div>
      )}

      {/* ══ ADMIN ══════════════════════════════════════════════════════════ */}
      {authView === 'admin-login' && (
        <div className="relative bg-slate-900 border border-slate-800 rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center text-white z-10">
          <button onClick={close} className="absolute top-4 right-4 text-slate-500 hover:text-slate-200 text-xl">×</button>
          <div className="inline-block bg-white text-slate-950 font-serif font-extrabold uppercase tracking-widest text-xs px-8 py-2.5 rounded shadow mb-3">DISHOOM</div>
          <p className="text-[10px] text-[#D4AF37] uppercase tracking-[0.25em] font-extrabold mb-8">ADMIN ACCESS PORTAL</p>
          <form onSubmit={e=>{e.preventDefault();handleAdminLogin(adminEmail,adminPass);}} className="space-y-5 text-left">
            <div>
              <label className={labelDarkClass}>ADMIN EMAIL</label>
              <input type="email" required value={adminEmail} onChange={e=>setAdminEmail(e.target.value)} placeholder="admin@dishoom.com" className={inputDarkClass}/>
            </div>
            <div>
              <label className={labelDarkClass}>ADMIN PASSWORD</label>
              <PasswordInput id="admin-pw" value={adminPass} onChange={e=>setAdminPass(e.target.value)} placeholder="••••••••" className={inputDarkClass}/>
            </div>
            <button type="submit" className="w-full bg-[#D4AF37] text-slate-900 font-bold uppercase tracking-widest text-xs py-3.5 rounded-xl hover:bg-white transition-all duration-300 shadow mt-4">
              ACCESS PORTAL →
            </button>
          </form>
          <div className="mt-6 text-[10px] uppercase tracking-widest text-slate-500">
            User login? <button onClick={()=>setAuthView('login')} className="text-[#D4AF37] font-bold hover:underline">SIGN IN</button>
          </div>
        </div>
      )}
    </div>
  );
}
