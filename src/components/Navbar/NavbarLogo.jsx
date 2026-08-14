import React from "react";

export const NavbarLogo = () => {
  return (
    <a
      href="#hero"
      className="flex items-center gap-3 group focus:outline-none"
    >
      <div className="w-10 h-10 rounded-xl bg-[#ffe600] border-2 border-[#0a0a0c] shadow-[3px_3px_0px_0px_#0a0a0c] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
        <span className="font-serif font-black text-xl text-[#0a0a0c]">
          R
        </span>
      </div>
      <div className="flex flex-col">
        <span className="font-serif font-extrabold text-xl text-white tracking-wider leading-none group-hover:text-[#ffe600] transition-colors">
          ROSHNI
        </span>
        <span className="text-[10px] tracking-widest text-[#ffe600] uppercase font-bold leading-tight">
          Graphic Designer & Dev
        </span>
      </div>
    </a>
  );
};

export default NavbarLogo;
