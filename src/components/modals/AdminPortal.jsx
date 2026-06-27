import React, { useState, useMemo } from "react";
import { useApp } from "../../context/AppContext";

// ── Orders Tab ────────────────────────────────────────────
function OrdersTab() {
  const { ordersList, approveOrder, denyOrder } = useApp();
  if (ordersList.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500 uppercase tracking-widest text-xs">
        No pending order requests in queue.
      </div>
    );
  }
  return (
    <div className="space-y-3">
      {ordersList.map(order => (
        <div key={order.id} className="flex items-center justify-between bg-slate-900 border border-slate-800/60 rounded-2xl px-6 py-4 shadow-md">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Customer: {order.user}</span>
            <span className="text-sm font-bold text-white mt-0.5">{order.name} ({order.price})</span>
            <span className="text-[10px] text-slate-500 mt-1">{order.time}</span>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => approveOrder(order.id)} className="w-10 h-10 rounded-full bg-green-500/10 border border-green-500/30 text-green-500 hover:bg-green-500 hover:text-white transition-all flex items-center justify-center font-bold text-lg shadow">✓</button>
            <button onClick={() => denyOrder(order.id)} className="w-10 h-10 rounded-full bg-red-500/10 border border-red-500/30 text-red-500 hover:bg-red-500 hover:text-white transition-all flex items-center justify-center font-bold text-lg shadow">×</button>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Today's Special Tab (with category + dish dropdowns) ──
const CATEGORIES = ["BREAKFAST", "LUNCH", "DINNER", "DRINKS", "DESSERT", "RICE", "GRAVY"];

function SpecialTab() {
  const { menuItems, todaysSpecial, setTodaysSpecial, showToast } = useApp();

  const [selectedCat, setSelectedCat] = useState(CATEGORIES[0]);
  const [form, setForm] = useState({ ...todaysSpecial });

  // Dishes in the selected category
  const dishesInCat = useMemo(
    () => menuItems.filter(i => i.category === selectedCat),
    [menuItems, selectedCat]
  );

  // When user picks a dish from dropdown, auto-fill form
  const handleDishSelect = (dishId) => {
    const dish = menuItems.find(i => i.id === dishId);
    if (!dish) return;
    setForm({
      name: dish.name,
      price: `$${Number(dish.price).toFixed(2)}`,
      description: dish.description,
      img: dish.image_url,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTodaysSpecial({ ...form });
    showToast("✨ Today's Special updated successfully on landing page!");
  };

  return (
    <div className="space-y-6">
      {/* ── Quick Select Panel ── */}
      <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 space-y-4">
        <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-extrabold">QUICK SELECT FROM MENU</p>

        {/* Category dropdown */}
        <div>
          <label className="block text-[9px] uppercase tracking-widest text-slate-400 font-extrabold mb-1.5">CATEGORY</label>
          <div className="relative">
            <select
              value={selectedCat}
              onChange={e => setSelectedCat(e.target.value)}
              className="w-full appearance-none bg-slate-950 border border-slate-700 focus:border-[#D4AF37] rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none tracking-wide cursor-pointer"
            >
              {CATEGORIES.map(c => (
                <option key={c} value={c}>{c === "DRINKS" ? "COLD DRINKS" : c}</option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#D4AF37] text-xs">▼</span>
          </div>
        </div>

        {/* Dish dropdown */}
        <div>
          <label className="block text-[9px] uppercase tracking-widest text-slate-400 font-extrabold mb-1.5">SELECT DISH</label>
          <div className="relative">
            <select
              defaultValue=""
              onChange={e => handleDishSelect(e.target.value)}
              className="w-full appearance-none bg-slate-950 border border-slate-700 focus:border-[#D4AF37] rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none tracking-wide cursor-pointer"
            >
              <option value="" disabled>— pick a dish —</option>
              {dishesInCat.map(d => (
                <option key={d.id} value={d.id}>{d.name} (${Number(d.price).toFixed(2)})</option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#D4AF37] text-xs">▼</span>
          </div>
        </div>

        {/* Preview */}
        {form.img && (
          <div className="flex items-center gap-4 mt-2 bg-slate-800/50 rounded-xl p-3">
            <img src={form.img} alt={form.name} className="w-14 h-14 rounded-full object-cover border-2 border-[#D4AF37]/40 flex-shrink-0" onError={e => { e.target.style.opacity = "0.3"; }} />
            <div>
              <p className="text-xs font-bold text-white">{form.name}</p>
              <p className="text-[10px] text-[#D4AF37] font-mono mt-0.5">{form.price}</p>
            </div>
          </div>
        )}
      </div>

      {/* ── Manual Edit Form ── */}
      <form onSubmit={handleSubmit} className="space-y-5 bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-xl text-left">
        <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-extrabold mb-2">MANUAL EDIT</p>
        {[
          { label: "FOOD NAME", key: "name", type: "text" },
          { label: "PRICE", key: "price", type: "text" },
          { label: "IMAGE URL", key: "img", type: "text" },
        ].map(f => (
          <div key={f.key}>
            <label className="block text-[9px] uppercase tracking-widest text-slate-400 font-extrabold mb-1.5">{f.label}</label>
            <input
              type={f.type}
              required
              value={form[f.key] || ""}
              onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none focus:border-[#D4AF37] tracking-wide"
            />
          </div>
        ))}
        <div>
          <label className="block text-[9px] uppercase tracking-widest text-slate-400 font-extrabold mb-1.5">DESCRIPTION</label>
          <textarea
            required
            rows={4}
            value={form.description || ""}
            onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none focus:border-[#D4AF37] tracking-wide leading-relaxed"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-[#D4AF37] text-slate-900 font-bold uppercase tracking-widest text-xs py-4 rounded-xl hover:bg-white transition-all duration-300 shadow mt-2"
        >
          UPLOAD DATA
        </button>
      </form>
    </div>
  );
}

// ── History Tab ───────────────────────────────────────────
function HistoryTab() {
  const { historyList } = useApp();
  if (historyList.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500 uppercase tracking-widest text-xs">No historical records found.</div>
    );
  }
  return (
    <div className="space-y-3">
      {historyList.map((log, i) => {
        const isApproved = log.status === "Approved";
        return (
          <div key={i} className="flex items-center justify-between bg-slate-900 border border-slate-800/60 rounded-2xl px-6 py-4 shadow-md">
            <div className="flex flex-col">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Customer: {log.user}</span>
              <span className="text-sm font-bold text-white mt-0.5">{log.name} ({log.price})</span>
              <span className="text-[10px] text-slate-500 mt-1">{log.time}</span>
            </div>
            <div className={`flex items-center gap-2.5 border rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest ${isApproved ? "text-green-500 bg-green-500/10 border-green-500/20" : "text-red-500 bg-red-500/10 border-red-500/20"}`}>
              <span>{isApproved ? "✓" : "×"}</span>
              <span>{log.status}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── Tab config ────────────────────────────────────────────
const TABS = [
  { id: "orders",  label: "ORDERS",          Component: OrdersTab,  title: "Live Orders",               subtitle: "Pending kitchen requests requiring approval" },
  { id: "special", label: "TODAYS'SPECIAL",  Component: SpecialTab, title: "Manage Today's Special",    subtitle: "Pick from the menu or edit manually" },
  { id: "history", label: "HISTORY",         Component: HistoryTab, title: "Order History",             subtitle: "Processed kitchen logs" },
];

// ── Main AdminPortal ──────────────────────────────────────
export default function AdminPortal() {
  const { adminOpen, setAdminOpen } = useApp();
  const [activeTab, setActiveTab] = useState("orders");

  if (!adminOpen) return null;

  const current = TABS.find(t => t.id === activeTab);

  return (
    <div className="fixed inset-0 bg-slate-950 z-[120] flex flex-col">
      {/* Header */}
      <header className="w-full bg-slate-900 border-b border-slate-800 px-6 py-4 flex justify-between items-center shadow-md">
        <div className="bg-white text-slate-950 font-serif font-extrabold uppercase px-6 py-2 tracking-widest text-xs rounded shadow">DISHOOM</div>
        <h2 className="text-[#D4AF37] font-serif text-sm md:text-base uppercase tracking-[0.25em] font-bold">ADMIN PORTAL</h2>
        <button onClick={() => setAdminOpen(false)} className="bg-slate-800 hover:bg-red-600 hover:text-white border border-slate-700 px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-300 transition-all duration-300">LOG OUT</button>
      </header>

      {/* Sidebar + content */}
      <div className="flex-grow flex overflow-hidden">
        <aside className="w-[200px] md:w-[250px] bg-slate-900 border-r border-slate-800 p-4 flex flex-col gap-3">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full text-left uppercase tracking-widest text-xs font-bold px-5 py-3.5 rounded-xl transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-[#D4AF37] text-slate-900 shadow-md"
                  : "text-slate-400 bg-slate-800/40 border border-slate-800 hover:border-[#D4AF37]/40 hover:text-[#D4AF37]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </aside>

        <main className="flex-grow bg-slate-950 p-6 md:p-10 overflow-y-auto text-slate-200">
          <div className="max-w-3xl">
            <div className="mb-8 border-b border-slate-800 pb-4">
              <h3 className="font-serif text-xl text-white">{current.title}</h3>
              <p className="text-xs text-slate-400 mt-1">{current.subtitle}</p>
            </div>
            <current.Component />
          </div>
        </main>
      </div>
    </div>
  );
}
