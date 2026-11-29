import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const PARTICLE_COUNT = 500;

function createParticlePositions(count) {
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < arr.length; i++) {
    arr[i] = (Math.random() - 0.5) * 60;
  }
  return arr;
}

function AmbientParticles({ reducedMotion }) {
  const pointsRef = useRef(null);
  const positions = useMemo(() => createParticlePositions(PARTICLE_COUNT), []);

  useFrame((_, delta) => {
    if (!reducedMotion && pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.01;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#f8d49a"
        size={0.09}
        sizeAttenuation
        depthWrite={false}
        opacity={0.22}
      />
    </Points>
  );
}

export default function ThreeBackground() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#17161e]"
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={reducedMotion ? "demand" : "always"}
        camera={{ position: [0, 0, 14], fov: 60 }}
        gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
      >
        <AmbientParticles reducedMotion={reducedMotion} />
      </Canvas>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_28%,rgba(166,85,85,0.08),transparent_42%),radial-gradient(circle_at_78%_48%,rgba(248,212,154,0.06),transparent_45%)]" />
    </div>
  );
}
