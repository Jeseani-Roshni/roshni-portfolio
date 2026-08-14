import React from "react";
import { Heart, ArrowUp } from "lucide-react";
import "./Footer.css";

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 bg-[#12141c] border-t-2 border-slate-800 text-slate-300 text-sm relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left Brand Identity */}
          <div className="flex items-center gap-3">
            <span className="font-serif font-black text-xl text-[#ffe600] tracking-widest">
              ROSHNI
            </span>
            <span className="h-4 w-px bg-slate-700" />
            <span className="text-xs text-slate-300 font-bold uppercase tracking-wider">
              Graphic Designer & MCA Developer
            </span>
          </div>

          {/* Center Copyright */}
          <div className="flex items-center gap-1.5 text-xs text-slate-300 font-semibold">
            <span>© {new Date().getFullYear()} Roshni. Handcrafted with</span>
            <Heart className="w-3.5 h-3.5 text-[#ffe600] fill-[#ffe600]" />
            <span>in Kolhapur, India.</span>
          </div>

          {/* Right Scroll to Top */}
          <button
            onClick={scrollToTop}
            className="p-3 rounded-2xl bg-[#ffe600] border-2 border-black text-[#0a0a0c] font-black hover:translate-y-0.5 transition-all shadow-[2px_2px_0px_0px_#0a0a0c] cursor-pointer"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="w-4 h-4 text-black" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
