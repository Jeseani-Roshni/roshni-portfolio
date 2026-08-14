import React, { useState, useRef } from "react";
import SectionTitle from "../UI/SectionTitle";
import PortfolioRow from "./PortfolioRow";
import ImageViewer from "./ImageViewer";
import portfolioData from "../../data/portfolioData";
import useGsap from "../../hooks/useGsap";
import { animateSection } from "../../animations/scrollAnimations";
import "./Portfolio.css";

export const Portfolio = () => {
  const sectionRef = useRef(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useGsap(() => {
    animateSection(sectionRef);
  }, []);

  // Split portfolio data into two infinite marquee rows
  const mid = Math.ceil(portfolioData.length / 2);
  const rowOne = portfolioData.slice(0, mid);
  const rowTwo = portfolioData.slice(mid);

  const handleCardClick = (item) => {
    const index = portfolioData.findIndex((p) => p.id === item.id);
    setSelectedImage(item);
    setSelectedIndex(index !== -1 ? index : 0);
  };

  const handleNext = () => {
    const nextIdx = (selectedIndex + 1) % portfolioData.length;
    setSelectedIndex(nextIdx);
    setSelectedImage(portfolioData[nextIdx]);
  };

  const handlePrevious = () => {
    const prevIdx = (selectedIndex - 1 + portfolioData.length) % portfolioData.length;
    setSelectedIndex(prevIdx);
    setSelectedImage(portfolioData[prevIdx]);
  };

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="py-24 bg-[#161822] relative overflow-hidden border-t-2 border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-8">
        <SectionTitle
          eyebrow="CREATIVE SHOWCASE"
          title="Graphic Design Portfolio"
          subtitle="An interactive showcase of brand identity design, poster artwork, UI mockups, and digital media."
        />
      </div>

      {/* Two Infinite GSAP Marquee Rows */}
      <div className="space-y-6 portfolio-mask">
        {/* Row 1: Leftward infinite marquee */}
        <PortfolioRow
          items={rowOne.length ? rowOne : portfolioData}
          direction="left"
          onCardClick={handleCardClick}
        />

        {/* Row 2: Rightward infinite marquee */}
        <PortfolioRow
          items={rowTwo.length ? rowTwo : portfolioData}
          direction="right"
          onCardClick={handleCardClick}
        />
      </div>

      {/* Modal Image Viewer Lightbox */}
      <ImageViewer
        isOpen={Boolean(selectedImage)}
        selectedImage={selectedImage}
        images={portfolioData}
        currentIndex={selectedIndex}
        onClose={() => setSelectedImage(null)}
        onNext={handleNext}
        onPrevious={handlePrevious}
      />
    </section>
  );
};

export default Portfolio;
