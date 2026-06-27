import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function AboutSection() {
  const [email, setEmail] = useState('');
  const { showToast } = useApp();

  const handleSubscribe = () => {
    if (email.trim()) {
      showToast(`✉️ Thank you! ${email} has been registered to receive secret Dishoom recipes.`);
      setEmail('');
    } else {
      showToast('⚠️ Please enter a valid email address.');
    }
  };

  return (
    <section id="about" className="mb-12">
      <div className="text-center mb-12">
        <div className="inline-block border border-[#D4AF37]/40 text-[#D4AF37] rounded-full px-6 py-2.5 uppercase tracking-[0.2em] text-xs font-bold bg-[#D4AF37]/5 shadow-inner">
          ABOUT US
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left column */}
        <div className="flex flex-col gap-6">
          {/* Logo */}
          <div className="bg-slate-900 text-white p-8 rounded-2xl flex items-center justify-center shadow-lg hover:scale-[1.01] hover:bg-slate-800 transition-all duration-300">
            <span className="font-serif text-3xl font-bold tracking-[0.2em]">DISHOOM</span>
          </div>

          {/* Email subscription */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-md">
            <label className="block text-[10px] tracking-[0.2em] uppercase text-[#D4AF37] font-bold mb-3">EMAIL</label>
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Receive Secret Recipes & Events"
                className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#D4AF37] w-full text-slate-800 tracking-wide placeholder-slate-400"
              />
              <button
                onClick={handleSubscribe}
                className="bg-slate-900 text-white text-xs font-bold uppercase tracking-widest px-6 rounded-xl hover:bg-[#D4AF37] hover:text-slate-900 active:scale-95 transition-all"
              >
                JOIN
              </button>
            </div>
          </div>

          {/* Contact */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-md">
            <label className="block text-[10px] tracking-[0.2em] uppercase text-[#D4AF37] font-bold mb-3">CONTACT</label>
            <p className="text-xs text-slate-600 leading-relaxed font-light">
              7 Boundary Street, London E2 7JE, United Kingdom<br />
              Reservation Hot Desk: +44 20 7420 9320<br />
              Email Enquiry: BombayConcierge@dishoom.com
            </p>
          </div>

          {/* Social links */}
          <div className="flex gap-4 items-center">
            {['IG', 'FB', 'TW'].map(s => (
              <a key={s} href="#" className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:border-[#D4AF37] hover:scale-110 transition-all shadow-md">
                <span className="text-[10px] text-[#D4AF37] font-bold tracking-widest">{s}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Right column: description */}
        <div className="bg-white border border-slate-200 p-8 rounded-2xl flex flex-col justify-between shadow-lg">
          <div>
            <label className="block text-[10px] tracking-[0.2em] uppercase text-[#D4AF37] font-bold mb-4">DESCRIPTION</label>
            <h3 className="font-serif text-2xl md:text-3xl text-slate-900 font-bold mb-4">From Bombay with Love</h3>
            <p className="text-slate-600 text-sm font-light leading-relaxed mb-6">
              Dishoom pays homage to the shared heritage of Bombay's beautiful Irani Cafes. Opened in London, our cafes welcome guests from all walks of life to share food, drink, and conversation. The legendary recipes are built upon centuries of trade routes, combining local spices, slow cooking methods, and a deep respect for heritage hospitality.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
