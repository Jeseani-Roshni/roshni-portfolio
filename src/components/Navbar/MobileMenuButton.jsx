import React from "react";
import { Menu, X } from "lucide-react";

export const MobileMenuButton = ({ isOpen, toggleMenu }) => {
  return (
    <button
      onClick={toggleMenu}
      className="md:hidden p-2 rounded-xl text-slate-300 hover:text-white bg-slate-900/60 border border-slate-800 focus:outline-none transition-colors"
      aria-label="Toggle Navigation Menu"
    >
      {isOpen ? <X className="w-6 h-6 text-[#ff45ec]" /> : <Menu className="w-6 h-6 text-[#45f3ff]" />}
    </button>
  );
};

export default MobileMenuButton;
