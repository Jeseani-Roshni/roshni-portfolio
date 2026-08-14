import React from "react";
import ThreeBackground from "./ThreeBackground";
import FloatingShapes from "./FloatingShapes";
import ParticleBackground from "./ParticleBackground";
import useMousePosition from "../../hooks/useMousePosition";

export const HeroScene = () => {
  const mousePos = useMousePosition();

  return (
    <ThreeBackground>
      <ParticleBackground count={450} />
      <FloatingShapes mousePos={mousePos} />
    </ThreeBackground>
  );
};

export default HeroScene;
