import React from 'react';
import { useApp } from '../context/AppContext';

export default function Footer() {
  const { openAuthModal, setAdminOpen } = useApp();

  return (
    <footer className="border-t border-slate-200 bg-white py-8">
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left text-[10px] text-slate-400 uppercase tracking-widest gap-4">
        <div>© 2026 Dishoom. Recreated via High-Fidelity Blueprint.</div>
        <div className="flex items-center gap-6 font-bold">
          <a href="#signature" className="hover:text-[#D4AF37] transition-colors">Signature</a>
          <a href="#menu-section" className="hover:text-[#D4AF37] transition-colors">Menu Anthology</a>
          <button
            onClick={() => openAuthModal('admin-login')}
            className="hover:text-[#D4AF37] transition-colors flex items-center gap-1.5 uppercase font-bold"
          >
            🔑 Admin Portal
          </button>
        </div>
      </div>
    </footer>
  );
}
