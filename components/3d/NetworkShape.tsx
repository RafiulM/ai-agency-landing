"use client";

import { useRef, useMemo, type ComponentProps } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Points, PointMaterial } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";
import * as THREE from "three";

type NetworkParticlesProps = ComponentProps<typeof Points>;

export function NetworkParticles(props: NetworkParticlesProps) {
  const ref = useRef<THREE.Points>(null!);
  
  // Generate random points in a sphere - cached to prevent re-calculation on re-renders
  const sphere = useMemo(() => {
    const data = new Float32Array(3000 * 3); // Explicitly size the array (3000 points * 3 coords)
    return random.inSphere(data, { radius: 1.5 }) as Float32Array;
  }, []);

  useFrame((state, delta) => {
    if (ref.current) {
      // Throttled rotation for performance
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#06b6d4"
          size={0.005}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.8}
        />
      </Points>
    </group>
  );
}

export function GlowingCore() {
  const meshRef = useRef<THREE.Mesh>(null!);
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
        meshRef.current.rotation.y = t * 0.2;
        meshRef.current.rotation.z = t * 0.1;
        // Smoother pulse effect
        const scale = 1 + Math.sin(t * 1.5) * 0.05;
        meshRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        {/* Inner Wireframe Core */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1, 2]} />
        <meshBasicMaterial color="#06b6d4" wireframe transparent opacity={0.2} />
      </mesh>
      
      {/* Outer Glow Shell - simulated with simple transparent mesh for performance */}
       <mesh scale={[1.2, 1.2, 1.2]}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#06b6d4" wireframe transparent opacity={0.03} side={THREE.DoubleSide} />
      </mesh>
    </Float>
  );
}
