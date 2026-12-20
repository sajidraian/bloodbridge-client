"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function BloodDrop({ reducedMotion }: { reducedMotion: boolean }) {
  const dropRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    const points = [
      new THREE.Vector2(0, -1.28),
      new THREE.Vector2(0.22, -1.25),
      new THREE.Vector2(0.43, -1.12),
      new THREE.Vector2(0.59, -0.88),
      new THREE.Vector2(0.66, -0.55),
      new THREE.Vector2(0.61, -0.18),
      new THREE.Vector2(0.48, 0.2),
      new THREE.Vector2(0.3, 0.62),
      new THREE.Vector2(0.12, 1.02),
      new THREE.Vector2(0, 1.32),
    ];

    return new THREE.LatheGeometry(points, 96);
  }, []);

  useFrame((state, delta) => {
    if (!dropRef.current || reducedMotion) return;

    const time = state.clock.elapsedTime;
    dropRef.current.rotation.y += delta * 0.24;
    dropRef.current.rotation.x = Math.sin(time * 0.42) * 0.045;
    dropRef.current.rotation.z = Math.sin(time * 0.32) * 0.035;

    const breathing = 1 + Math.sin(time * 1.1) * 0.012;
    dropRef.current.scale.set(breathing, breathing, breathing);
  });

  return (
    <mesh ref={dropRef} geometry={geometry} castShadow>
      <meshPhysicalMaterial
        color="#c51f35"
        roughness={0.2}
        metalness={0.025}
        clearcoat={1}
        clearcoatRoughness={0.12}
        emissive="#4a0714"
        emissiveIntensity={0.12}
      />
    </mesh>
  );
}

function OrbitRings({ reducedMotion }: { reducedMotion: boolean }) {
  const orbitRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!orbitRef.current || reducedMotion) return;
    orbitRef.current.rotation.y += delta * 0.055;
    orbitRef.current.rotation.z += delta * 0.025;
  });

  return (
    <group ref={orbitRef} rotation={[0.82, 0.15, -0.35]}>
      <mesh>
        <torusGeometry args={[1.55, 0.008, 10, 160]} />
        <meshBasicMaterial color="#d65a68" transparent opacity={0.34} />
      </mesh>
      <mesh rotation={[0.6, 0.25, 0.1]}>
        <torusGeometry args={[1.38, 0.006, 10, 160]} />
        <meshBasicMaterial color="#e9a1a8" transparent opacity={0.32} />
      </mesh>
      <mesh rotation={[1.1, 0.3, 0.5]}>
        <torusGeometry args={[1.72, 0.004, 8, 160]} />
        <meshBasicMaterial color="#d65a68" transparent opacity={0.17} />
      </mesh>

      <mesh position={[1.55, 0, 0]}>
        <sphereGeometry args={[0.045, 20, 20]} />
        <meshBasicMaterial color="#e17883" />
      </mesh>
      <mesh position={[-1.38, 0, 0]}>
        <sphereGeometry args={[0.032, 16, 16]} />
        <meshBasicMaterial color="#f0b4ba" />
      </mesh>
    </group>
  );
}

function SceneContent({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <>
      <ambientLight intensity={1.15} />
      <directionalLight position={[4, 5, 5]} intensity={2.15} />
      <pointLight position={[-3.5, 2.5, 3]} intensity={7} color="#ff8b9a" />
      <pointLight position={[3, -2, -2]} intensity={4} color="#ffffff" />

      <OrbitRings reducedMotion={reducedMotion} />

      <Float
        speed={reducedMotion ? 0 : 1.15}
        rotationIntensity={reducedMotion ? 0 : 0.12}
        floatIntensity={reducedMotion ? 0 : 0.28}
      >
        <BloodDrop reducedMotion={reducedMotion} />
      </Float>

      <Sparkles
        count={42}
        scale={[4.1, 4.1, 2.2]}
        size={2.1}
        speed={reducedMotion ? 0 : 0.22}
        opacity={0.42}
        color="#e88b96"
      />
      <Sparkles
        count={16}
        scale={[3.1, 3.1, 1.8]}
        size={3}
        speed={reducedMotion ? 0 : 0.12}
        opacity={0.2}
        color="#ffffff"
      />
    </>
  );
}

export default function BloodDropScene() {
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mediaQuery.matches);

    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  return (
    <div
      className="h-[360px] w-full sm:h-[460px] lg:h-[560px] xl:h-[620px]"
      aria-label="An animated three-dimensional blood drop floating among soft orbital rings and particles"
      role="img"
    >
      <Canvas
        camera={{ position: [0, 0, 5.35], fov: 39 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={reducedMotion ? "demand" : "always"}
      >
        <SceneContent reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
