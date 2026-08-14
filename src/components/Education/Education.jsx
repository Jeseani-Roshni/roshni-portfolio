import React, { useRef } from "react";
import SectionTitle from "../UI/SectionTitle";
import EducationCard from "./EducationCard";
import educationData from "../../data/educationData";
import useGsap from "../../hooks/useGsap";
import { animateStaggerCards } from "../../animations/scrollAnimations";
import "./Education.css";

export const Education = () => {
  const containerRef = useRef(null);

  useGsap(() => {
    animateStaggerCards(containerRef, ".gsap-card");
  }, []);

  return (
    <section
      id="education"
      ref={containerRef}
      className="py-24 bg-[#161822] relative overflow-hidden border-t-2 border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          eyebrow="ACADEMIC BACKGROUND"
          title="Education & Degrees"
          subtitle="Foundational computer applications training combined with advanced software architecture."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {educationData.map((item, index) => (
            <EducationCard
              key={item.id}
              degree={item.degree}
              institution={item.institution}
              period={item.period}
              description={item.description}
              highlights={item.highlights}
              isLatest={index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
