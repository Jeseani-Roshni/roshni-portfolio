import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";

export const FloatingShapes = ({ mousePos }) => {
  const mesh1 = useRef();
  const mesh2 = useRef();
  const mesh3 = useRef();

  useFrame((state, delta) => {
    if (mesh1.current) {
      mesh1.current.rotation.x += delta * 0.3;
      mesh1.current.rotation.y += delta * 0.4;
      mesh1.current.position.x = (mousePos.x || 0) * 0.5 - 2;
      mesh1.current.position.y = (mousePos.y || 0) * 0.5 + 1.2;
    }
    if (mesh2.current) {
      mesh2.current.rotation.x -= delta * 0.2;
      mesh2.current.rotation.z += delta * 0.3;
      mesh2.current.position.x = (mousePos.x || 0) * -0.4 + 2.5;
      mesh2.current.position.y = (mousePos.y || 0) * -0.4 - 1.2;
    }
    if (mesh3.current) {
      mesh3.current.rotation.y += delta * 0.5;
      mesh3.current.position.x = (mousePos.x || 0) * 0.3;
    }
  });

  return (
    <group>
      {/* Glossy Icosahedron */}
      <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
        <mesh ref={mesh1} position={[-2, 1.2, 0]} scale={1.2}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#45f3ff"
            metalness={0.8}
            roughness={0.2}
            wireframe
          />
        </mesh>
      </Float>

      {/* Torus Ring */}
      <Float speed={2.5} rotationIntensity={2} floatIntensity={1.5}>
        <mesh ref={mesh2} position={[2.5, -1.2, -1]} scale={1.1}>
          <torusGeometry args={[1.2, 0.35, 16, 100]} />
          <meshStandardMaterial
            color="#ff45ec"
            metalness={0.9}
            roughness={0.1}
            wireframe
          />
        </mesh>
      </Float>

      {/* Octahedron */}
      <Float speed={1.8} rotationIntensity={1} floatIntensity={1.8}>
        <mesh ref={mesh3} position={[0, -2, -2]} scale={0.9}>
          <octahedronGeometry args={[1.5, 0]} />
          <meshStandardMaterial
            color="#00ff87"
            metalness={0.7}
            roughness={0.3}
            wireframe
          />
        </mesh>
      </Float>
    </group>
  );
};

export default FloatingShapes;
