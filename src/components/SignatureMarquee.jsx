import React, { useRef, useEffect } from "react";
import { useApp } from "../context/AppContext";

export default function SignatureMarquee() {
  const { menuItems, setActiveCategory } = useApp();
  const trackRef = useRef(null);
  const contentRef = useRef(null);
  const sectionRef = useRef(null);

  // Use signature items; if none yet, use first 14
  const signatureItems = menuItems.filter(i => i.is_signature).slice(0, 14);
  const displayItems = signatureItems.length > 0 ? signatureItems : menuItems.slice(0, 14);
  // Duplicate for seamless loop
  const allItems = [...displayItems, ...displayItems];

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const track = trackRef.current;
    if (!section || !content || !track) return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          content.style.animationPlayState = e.isIntersecting ? "running" : "paused";
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(section);

    const pause = () => { content.style.animationPlayState = "paused"; };
    const run = () => { content.style.animationPlayState = "running"; };
    track.addEventListener("mouseenter", pause);
    track.addEventListener("mouseleave", run);

    return () => {
      observer.disconnect();
      track.removeEventListener("mouseenter", pause);
      track.removeEventListener("mouseleave", run);
    };
  }, [allItems.length]);

  if (allItems.length === 0) return null;

  return (
    <section ref={sectionRef} id="signature" className="w-full mb-24 overflow-hidden py-16">
      <div className="text-center mb-12">
        <div className="inline-block border border-[#D4AF37]/40 text-[#D4AF37] rounded-full px-6 py-2.5 uppercase tracking-[0.2em] text-xs font-bold bg-[#D4AF37]/5 shadow-inner">
          OUR SIGNATURE FOOD
        </div>
      </div>

      <div ref={trackRef} className="relative overflow-hidden select-none w-full py-4">
        <div ref={contentRef} className="flex gap-12 w-max animate-marquee">
          {allItems.map((item, i) => (
            <div
              key={i}
              className="flex flex-col items-center group cursor-pointer flex-shrink-0 w-48 px-3"
              onClick={() => {
                setActiveCategory(item.category);
                document.getElementById("menu-section")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <div className="w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden border-4 border-white shadow-[0_10px_20px_rgba(0,0,0,0.08),0_0_0_2px_rgba(212,175,55,0.2)] bg-slate-100 mb-3 transform group-hover:scale-105 group-hover:border-[#D4AF37] transition-all duration-300">
                <img
                  src={item.image_url}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:brightness-105 transition-all duration-500"
                  onError={e => { e.target.style.opacity = "0"; }}
                />
              </div>
              <span className="text-xs md:text-sm uppercase tracking-widest text-slate-700 group-hover:text-[#D4AF37] font-bold transition-colors text-center truncate w-full">
                {item.name}
              </span>
              <span className="text-[10px] text-slate-400 mt-1 group-hover:text-[#D4AF37]/60 text-center truncate w-full">
                {item.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
