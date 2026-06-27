import React from 'react';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { currentUser, openAuthModal, handleLogout } = useApp();

  return (
    <header className="w-full z-40 relative">
      <nav className="backdrop-blur-xl bg-white/20 border-b border-white/20 px-6 md:px-12 py-4 flex justify-between items-center shadow-[0_4px_30px_rgba(0,0,0,0.03)]">
        {/* Logo */}
        <a href="#home" className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-serif font-extrabold uppercase px-6 py-2.5 tracking-widest text-xs rounded-xl shadow-lg transition-all active:scale-95 duration-300 backdrop-blur-md">
          DISHOOM
        </a>

        {/* Right links */}
        <div className="flex items-center gap-6 md:gap-10">
          <div className="flex space-x-6 text-xs tracking-widest uppercase font-bold">
            <a href="#home" className="text-[#D4AF37] hover:text-white transition-colors duration-300">HOME</a>
            <a href="#menu-section" className="text-slate-100 hover:text-[#D4AF37] transition-colors duration-300">MENU</a>
          </div>

          {currentUser ? (
            <button
              onClick={handleLogout}
              className="bg-white/10 hover:bg-[#D4AF37] hover:text-slate-900 border border-white/20 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest text-white transition-all duration-300 shadow-md backdrop-blur-md"
            >
              {currentUser.name.toUpperCase()} (LOGOUT)
            </button>
          ) : (
            <button
              onClick={() => openAuthModal('login')}
              className="bg-white/10 hover:bg-[#D4AF37] hover:text-slate-900 border border-white/20 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest text-white transition-all duration-300 shadow-md backdrop-blur-md"
            >
              SIGNUP/LOGIN
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}
