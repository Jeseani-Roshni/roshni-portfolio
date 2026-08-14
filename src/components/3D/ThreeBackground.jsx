import React from "react";
import { Canvas } from "@react-three/fiber";

export const ThreeBackground = ({ children }) => {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1.2} />
        <pointLight position={[-10, -10, -5]} intensity={0.8} color="#ff45ec" />
        {children}
      </Canvas>
    </div>
  );
};

export default ThreeBackground;
