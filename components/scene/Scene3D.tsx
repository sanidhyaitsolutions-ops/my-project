"use client";

import { Suspense, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { Mesh } from "three";
import FloatingObject from "./FloatingObject";
import CanvasErrorBoundary from "./CanvasErrorBoundary";
import { sceneKeyframes } from "@/lib/sceneKeyframes";

function PointerParallax() {
  const { camera } = useThree();
  const target = { x: 0, y: 0 };

  useFrame((state) => {
    target.x = state.pointer.x * 0.35;
    target.y = state.pointer.y * 0.2;
    camera.position.x += (target.x - camera.position.x) * 0.04;
    camera.position.y += (target.y - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export default function Scene3D({
  meshRef,
}: {
  meshRef: RefObject<Mesh>;
}) {
  const hero = sceneKeyframes[0];

  return (
    <div className="fixed inset-0 -z-10" aria-hidden="true">
      <CanvasErrorBoundary>
        <Canvas camera={{ position: [0, 0, 6], fov: 40 }}>
          <color attach="background" args={["#0a0a0b"]} />
          <ambientLight intensity={0.6} />
          <directionalLight position={[3, 4, 5]} intensity={1.6} />
          <directionalLight position={[-4, -2, -3]} intensity={0.5} color="#5b8cff" />
          <pointLight position={[0, 2, 4]} intensity={0.6} color="#ffffff" />
          <Suspense fallback={null}>
            <FloatingObject
              ref={meshRef}
              initialPosition={hero.position}
              initialColor={hero.color}
            />
          </Suspense>
          <PointerParallax />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
