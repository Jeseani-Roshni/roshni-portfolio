import gsap from "gsap";

export const animateHero = (containerRef) => {
  if (!containerRef || !containerRef.current) return;

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  tl.fromTo(
    containerRef.current.querySelectorAll(".hero-badge"),
    { opacity: 0, y: -20, scale: 0.9 },
    { opacity: 1, y: 0, scale: 1, duration: 0.8, delay: 0.3 }
  )
    .fromTo(
      containerRef.current.querySelectorAll(".hero-title-word"),
      { opacity: 0, y: 50, rotateX: -30 },
      { opacity: 1, y: 0, rotateX: 0, duration: 1, stagger: 0.15 },
      "-=0.4"
    )
    .fromTo(
      containerRef.current.querySelectorAll(".hero-subtitle"),
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8 },
      "-=0.5"
    )
    .fromTo(
      containerRef.current.querySelectorAll(".hero-description"),
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8 },
      "-=0.6"
    )
    .fromTo(
      containerRef.current.querySelectorAll(".hero-cta-btn"),
      { opacity: 0, scale: 0.85, y: 20 },
      { opacity: 1, scale: 1, y: 0, duration: 0.8, stagger: 0.15 },
      "-=0.5"
    )
    .fromTo(
      containerRef.current.querySelectorAll(".hero-image-wrap"),
      { opacity: 0, scale: 0.9, rotateY: 15 },
      { opacity: 1, scale: 1, rotateY: 0, duration: 1.2, ease: "power4.out" },
      "-=0.9"
    );

  return tl;
};
