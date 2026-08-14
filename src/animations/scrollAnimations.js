import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const animateSection = (sectionRef) => {
  if (!sectionRef || !sectionRef.current) return;

  const elements = sectionRef.current.querySelectorAll(".gsap-reveal");
  if (!elements.length) return;

  gsap.fromTo(
    elements,
    { opacity: 0, y: 40 },
    {
      opacity: 1,
      y: 0,
      duration: 0.9,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    }
  );
};

export const animateStaggerCards = (containerRef, cardSelector = ".gsap-card") => {
  if (!containerRef || !containerRef.current) return;

  const cards = containerRef.current.querySelectorAll(cardSelector);
  if (!cards.length) return;

  gsap.fromTo(
    cards,
    { opacity: 0, y: 50, scale: 0.96 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      stagger: 0.15,
      ease: "back.out(1.2)",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%",
        toggleActions: "play none none reverse",
      },
    }
  );
};
