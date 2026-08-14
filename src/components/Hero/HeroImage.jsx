import React, { useRef, useEffect } from "react";
import roshniImg from "../../assets/images/roshni.jpg";
import { createCardTilt } from "../../animations/hoverAnimations";
import profile from '../../images/profile.jpeg';
export const HeroImage = () => {
  const cardRef = useRef(null);

  useEffect(() => {
    const cleanup = createCardTilt(cardRef, { maxTilt: 12, perspective: 1200 });
    return cleanup;
  }, []);

  return (
    <div className="hero-image-wrap relative group flex justify-center items-center">
      {/* Main card container */}
      <div
        ref={cardRef}
        className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-3xl p-1.5 bg-[#1e212d] border-2 border-[#2d3345] shadow-2xl overflow-hidden cursor-pointer hover:border-[#ffe600] transition-colors"
      >
        <div className="w-full h-full rounded-[20px] overflow-hidden relative bg-[#181a20]">
          <img
            src={profile}
            alt="Roshni — Graphic Designer & Creative Developer"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://placehold.co/600x600/181a20/ffe600?text=Roshni+Photo";
            }}
            className="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
          />

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-transparent opacity-60" />

          {/* Floating Info Tag */}
          <div className="absolute bottom-4 left-4 right-4 p-3 rounded-2xl bg-[#0a0a0c]/85 border border-slate-700 flex items-center justify-between shadow-lg">
            <div>
              <p className="text-xs font-black text-white">Roshni</p>
              <p className="text-[10px] text-[#ffe600] font-bold">Kolhapur, India</p>
            </div>
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffe600] animate-ping" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroImage;
