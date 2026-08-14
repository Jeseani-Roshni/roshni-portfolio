import React, { useRef, useEffect } from "react";
import { createCardTilt } from "../../animations/hoverAnimations";
import { Maximize2, Tag } from "lucide-react";

export const PortfolioCard = ({ item, onClick }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    const cleanup = createCardTilt(cardRef, { maxTilt: 12, perspective: 1000 });
    return cleanup;
  }, []);

  return (
    <div
      ref={cardRef}
      onClick={() => onClick(item)}
      className="relative flex-shrink-0 w-80 sm:w-96 rounded-3xl p-1 bg-[#1e212d] border-2 border-[#2d3345] hover:border-[#ffe600] transition-all duration-300 shadow-xl hover:shadow-[6px_6px_0px_0px_#ffe600] overflow-hidden cursor-pointer group hover:-translate-y-1"
    >
      <div className="relative w-full aspect-[16/10] rounded-[20px] overflow-hidden bg-slate-950">
        <img
          src={item.image}
          alt={item.title}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = `https://placehold.co/800x500/181a20/ffe600?text=${encodeURIComponent(item.title)}`;
          }}
          className="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-110"
        />

        {/* Backdrop gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-black/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

        {/* Zoom trigger icon */}
        <div className="absolute top-4 right-4 p-2.5 rounded-full bg-[#ffe600] border-2 border-black text-[#0a0a0c] opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-[2px_2px_0px_0px_#0a0a0c]">
          <Maximize2 className="w-4 h-4 text-black" />
        </div>

        {/* Content details overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-5 flex flex-col justify-end">
          <span className="inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wider bg-[#ffe600] text-[#0a0a0c] px-2.5 py-0.5 rounded-md w-fit mb-2 border border-black shadow-[2px_2px_0px_0px_#0a0a0c]">
            <Tag className="w-3 h-3 text-black" /> {item.category}
          </span>
          <h4 className="text-lg font-extrabold text-white group-hover:text-[#ffe600] transition-colors line-clamp-1 font-serif">
            {item.title}
          </h4>
          <p className="text-xs text-slate-300 line-clamp-2 mt-1 opacity-90">
            {item.description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PortfolioCard;
