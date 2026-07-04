"use client";

import { useRef, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, RoundedBox, Environment, Float, Text3D, Center } from "@react-three/drei";
import SectionHeading from "@/components/ui/SectionHeading";

if (typeof window !== "undefined") {
  const originalWarn = console.warn;
  console.warn = (...args) => {
    if (typeof args[0] === "string" && args[0].includes("THREE.Clock: This module has been deprecated")) return;
    originalWarn(...args);
  };
}
import { motion } from "framer-motion";

function DeviceMockup() {
  const group = useRef();
  
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    group.current.rotation.y = Math.sin(t / 4) * 0.5;
    group.current.position.y = Math.sin(t / 2) * 0.2;
  });

  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        {/* Main Body */}
        <RoundedBox args={[4, 6, 0.4]} radius={0.2} smoothness={4} position={[0, 0, 0]}>
          <meshStandardMaterial color="#0F1117" metalness={0.8} roughness={0.2} />
        </RoundedBox>
        
        {/* Screen */}
        <RoundedBox args={[3.6, 5.6, 0.41]} radius={0.1} smoothness={4} position={[0, 0, 0.05]}>
          <meshStandardMaterial color="#050505" metalness={0.9} roughness={0.1} />
        </RoundedBox>
        
        {/* UI Elements (Floating) */}
        <group position={[0, 0, 0.4]}>
          {/* Header */}
          <mesh position={[0, 2.2, 0]}>
            <planeGeometry args={[3.2, 0.4]} />
            <meshStandardMaterial color="#1A1D27" />
          </mesh>
          
          {/* Content Block 1 */}
          <mesh position={[0, 1.2, 0.1]}>
            <planeGeometry args={[3.2, 1.2]} />
            <meshStandardMaterial color="#5BD4A4" transparent opacity={0.8} />
          </mesh>
          
          {/* Content Block 2 */}
          <mesh position={[-0.8, -0.4, 0.2]}>
            <planeGeometry args={[1.4, 1.6]} />
            <meshStandardMaterial color="#3EFFA8" transparent opacity={0.9} />
          </mesh>
          
          {/* Content Block 3 */}
          <mesh position={[0.8, -0.4, 0.3]}>
            <planeGeometry args={[1.4, 1.6]} />
            <meshStandardMaterial color="#FF6B6B" transparent opacity={0.9} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

export default function SandboxSection() {
  return (
    <section id="sandbox" className="relative py-24 md:py-32 bg-graphite overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading 
          title="The Sandbox" 
          subtitle="Interact with our 3D spatial interface. Drag to rotate the exploded isometric mockup."
          align="center"
        />
        
        <div className="w-full h-[60vh] md:h-[70vh] rounded-3xl overflow-hidden border border-white/10 bg-void-black/50 backdrop-blur-sm mt-12 relative cursor-grab active:cursor-grabbing">
          {/* UI Overlay */}
          <div className="absolute top-6 left-6 z-10 flex gap-4 pointer-events-none">
            <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-symbinx-mint animate-pulse" />
              <span className="text-xs font-mono font-medium text-polar-white">WebGL Active</span>
            </div>
          </div>
          
          <Canvas 
            camera={{ position: [0, 0, 10], fov: 45 }}
            gl={{ antialias: false, powerPreference: "high-performance" }}
            dpr={[1, 1.5]}
          >
            <Suspense fallback={null}>
              <ambientLight intensity={0.5} />
              <directionalLight position={[10, 10, 10]} intensity={1.5} />
              <pointLight position={[-10, -10, -10]} intensity={0.5} color="#5BD4A4" />
              
              <DeviceMockup />
              
              <OrbitControls 
                enableZoom={false} 
                enablePan={false} 
                autoRotate 
                autoRotateSpeed={0.5}
                maxPolarAngle={Math.PI / 2 + 0.2}
                minPolarAngle={Math.PI / 4}
              />
              <Environment preset="city" />
            </Suspense>
          </Canvas>
        </div>
      </div>
    </section>
  );
}
