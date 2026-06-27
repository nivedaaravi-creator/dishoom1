import React from 'react';
import { useApp } from '../context/AppContext';

export default function TodaysSpecial() {
  const { todaysSpecial, handleBuyNow } = useApp();

  return (
    <section id="specials" className="mb-24">
      <div className="text-center mb-12">
        <div className="inline-block border border-[#D4AF37]/40 text-[#D4AF37] rounded-full px-6 py-2.5 uppercase tracking-[0.2em] text-xs font-bold bg-[#D4AF37]/5 shadow-inner">
          TODAY'S SPECIAL
        </div>
      </div>

      <div className="bg-gradient-to-r from-white to-slate-50 border border-slate-200/80 rounded-[32px] p-8 md:p-12 shadow-xl">
        <div className="flex flex-col lg:flex-row items-center gap-8 justify-between plate-3d-perspective">
          {/* Spinning plate image */}
          <div className="plate-container-3d w-48 h-48 md:w-60 md:h-60 rounded-full overflow-hidden border-4 border-[#D4AF37] shadow-2xl flex-shrink-0 relative group">
            <img
              src={todaysSpecial.img}
              alt={todaysSpecial.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 animate-plate-spin"
              onError={e => { e.target.style.opacity = '0.3'; }}
            />
          </div>

          {/* Description */}
          <div className="bg-white border border-slate-100 p-6 md:p-8 rounded-2xl flex-grow shadow-sm">
            <span className="block text-[10px] tracking-[0.25em] uppercase text-[#D4AF37] font-extrabold mb-2">DESCRIPTION</span>
            <h3 className="font-serif text-2xl md:text-3xl text-slate-900 font-bold mb-3">{todaysSpecial.name}</h3>
            <p className="text-slate-600 text-sm font-light leading-relaxed">{todaysSpecial.description}</p>
          </div>

          {/* Buy Now */}
          <div className="flex-shrink-0">
            <button
              onClick={() => handleBuyNow(todaysSpecial.name, todaysSpecial.price)}
              className="bg-slate-900 text-white font-bold uppercase tracking-widest text-xs px-8 py-4 rounded-full hover:bg-[#D4AF37] hover:text-slate-900 transition-all shadow-lg transform hover:-translate-y-0.5 active:scale-95 duration-300"
            >
              BUY NOW
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
