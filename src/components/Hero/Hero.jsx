import React, { useRef } from "react";
import HeroTitle from "./HeroTitle";
import HeroSubtitle from "./HeroSubtitle";
import HeroDescription from "./HeroDescription";
import HeroImage from "./HeroImage";
import HeroBackground from "./HeroBackground";
import ScrollIndicator from "../UI/ScrollIndicator";
import MagneticButton from "../UI/MagneticButton";
import useGsap from "../../hooks/useGsap";
import { animateHero } from "../../animations/heroAnimations";
import { Sparkles, ArrowRight, Download } from "lucide-react";
import "./Hero.css";

export const Hero = () => {
  const containerRef = useRef(null);

  useGsap(() => {
    animateHero(containerRef);
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen pt-28 pb-16 flex flex-col justify-between overflow-hidden bg-[#161822]"
    >
      {/* 3D Background canvas */}
      <HeroBackground />

      {/* Main Grid Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 my-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Status Badge */}
            <div className="hero-badge inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#ffe600] border-2 border-black text-xs font-black text-[#0a0a0c] shadow-[3px_3px_0px_0px_#0a0a0c]">
              <Sparkles className="w-4 h-4 text-black animate-bounce" />
              <span>Available for Creative Projects & Hiring</span>
            </div>

            <HeroTitle />
            <HeroSubtitle />
            <HeroDescription />

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <MagneticButton className="hero-cta-btn">
                <a
                  href="#portfolio"
                  className="px-7 py-3.5 rounded-full bg-[#ffe600] text-[#0a0a0c] font-black text-sm tracking-wider uppercase flex items-center gap-2 border-2 border-black shadow-[4px_4px_0px_0px_#0a0a0c] hover:translate-x-0.5 hover:translate-y-0.5 transition-all duration-300"
                >
                  Explore Work <ArrowRight className="w-4 h-4 text-black" />
                </a>
              </MagneticButton>

              <MagneticButton className="hero-cta-btn">
                <a
                  href="#contact"
                  className="px-7 py-3.5 rounded-full bg-[#232736] hover:bg-[#2c3144] border-2 border-slate-700 text-white font-bold text-sm tracking-wider flex items-center gap-2 transition-all duration-300"
                >
                  Get In Touch <Download className="w-4 h-4 text-[#ffe600]" />
                </a>
              </MagneticButton>
            </div>
          </div>

          {/* Right Column: Hero Profile 3D Tilt Card */}
          <div className="lg:col-span-5 flex justify-center">
            <HeroImage />
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="relative z-10 text-center mt-8">
        <ScrollIndicator targetId="about" />
      </div>
    </section>
  );
};

export default Hero;
