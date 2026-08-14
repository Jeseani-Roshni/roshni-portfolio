import React, { useRef, useState } from "react";
import SectionTitle from "../UI/SectionTitle";
import AwardImage from "./AwardImage";
import AwardDetails from "./AwardDetails";
import ImageViewer from "../Portfolio/ImageViewer";
import awardImg from "../../assets/images/awards/award-certificate.jpg";
import useGsap from "../../hooks/useGsap";
import { animateSection } from "../../animations/scrollAnimations";
import "./Award.css";

export const AwardSection = () => {
  const sectionRef = useRef(null);
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  useGsap(() => {
    animateSection(sectionRef);
  }, []);

  const awardData = [
    {
      id: 1,
      title: "Award Certificate of Excellence",
      category: "Honor & Award",
      image: awardImg,
      description: "Certificate of excellence awarded for outstanding graphic design and creative innovation.",
    },
  ];

  return (
    <section
      id="award"
      ref={sectionRef}
      className="py-24 bg-[#161822] relative overflow-hidden border-t-2 border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          eyebrow="ACCOMPLISHMENTS"
          title="Awards & Recognition"
          subtitle="Celebrating artistic achievements and technical milestones in visual graphic design."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-12">
          <div className="lg:col-span-6">
            <AwardImage onZoomClick={() => setIsViewerOpen(true)} />
          </div>
          <div className="lg:col-span-6">
            <AwardDetails />
          </div>
        </div>
      </div>

      {/* Lightbox preview */}
      <ImageViewer
        isOpen={isViewerOpen}
        selectedImage={awardData[0]}
        images={awardData}
        currentIndex={0}
        onClose={() => setIsViewerOpen(false)}
        onNext={() => {}}
        onPrevious={() => {}}
      />
    </section>
  );
};

export default AwardSection;
