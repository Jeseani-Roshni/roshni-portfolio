import React from "react";

export const HeroTitle = () => {
  return (
    <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] font-serif">
      <span className="inline-block hero-title-word">Transforming</span>{" "}
      <span className="inline-block hero-title-word bg-[#ffe600] text-[#0a0a0c] px-3 py-0.5 rounded-2xl border-2 border-black shadow-[4px_4px_0px_0px_#0a0a0c] transform -rotate-1">
        Ideas
      </span>{" "}
      <br />
      <span className="inline-block hero-title-word">Into</span>{" "}
      <span className="inline-block hero-title-word text-[#ffe600]">
        Visual Magic
      </span>
    </h1>
  );
};

export default HeroTitle;
