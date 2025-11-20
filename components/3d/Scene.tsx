"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, Stars } from "@react-three/drei";
import { Suspense } from "react";
import { NetworkParticles, GlowingCore } from "./NetworkShape";

export function Scene() {
  return (
    <div className="absolute inset-0 w-full h-full -z-0 opacity-60">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 60 }}
        dpr={[1, 2]} // Optimization for high DPI screens
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
           {/* Lighting */}
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#06b6d4" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#f97316" />
          
          {/* Objects */}
          <GlowingCore />
          <NetworkParticles />
          
          {/* Environment */}
          <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
          <Environment preset="city" />
          
          {/* Controls - disabled zoom to keep layout intact */}
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
        </Suspense>
      </Canvas>
      
      {/* Overlay gradient to blend 3D with bottom section */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none"></div>
    </div>
  );
}
