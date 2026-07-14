"use client";

import { useContext, useEffect, useRef } from "react";
import { Color } from "three";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { SceneMeshContext } from "@/components/scene/sceneMeshContext";
import { sceneKeyframes } from "@/lib/sceneKeyframes";
import { cn } from "@/lib/utils";
import { getSmoothWrapperEl, useScrollReady } from "@/components/SmoothScrollProvider";

type Stat = { value: string; label: string };

type PinnedSectionProps = {
  id: string;
  index: number;
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "right";
  stats?: Stat[];
};

export default function PinnedSection({
  id,
  index,
  eyebrow,
  title,
  description,
  align = "left",
  stats,
}: PinnedSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsRef = useRef<Array<HTMLSpanElement | null>>([]);
  const meshRef = useContext(SceneMeshContext);
  const scrollReady = useScrollReady();
  const words = title.split(" ");

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !scrollReady) return;

    gsap.registerPlugin(ScrollTrigger);

    const from = sceneKeyframes[index - 1];
    const to = sceneKeyframes[index];
    const mesh = meshRef?.current ?? null;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          scroller: getSmoothWrapperEl() ?? undefined,
          start: "top top",
          end: "+=100%",
          scrub: 1,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
        },
      });

      const validWords = wordsRef.current.filter(Boolean);
      tl.fromTo(
        validWords,
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.025,
          ease: "power3.out",
          duration: 0.5,
        },
        0
      );

      if (mesh) {
        const fromColor = new Color(from.color);
        const toColor = new Color(to.color);
        const material = mesh.material as unknown as { color: Color };

        tl.fromTo(
          mesh.rotation,
          { x: from.rotation[0], y: from.rotation[1], z: from.rotation[2] },
          {
            x: to.rotation[0],
            y: to.rotation[1],
            z: to.rotation[2],
            ease: "none",
            duration: 1,
          },
          0
        );
        tl.fromTo(
          mesh.position,
          { x: from.position[0], y: from.position[1] },
          {
            x: to.position[0],
            y: to.position[1],
            ease: "power2.inOut",
            duration: 1,
          },
          0
        );
        tl.fromTo(
          mesh.scale,
          { x: from.scale, y: from.scale, z: from.scale },
          {
            x: to.scale,
            y: to.scale,
            z: to.scale,
            ease: "power2.inOut",
            duration: 1,
          },
          0
        );
        if (material?.color) {
          tl.fromTo(
            material.color,
            { r: fromColor.r, g: fromColor.g, b: fromColor.b },
            {
              r: toColor.r,
              g: toColor.g,
              b: toColor.b,
              ease: "none",
              duration: 1,
            },
            0
          );
        }
      }

      tl.to(validWords, { opacity: 0.2, ease: "power1.in", duration: 0.25 }, 0.7);
    }, section);

    return () => ctx.revert();
  }, [index, meshRef, scrollReady]);

  return (
    <section
      ref={sectionRef}
      id={id}
      className="relative min-h-screen w-full flex items-center overflow-hidden"
    >
      <div
        className={cn(
          "relative z-10 max-w-xl px-8 md:px-16 w-full",
          align === "right" ? "ml-auto text-right" : "mr-auto text-left"
        )}
      >
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-accent font-medium">
          {eyebrow}
        </p>
        <h2 className="font-display text-4xl md:text-6xl font-semibold leading-[1.05] tracking-tightest mb-6">
          {words.map((word, i) => (
            <span key={i} className="reveal-line">
              <span
                className="reveal-word"
                ref={(el) => {
                  wordsRef.current[i] = el;
                }}
              >
                {word}
                {i < words.length - 1 ? " " : ""}
              </span>
            </span>
          ))}
        </h2>
        <p
          className={cn(
            "text-lg text-muted leading-relaxed max-w-md",
            align === "right" && "ml-auto"
          )}
        >
          {description}
        </p>
        {stats && (
          <div
            className={cn(
              "mt-10 grid grid-cols-3 gap-6",
              align === "right" && "justify-items-end"
            )}
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-2xl md:text-3xl font-semibold">
                  {s.value}
                </div>
                <div className="text-xs uppercase tracking-wide text-muted mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
