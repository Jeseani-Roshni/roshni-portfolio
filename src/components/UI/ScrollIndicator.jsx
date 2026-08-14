import React from "react";
import { ChevronDown } from "lucide-react";

export const ScrollIndicator = ({ targetId = "about" }) => {
  const scrollToTarget = () => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <button
      onClick={scrollToTarget}
      className="group flex flex-col items-center gap-2 cursor-pointer focus:outline-none"
      aria-label="Scroll down"
    >
      <span className="text-xs uppercase tracking-widest text-slate-400 group-hover:text-[#45f3ff] transition-colors duration-300">
        Scroll Down
      </span>
      <div className="w-6 h-10 border-2 border-slate-600 group-hover:border-[#45f3ff] rounded-full p-1 flex justify-center transition-colors duration-300">
        <div className="w-1.5 h-2.5 bg-[#45f3ff] rounded-full animate-bounce mt-1" />
      </div>
      <ChevronDown className="w-4 h-4 text-slate-500 group-hover:text-[#45f3ff] transition-colors duration-300 -mt-1" />
    </button>
  );
};

export default ScrollIndicator;
