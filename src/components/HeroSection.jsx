import React from 'react';
import { useApp } from '../context/AppContext';

export default function HeroSection() {
  const { todaysSpecial } = useApp();

  return (
    <section id="home" className="flex-grow flex items-center px-6 md:px-12 py-8 relative">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full z-10 relative">
        {/* Left: Branding */}
        <div className="flex flex-col justify-center pl-4 lg:pl-16 max-w-xl">
          <h1 className="text-white font-serif text-5xl md:text-7xl font-extrabold tracking-[0.2em] drop-shadow-2xl">DISHOOM</h1>
          <p className="text-[#D4AF37] text-xs md:text-sm tracking-[0.35em] uppercase font-bold mt-3 drop-shadow">BOMBAY CAFE &amp; COOKERY</p>
          <p className="text-slate-300 text-xs md:text-sm font-light mt-6 leading-relaxed max-w-md drop-shadow">
            Welcoming you to the shared heritage of Bombay's beautiful Irani Cafes. Slow-cooked delicacies, warm hospitality, and timeless heritage.
          </p>
        </div>

        {/* Right: Spinning Plate */}
        <div className="relative flex flex-col items-center justify-center plate-3d-perspective py-6">
          <div className="plate-container-3d w-[280px] h-[280px] md:w-[380px] md:h-[380px] rounded-full p-2 border-8 border-white bg-white shadow-[0_25px_60px_rgba(0,0,0,0.35),0_0_0_4px_rgba(212,175,55,0.4)] relative overflow-hidden">
            <img
              src="/dishoom_idli_plate.png"
              alt="Dishoom Idli Plate"
              className="animate-plate-spin w-full h-full object-cover rounded-full"
            />
            <div className="absolute inset-0 border-[12px] border-black/5 rounded-full pointer-events-none" />
          </div>

          {/* Today's Special pill */}
          <div className="absolute -bottom-4 bg-slate-950/45 border border-white/10 backdrop-blur-md px-6 py-3.5 rounded-full text-center shadow-2xl max-w-sm w-[90%] transform hover:-translate-y-1 transition-all duration-300 z-20">
            <span className="text-[10px] md:text-xs uppercase tracking-widest text-[#D4AF37] font-extrabold block drop-shadow-md">
              TODAY'S SPECIAL ({todaysSpecial.name.toUpperCase()})
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
