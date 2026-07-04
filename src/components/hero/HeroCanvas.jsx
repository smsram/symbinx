"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Environment, Stars } from "@react-three/drei";
import { useRef, Suspense } from "react";
import { motion } from "framer-motion";

if (typeof window !== "undefined") {
  const originalWarn = console.warn;
  console.warn = (...args) => {
    if (typeof args[0] === "string" && args[0].includes("THREE.Clock: This module has been deprecated")) return;
    originalWarn(...args);
  };
}

function FloatingShape({ position, scale, speed, distort, radius, color }) {
  const mesh = useRef();
  
  useFrame((state) => {
    const time = state.clock.elapsedTime;
    mesh.current.rotation.x = time * 0.1 * speed;
    mesh.current.rotation.y = time * 0.15 * speed;
  });

  return (
    <Float speed={speed * 1.5} rotationIntensity={1.5} floatIntensity={2}>
      <mesh ref={mesh} position={position} scale={scale}>
        <icosahedronGeometry args={[radius, 4]} />
        <MeshDistortMaterial
          color={color}
          envMapIntensity={0.8}
          clearcoat={1}
          clearcoatRoughness={0.1}
          metalness={0.8}
          roughness={0.2}
          distort={distort}
          speed={speed * 2}
        />
      </mesh>
    </Float>
  );
}

function Scene() {
  const { viewport } = useThree();
  const isMobile = viewport.width < 5;
  const s = isMobile ? 0.6 : 1; // Scale factor for small devices

  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#5BD4A4" />
      
      <Stars radius={100} depth={50} count={isMobile ? 1500 : 3000} factor={4} saturation={0} fade speed={1} />

      {/* Center prominent shape */}
      <FloatingShape 
        position={[0, 0, 0]} 
        scale={1.5 * s} 
        speed={1} 
        distort={0.4} 
        radius={1.2} 
        color="#1B4D3E" 
      />
      
      {/* Accent shapes */}
      <FloatingShape 
        position={[-4 * s, 2 * s, -2]} 
        scale={0.8 * s} 
        speed={1.5} 
        distort={0.6} 
        radius={1} 
        color="#5BD4A4" 
      />
      <FloatingShape 
        position={[4 * s, -2 * s, -3]} 
        scale={1.2 * s} 
        speed={1.2} 
        distort={0.5} 
        radius={0.8} 
        color="#0F1117" 
      />
      <FloatingShape 
        position={[3 * s, 3 * s, -4]} 
        scale={0.6 * s} 
        speed={2} 
        distort={0.7} 
        radius={0.7} 
        color="#3EFFA8" 
      />
      
      <Environment preset="city" />
    </>
  );
}
import { Suspense } from "react";

export default function HeroCanvas() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2, delay: 0.2 }}
      className="absolute inset-0 w-full h-full z-0"
    >
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 1.5]}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </motion.div>
  );
}
