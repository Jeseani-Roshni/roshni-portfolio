import React from "react";

export const navItems = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "award", label: "Awards" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
];

export const NavLinks = ({ activeSection, onItemClick }) => {
  return (
    <ul className="flex items-center gap-1 lg:gap-2">
      {navItems.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={(e) => {
                if (onItemClick) onItemClick(e, item.id);
              }}
              className={`relative px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-all duration-300 rounded-lg ${
                isActive
                  ? "bg-[#ffe600] text-[#0a0a0c] border border-black shadow-[2px_2px_0px_0px_#0a0a0c]"
                  : "text-slate-300 hover:text-[#ffe600] hover:bg-slate-800/80"
              }`}
            >
              {item.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
};

export default NavLinks;
