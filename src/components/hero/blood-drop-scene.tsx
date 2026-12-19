"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
Float,
ContactShadows,
Sparkles,
} from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function BloodDrop() {
const dropRef = useRef<THREE.Mesh>(null);

const points = [
new THREE.Vector2(0, -1.25),
new THREE.Vector2(0.35, -1.2),
new THREE.Vector2(0.58, -0.95),
new THREE.Vector2(0.68, -0.55),
new THREE.Vector2(0.62, -0.15),
new THREE.Vector2(0.45, 0.3),
new THREE.Vector2(0.25, 0.7),
new THREE.Vector2(0.08, 1.1),
new THREE.Vector2(0, 1.3),
];

const geometry = new THREE.LatheGeometry(points, 64);

useFrame((state, delta) => {
if (!dropRef.current) return;

dropRef.current.rotation.y += delta * 0.35;
dropRef.current.rotation.z =
  Math.sin(state.clock.elapsedTime * 0.5) * 0.06;

});

return (
<mesh ref={dropRef} geometry={geometry} castShadow receiveShadow>
<meshPhysicalMaterial
     color="#dc2626"
     roughness={0.16}
     metalness={0.05}
     clearcoat={1}
     clearcoatRoughness={0.08}
     emissive="#450a0a"
     emissiveIntensity={0.18}
   />
</mesh>
);
}

function SceneContent() {
return (
<>
<ambientLight intensity={1.4} />

  <directionalLight
    position={[4, 5, 5]}
    intensity={3}
    castShadow
  />

  <pointLight
    position={[-4, 2, 3]}
    intensity={35}
    color="#ff8a8a"
  />

  <pointLight
    position={[3, -2, -3]}
    intensity={20}
    color="#ffffff"
  />

  <Float
    speed={2}
    rotationIntensity={0.25}
    floatIntensity={0.65}
  >
    <BloodDrop />
  </Float>

  <Sparkles
    count={35}
    scale={4}
    size={2}
    speed={0.4}
    opacity={0.55}
    color="#f87171"
  />

  <ContactShadows
    position={[0, -1.55, 0]}
    opacity={0.35}
    scale={4}
    blur={2.5}
    far={4}
  />
</>

);
}

export default function BloodDropScene() {
return (
<div className="h-[360px] w-full sm:h-[440px] lg:h-[540px]">
<Canvas
camera={{ position: [0, 0, 5], fov: 40 }}
dpr={[1, 1.5]}
gl={{ antialias: true, alpha: true }}
shadows
>
<SceneContent />
</Canvas>
</div>
);
}