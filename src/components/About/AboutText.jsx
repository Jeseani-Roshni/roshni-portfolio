import React from "react";

export const AboutText = () => {
  return (
    <div className="space-y-6 text-left gsap-reveal p-8 rounded-3xl bg-[#1e212d] border-2 border-[#2d3345] shadow-xl">
      <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-serif leading-snug">
       Where Everyday Inspiration Becomes Design
      </h3>

      <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
        Hello! I am <span className="bg-[#ffe600] text-[#0a0a0c] px-2 py-0.5 rounded-lg font-bold border border-black">Roshni Jeswani</span>, a passionate Graphic Designer and MCA student at <span className="text-white font-semibold underline decoration-[#ffe600] decoration-2">Sanjay Ghodawat University, Kolhapur</span>. With over 2 years of professional design experience at <span className="text-white font-semibold">Bharati Vidyapeeth</span>,I transform events, announcements, and information into engaging visual designs that capture students’ attention and communicate the message clearly.
      </p>

      <p className="text-slate-300 text-base leading-relaxed">
        My unique strength lies at the intersection of aesthetic design and functional frontend development. Whether crafting high-impact brand identities, pixel-perfect UI layouts, or interactive web applications with GSAP and React, I bring meticulous attention to detail and creative innovation to every project.
      </p>

      {/* Quick stats grid */}
      <div className="grid grid-cols-3 gap-4 pt-6 border-t-2 border-[#2d3345]">
        <div className="p-4 rounded-2xl bg-[#232736] border-2 border-slate-700 text-center">
          <span className="text-3xl sm:text-4xl font-black text-[#ffe600]">
            2+
          </span>
          <p className="text-xs text-slate-300 mt-1 uppercase tracking-wider font-extrabold">
            Years Experience
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-[#232736] border-2 border-slate-700 text-center">
          <span className="text-3xl sm:text-4xl font-black text-[#ffe600]">
            50+
          </span>
          <p className="text-xs text-slate-300 mt-1 uppercase tracking-wider font-extrabold">
            Designs Created
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-[#232736] border-2 border-slate-700 text-center">
          <span className="text-3xl sm:text-4xl font-black text-[#ffe600]">
            100%
          </span>
          <p className="text-xs text-slate-300 mt-1 uppercase tracking-wider font-extrabold">
            Dedication
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutText;
