import React from "react";
import { navItems } from "./NavLinks";

export const MobileMenu = ({ isOpen, activeSection, onItemClick }) => {
  if (!isOpen) return null;

  return (
    <div className="md:hidden absolute top-full left-0 right-0 bg-[#0b0c10]/95 backdrop-blur-xl border-b border-slate-800 py-6 px-6 shadow-2xl transition-all duration-300">
      <ul className="flex flex-col gap-3">
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => onItemClick(e, item.id)}
                className={`block py-3 px-4 rounded-xl text-base font-semibold transition-all ${
                  isActive
                    ? "bg-[#45f3ff]/10 text-[#45f3ff] border border-[#45f3ff]/20"
                    : "text-slate-300 hover:bg-slate-900 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default MobileMenu;
