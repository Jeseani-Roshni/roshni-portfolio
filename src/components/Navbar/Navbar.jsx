import React, { useState, useEffect } from "react";
import NavbarLogo from "./NavbarLogo";
import NavLinks from "./NavLinks";
import MobileMenuButton from "./MobileMenuButton";
import MobileMenu from "./MobileMenu";
import MagneticButton from "../UI/MagneticButton";
import "./Navbar.css";

export const Navbar = () => {
  const [activeSection, setActiveSection] = useState("hero");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Section intersection detection
      const sections = ["hero", "about", "education", "experience", "award", "portfolio", "contact"];
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "navbar-blur py-3 border-b border-slate-800/80 shadow-lg shadow-black/50"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <NavbarLogo />

          {/* Desktop Links */}
          <nav className="hidden md:block">
            <NavLinks activeSection={activeSection} onItemClick={handleNavClick} />
          </nav>

          {/* Action CTA */}
          <div className="hidden md:flex items-center gap-4">
            <MagneticButton>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "contact")}
                className="px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-wider bg-[#ffe600] text-[#0a0a0c] border-2 border-black shadow-[3px_3px_0px_0px_#0a0a0c] hover:translate-x-0.5 hover:translate-y-0.5 transition-all duration-300"
              >
                Hire Me ✦
              </a>
            </MagneticButton>
          </div>

          {/* Mobile Menu Button */}
          <MobileMenuButton
            isOpen={mobileMenuOpen}
            toggleMenu={() => setMobileMenuOpen((prev) => !prev)}
          />
        </div>
      </div>

      {/* Mobile Drawer */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        activeSection={activeSection}
        onItemClick={handleNavClick}
      />
    </header>
  );
};

export default Navbar;
