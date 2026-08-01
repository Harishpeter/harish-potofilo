import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Icosahedron, MeshTransmissionMaterial, Sphere, Box, Torus, Float } from '@react-three/drei';
import * as THREE from 'three';

const FloatingObjects = () => {
  const group = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (group.current) {
      // Subtle overall rotation
      group.current.rotation.y = Math.sin(time * 0.1) * 0.1;
      group.current.rotation.x = Math.cos(time * 0.1) * 0.1;
      
      // Mouse interaction parallax
      const mouseX = (state.pointer.x * Math.PI) / 10;
      const mouseY = (state.pointer.y * Math.PI) / 10;
      group.current.rotation.y += (mouseX - group.current.rotation.y) * 0.05;
      group.current.rotation.x += (-mouseY - group.current.rotation.x) * 0.05;
    }
  });

  return (
    <group ref={group}>
      {/* Central Glass Sphere / Hologram Placeholder */}
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <Sphere args={[2, 64, 64]} position={[0, 0, -5]}>
          <MeshTransmissionMaterial
            backside
            samples={4}
            thickness={2}
            chromaticAberration={0.5}
            anisotropy={0.3}
            distortion={0.5}
            distortionScale={0.5}
            temporalDistortion={0.1}
            color="#7B61FF"
            transmission={1}
            roughness={0.1}
          />
        </Sphere>
      </Float>

      {/* Neon Spheres */}
      <Float speed={1.5} rotationIntensity={2} floatIntensity={3}>
        <Sphere args={[0.5, 32, 32]} position={[-4, 2, -3]}>
          <meshStandardMaterial color="#00E5FF" emissive="#00E5FF" emissiveIntensity={2} toneMapped={false} />
        </Sphere>
      </Float>
      
      <Float speed={3} rotationIntensity={1.5} floatIntensity={2}>
        <Sphere args={[0.3, 32, 32]} position={[5, -2, -6]}>
          <meshStandardMaterial color="#FF4ECD" emissive="#FF4ECD" emissiveIntensity={2} toneMapped={false} />
        </Sphere>
      </Float>

      {/* Glass Cubes */}
      <Float speed={2} rotationIntensity={3} floatIntensity={1.5}>
        <Box args={[1.5, 1.5, 1.5]} position={[6, 3, -8]}>
          <MeshTransmissionMaterial
            backside
            samples={3}
            thickness={1}
            chromaticAberration={1}
            color="#ffffff"
            transmission={0.9}
            roughness={0}
          />
        </Box>
      </Float>

      {/* Wireframe Geometry */}
      <Float speed={1} rotationIntensity={4} floatIntensity={2}>
        <Icosahedron args={[1.2, 0]} position={[-5, -3, -4]}>
          <meshBasicMaterial color="#8A2BE2" wireframe />
        </Icosahedron>
      </Float>

      {/* Holographic Ring */}
      <Float speed={2.5} rotationIntensity={3} floatIntensity={1}>
        <Torus args={[3, 0.05, 16, 100]} position={[0, 0, -10]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#00E5FF" emissive="#00E5FF" emissiveIntensity={1.5} transparent opacity={0.6} />
        </Torus>
      </Float>
      <Float speed={2} rotationIntensity={2} floatIntensity={1}>
        <Torus args={[4, 0.02, 16, 100]} position={[0, 0, -12]} rotation={[Math.PI / 2.2, 0.1, 0]}>
          <meshStandardMaterial color="#FF4ECD" emissive="#FF4ECD" emissiveIntensity={1} transparent opacity={0.4} />
        </Torus>
      </Float>
    </group>
  );
};

export default FloatingObjects;
