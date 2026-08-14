import gsap from "gsap";

export const createInfiniteMarquee = (trackRef, direction = "left", speed = 40) => {
  if (!trackRef || !trackRef.current) return;

  const track = trackRef.current;
  const items = Array.from(track.children);
  if (!items.length) return;

  // Calculate width of one set of items
  const totalWidth = items.reduce((acc, item) => acc + item.offsetWidth, 0) / 2;

  const dirMultiplier = direction === "left" ? -1 : 1;

  // Infinite seamless horizontal movement
  const tween = gsap.to(track, {
    x: dirMultiplier * totalWidth,
    duration: speed,
    ease: "none",
    repeat: -1,
    modifiers: {
      x: gsap.utils.unitize((x) => {
        const val = parseFloat(x);
        return dirMultiplier === -1
          ? val % totalWidth
          : (val % totalWidth) - totalWidth;
      }),
    },
  });

  return tween;
};

export const animateModalOpen = (modalRef, contentRef) => {
  if (!modalRef.current || !contentRef.current) return;

  const tl = gsap.timeline();
  tl.fromTo(
    modalRef.current,
    { opacity: 0, backdropFilter: "blur(0px)" },
    { opacity: 1, backdropFilter: "blur(16px)", duration: 0.3 }
  ).fromTo(
    contentRef.current,
    { scale: 0.85, opacity: 0, y: 20 },
    { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.4)" },
    "-=0.15"
  );
  return tl;
};
