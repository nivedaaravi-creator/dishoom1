import React from 'react';
import { useApp } from '../../context/AppContext';

const StarIcon = ({ filled }) => (
  <svg className={`w-3.5 h-3.5 fill-current ${filled ? 'text-[#D4AF37]' : 'text-slate-700'}`} viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
  </svg>
);

export default function FoodDetailModal() {
  const { detailsDish, setDetailsDish, handleBuyNow } = useApp();
  if (!detailsDish) return null;

  const close = () => setDetailsDish(null);

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-[100] flex items-center justify-center">
      <div onClick={close} className="absolute inset-0" />
      <div className="relative bg-white border border-slate-200 rounded-3xl max-w-md w-[92%] shadow-2xl overflow-hidden flex flex-col z-10">
        <button onClick={close} className="absolute top-4 right-4 text-white hover:text-[#D4AF37] text-lg z-20 font-bold bg-black/40 rounded-full w-8 h-8 flex items-center justify-center transition-all shadow">×</button>

        {/* Top: Image */}
        <div className="h-64 overflow-hidden relative">
          <img src={detailsDish.img} alt={detailsDish.name} className="w-full h-full object-cover" onError={e => { e.target.style.opacity = '0.3'; }} />
        </div>

        {/* Bottom: Dark panel */}
        <div className="bg-slate-950 p-6 flex flex-col">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div className="flex flex-col">
              <h4 className="font-serif text-lg text-white font-bold tracking-wide">{detailsDish.name}</h4>
              <span className="text-[#D4AF37] text-sm font-mono font-bold mt-1">{detailsDish.price}</span>
            </div>
            <button
              onClick={() => { handleBuyNow(detailsDish.name, detailsDish.price); close(); }}
              className="bg-[#D4AF37] text-slate-900 text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-full hover:bg-white hover:text-slate-900 transition-all duration-300 shadow"
            >
              BUY NOW
            </button>
          </div>
          <div className="flex justify-end gap-1 mt-2">
            {[1,2,3,4,5].map(s => <StarIcon key={s} filled={s <= detailsDish.rating} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
