import React from "react";
import { useApp } from "../context/AppContext";
import MenuCard from "./MenuCard";

const CATEGORIES = ["BREAKFAST", "LUNCH", "DINNER", "DRINKS", "DESSERT", "RICE", "GRAVY"];

export default function MenuSection() {
  const { menuItems, dataLoading, activeCategory, setActiveCategory, handleBuyNow, setDetailsDish } = useApp();

  // Filter items by active category from data.json
  const items = menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu-section" className="mb-24 scroll-mt-24">
      <div className="text-center mb-12">
        <h2 className="font-serif text-3xl md:text-5xl text-slate-900 tracking-wide">MENU</h2>
        <div className="h-[1px] w-24 bg-[#D4AF37]/40 mx-auto mt-4" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-8">
        {/* Sidebar */}
        <div className="flex flex-col gap-2 bg-white border border-slate-200 p-4 rounded-3xl h-fit shadow-lg">
          <div className="bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 rounded-xl px-4 py-3 text-center uppercase tracking-[0.2em] text-xs font-bold mb-3 shadow-inner">
            MENU
          </div>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`w-full text-left uppercase tracking-widest text-xs font-bold px-5 py-3.5 rounded-xl transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-[#D4AF37] text-slate-900 shadow-md"
                  : "text-slate-700 bg-slate-50 border border-slate-200/80 hover:border-[#D4AF37] hover:text-[#D4AF37]"
              }`}
            >
              {cat === "DRINKS" ? "COLD DRINKS" : cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div>
          {dataLoading ? (
            <div className="flex items-center justify-center h-64 text-slate-400 text-xs uppercase tracking-widest">Loading menu...</div>
          ) : items.length === 0 ? (
            <div className="flex items-center justify-center h-64 text-slate-400 text-xs uppercase tracking-widest">No items found.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {items.map(item => (
                <MenuCard
                  key={item.id}
                  item={{
                    name: item.name,
                    price: `$${Number(item.price).toFixed(2)}`,
                    img: item.image_url,
                    rating: item.is_signature ? 5 : 4,
                    description: item.description,
                  }}
                  category={item.category}
                  onCardClick={dish => setDetailsDish(dish)}
                  onBuyNow={handleBuyNow}
                />
              ))}
            </div>
          )}
          <div className="text-center mt-10">
            <button className="bg-slate-900 border border-slate-800 hover:border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-slate-900 font-bold uppercase tracking-widest text-xs px-8 py-3.5 rounded-xl transition-all duration-300 shadow-lg">
              SEE MORE
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
