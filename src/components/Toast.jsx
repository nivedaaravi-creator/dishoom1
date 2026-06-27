import React from 'react';
import { useApp } from '../context/AppContext';

export default function Toast() {
  const { toasts } = useApp();
  return (
    <div className="fixed bottom-6 right-6 z-[150] flex flex-col gap-3 pointer-events-none">
      {toasts.map(t => (
        <div
          key={t.id}
          className="toast-enter bg-slate-900 border border-gold/30 text-white text-xs font-medium px-5 py-3.5 rounded-2xl shadow-2xl backdrop-blur-md max-w-sm"
        >
          {t.msg}
        </div>
      ))}
    </div>
  );
}
