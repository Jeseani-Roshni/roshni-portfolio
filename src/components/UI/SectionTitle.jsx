import React from "react";

export const SectionTitle = ({ eyebrow, title, subtitle, centered = true }) => {
  return (
    <div className={`mb-12 gsap-reveal ${centered ? "text-center" : "text-left"}`}>
      {eyebrow && (
        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase bg-[#ffe600] text-[#0a0a0c] border-2 border-[#0a0a0c] shadow-[3px_3px_0px_0px_#0a0a0c] mb-4">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight font-serif">
        {title} <span className="text-[#ffe600]">.</span>
      </h2>
      {subtitle && (
        <p className="mt-3 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className={`mt-4 h-1.5 w-24 bg-[#ffe600] rounded-full ${centered ? "mx-auto" : ""}`} />
    </div>
  );
};

export default SectionTitle;
