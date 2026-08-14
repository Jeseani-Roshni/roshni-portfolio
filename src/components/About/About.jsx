import React, { useRef } from "react";
import SectionTitle from "../UI/SectionTitle";
import AboutText from "./AboutText";
import AboutVisual from "./AboutVisual";
import useGsap from "../../hooks/useGsap";
import { animateSection } from "../../animations/scrollAnimations";
import "./About.css";

export const About = () => {
  const sectionRef = useRef(null);

  useGsap(() => {
    animateSection(sectionRef);
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 bg-[#0b0c10] relative overflow-hidden border-t border-slate-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          eyebrow="GET TO KNOW ME"
          title="About Roshni"
          // subtitle="A passionate synthesis of design excellence and software development expertise."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-12">
          <div className="lg:col-span-7">
            <AboutText />
          </div>
          <div className="lg:col-span-5">
            <AboutVisual />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
