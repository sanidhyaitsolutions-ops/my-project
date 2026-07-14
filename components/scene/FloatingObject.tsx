"use client";

import { forwardRef } from "react";
import { MeshDistortMaterial, Icosahedron } from "@react-three/drei";
import type { Mesh } from "three";

type FloatingObjectProps = {
  initialPosition: [number, number];
  initialColor: string;
};

const FloatingObject = forwardRef<Mesh, FloatingObjectProps>(
  ({ initialPosition, initialColor }, ref) => {
    return (
      <Icosahedron
        ref={ref}
        args={[1.4, 8]}
        position={[initialPosition[0], initialPosition[1], 0]}
      >
        <MeshDistortMaterial
          color={initialColor}
          roughness={0.25}
          metalness={0.35}
          distort={0.35}
          speed={1.6}
        />
      </Icosahedron>
    );
  }
);

FloatingObject.displayName = "FloatingObject";

export default FloatingObject;
