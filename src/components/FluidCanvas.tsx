import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere, Environment } from '@react-three/drei';
import * as THREE from 'three';

const AnimatedLiquid = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.1;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.15;
    }
  });

  return (
    <Sphere ref={meshRef} args={[1, 64, 64]} scale={2.5}>
      <MeshDistortMaterial
        color="#2a0a4a"
        attach="material"
        distort={0.4} // Amount of distortion
        speed={1.5} // Speed of liquid movement
        roughness={0.2}
        metalness={0.8}
        wireframe={true}
      />
    </Sphere>
  );
};

// Second background element for depth
const FloatingOrbs = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(clock.getElapsedTime() * 0.5) * 0.5;
    }
  });

  return (
    <group ref={groupRef} position={[2, -1, -2]}>
      <Sphere args={[0.5, 32, 32]}>
        <MeshDistortMaterial color="#6366f1" distort={0.5} speed={2} roughness={0} metalness={1} />
      </Sphere>
    </group>
  );
}

const FluidCanvas = () => {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} color="#a855f7" />
      <spotLight position={[-10, -10, -5]} intensity={1} color="#6366f1" />
      <AnimatedLiquid />
      <FloatingOrbs />
      <Environment preset="city" />
    </Canvas>
  );
};

export default FluidCanvas;
