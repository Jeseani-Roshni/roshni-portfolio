import React, { useRef, useEffect } from "react";
import awardImg from "../../assets/images/awards/award-certificate.jpg";
import { createCardTilt } from "../../animations/hoverAnimations";
import { Maximize2, ShieldCheck } from "lucide-react";

export const AwardImage = ({ onZoomClick }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    const cleanup = createCardTilt(cardRef, { maxTilt: 15, perspective: 1000 });
    return cleanup;
  }, []);

  return (
    <div className="relative group flex justify-center items-center">
      {/* 3D Tilt Frame */}
      <div
        ref={cardRef}
        className="relative w-full max-w-lg rounded-3xl p-1.5 bg-[#1e212d] border-2 border-[#2d3345] hover:border-[#ffe600] shadow-2xl overflow-hidden cursor-pointer transition-colors"
        onClick={onZoomClick}
      >
        <div className="relative w-full aspect-[4/3] rounded-[20px] overflow-hidden bg-slate-900 group">
          <img
            src={awardImg}
            alt="Award Certificate of Excellence"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://placehold.co/800x600/181a20/ffe600?text=Award+Certificate";
            }}
            className="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-110"
          />

          {/* Hover Overlay with Zoom Button */}
          <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3 backdrop-blur-xs">
            <div className="p-3.5 rounded-full bg-[#ffe600] border-2 border-black text-[#0a0a0c] font-bold shadow-[2px_2px_0px_0px_#0a0a0c] transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
              <Maximize2 className="w-6 h-6 text-black" />
            </div>
            <span className="text-xs font-black uppercase tracking-widest text-[#ffe600]">
              Click to Expand Certificate
            </span>
          </div>

          {/* Verified Badge */}
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#ffe600] text-[#0a0a0c] border border-black flex items-center gap-1.5 text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_#0a0a0c]">
            <ShieldCheck className="w-4 h-4 text-black" /> Verified Honor
          </div>
        </div>
      </div>
    </div>
  );
};

export default AwardImage;
