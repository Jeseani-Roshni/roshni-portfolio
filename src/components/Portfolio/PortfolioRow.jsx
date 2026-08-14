import React, { useRef, useEffect } from "react";
import PortfolioCard from "./PortfolioCard";
import { createInfiniteMarquee } from "../../animations/portfolioAnimations";

export const PortfolioRow = ({ items, direction = "left", onCardClick }) => {
  const trackRef = useRef(null);
  const tweenRef = useRef(null);

  // Duplicate items twice to ensure seamless infinite looping marquee
  const duplicatedItems = [...items, ...items, ...items];

  useEffect(() => {
    const tween = createInfiniteMarquee(trackRef, direction, 35);
    tweenRef.current = tween;

    return () => {
      if (tween) tween.kill();
    };
  }, [direction, items]);

  const handleMouseEnter = () => {
    if (tweenRef.current) tweenRef.current.pause();
  };

  const handleMouseLeave = () => {
    if (tweenRef.current) tweenRef.current.resume();
  };

  return (
    <div
      className="overflow-hidden py-4 w-full cursor-grab active:cursor-grabbing select-none"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        ref={trackRef}
        className="flex gap-6 w-max"
      >
        {duplicatedItems.map((item, index) => (
          <PortfolioCard
            key={`${item.id}-${index}`}
            item={item}
            onClick={onCardClick}
          />
        ))}
      </div>
    </div>
  );
};

export default PortfolioRow;
