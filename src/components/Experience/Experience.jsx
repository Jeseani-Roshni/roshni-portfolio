import React, { useRef } from "react";
import SectionTitle from "../UI/SectionTitle";
import ExperienceCard from "./ExperienceCard";
import experienceData from "../../data/experienceData";
import useGsap from "../../hooks/useGsap";
import { animateStaggerCards } from "../../animations/scrollAnimations";
import "./Experience.css";

export const Experience = () => {
  const containerRef = useRef(null);

  useGsap(() => {
    animateStaggerCards(containerRef, ".gsap-card");
  }, []);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="py-24 bg-[#161822] relative overflow-hidden border-t-2 border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          eyebrow="CAREER JOURNEY"
          title="Work Experience"
          subtitle="2 years of dedicated visual graphic design at Bharati Vidyapeeth alongside freelance UI/UX projects."
        />

        <div className="space-y-6 mt-12">
          {experienceData.map((item) => (
            <ExperienceCard
  key={item.id}
  role={item.role}
  organization={item.organization}
  duration={item.duration}
  description={item.description}
  skills={item.skills}
  images={item.images}
/>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
