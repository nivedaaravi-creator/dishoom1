import React from 'react';

const StarIcon = ({ filled }) => (
  <svg className={`w-3.5 h-3.5 fill-current ${filled ? 'text-[#D4AF37]' : 'text-slate-700'}`} viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
  </svg>
);

export default function MenuCard({ item, category, onCardClick, onBuyNow }) {
  return (
    <div
      onClick={() => onCardClick(item)}
      className="flex flex-col bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-md group hover:border-[#D4AF37]/40 transition-all duration-300 cursor-pointer"
    >
      {/* Top: Image */}
      <div className="bg-white p-3 h-40 flex items-center justify-center overflow-hidden relative border-b border-slate-100">
        <img
          src={item.img}
          alt={item.name}
          className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-all duration-500"
          onError={e => { e.target.style.opacity = '0.3'; }}
        />
        <span className="absolute top-4 left-4 bg-slate-900/90 border border-[#D4AF37]/20 text-[9px] text-[#D4AF37] uppercase tracking-widest px-2 py-0.5 rounded font-bold">
          {category}
        </span>
      </div>

      {/* Bottom: Dark panel */}
      <div className="bg-slate-900 p-4 flex flex-col justify-between flex-grow">
        <div>
          <h4 className="font-serif text-sm text-white font-bold tracking-wide mb-1.5 line-clamp-1 group-hover:text-[#D4AF37] transition-colors">
            {item.name}
          </h4>
          <div className="flex items-center gap-0.5 mb-4">
            {[1,2,3,4,5].map(s => <StarIcon key={s} filled={s <= item.rating} />)}
          </div>
        </div>
        <div className="flex items-center justify-between mt-auto">
          <span className="bg-slate-800 border border-[#D4AF37]/20 text-[#D4AF37] text-xs px-2.5 py-1 rounded-full font-mono font-bold">
            {item.price}
          </span>
          <button
            onClick={e => { e.stopPropagation(); onBuyNow(item.name, item.price); }}
            className="bg-[#D4AF37] text-slate-900 text-[10px] font-extrabold uppercase tracking-widest px-3.5 py-2 rounded-full hover:bg-white hover:text-slate-900 transition-all duration-300"
          >
            BUY NOW
          </button>
        </div>
      </div>
    </div>
  );
}
