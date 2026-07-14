"use client";

import { useRef } from "react";
import type { Mesh } from "three";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import Scene3D from "@/components/scene/Scene3D";
import { SceneMeshContext } from "@/components/scene/sceneMeshContext";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import PinnedSection from "@/components/sections/PinnedSection";
import CTA from "@/components/sections/CTA";

export default function Home() {
  const meshRef = useRef<Mesh>(null);

  return (
    <SceneMeshContext.Provider value={meshRef}>
      <Scene3D meshRef={meshRef} />
      <Navbar />
      <SmoothScrollProvider>
        <main id="top" className="relative z-10">
          <Hero />
          <PinnedSection
            id="design"
            index={1}
            eyebrow="Design"
            title="Every curve, considered."
            description="Machined from a single block of aerospace-grade aluminum, the enclosure disappears into your hand — no seams, no compromise."
            align="left"
          />
          <PinnedSection
            id="performance"
            index={2}
            eyebrow="Performance"
            title="Power that stays out of the way."
            description="A custom silicon platform tuned for sustained performance, whisper-quiet under any load."
            align="right"
            stats={[
              { value: "4.2x", label: "Faster" },
              { value: "38hr", label: "Battery" },
              { value: "0dB", label: "Fanless" },
            ]}
          />
          <PinnedSection
            id="craft"
            index={3}
            eyebrow="Craft"
            title="Nothing extra. Nothing missing."
            description="Every material was chosen for how it ages — anodized surfaces that stay true, glass that shrugs off the everyday."
            align="left"
          />
          <PinnedSection
            id="ecosystem"
            index={4}
            eyebrow="Ecosystem"
            title="It just works, together."
            description="Seamlessly synced across every device you own, so the moment you pick it up, it already knows you."
            align="right"
          />
          <CTA />
        </main>
      </SmoothScrollProvider>
    </SceneMeshContext.Provider>
  );
}
