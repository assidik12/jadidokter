"use client";

import { OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Box } from "lucide-react";
import { Suspense, useMemo, useRef, useState } from "react";
import type * as THREE from "three";
import { Lighting } from "@/components/canvas/Lighting";

const HERO_GLB_PRESETS = [
  {
    slug: "jantung",
    label: "Jantung",
    info: "16 struktur · ± 20 menit",
    url: "/models/heart-placeholder.glb",
  },
  {
    slug: "rangka",
    label: "Rangka",
    info: "15 struktur · ± 20 menit",
    url: "/models/skeleton-placeholder.glb",
  },
  {
    slug: "saraf",
    label: "Otak & Saraf",
    info: "9 struktur · ± 15 menit",
    url: "/models/nervous-placeholder.glb",
  },
  {
    slug: "tubuh-utuh",
    label: "Peta Tubuh",
    info: "6 regio · ± 10 menit",
    url: "/models/fullbody-placeholder.glb",
  },
];

function RotatingGlbModel({ url }: { url: string }) {
  const gltf = useGLTF(url);
  const groupRef = useRef<THREE.Group>(null);
  const cloned = useMemo(() => gltf.scene.clone(true), [gltf.scene]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.45;
    }
  });

  return (
    <group ref={groupRef}>
      <primitive object={cloned} />
    </group>
  );
}

export function HeroGlbPreview() {
  const [activePreset, setActivePreset] = useState(HERO_GLB_PRESETS[0]);

  return (
    <div className="relative flex min-h-[390px] flex-col justify-between overflow-hidden rounded-[28px] bg-stage bg-[radial-gradient(circle_at_50%_45%,#2A2F3B,#15181F_70%)] p-4 md:min-h-[480px]">
      {/* Top Bar: Model Badge & Quick Switcher */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-cream/15 px-3 py-1.5 text-xs font-semibold text-cream backdrop-blur">
          <Box className="h-3.5 w-3.5 text-rose-400" />
          Preview 3D Interaktif · {activePreset.info}
        </span>

        <div className="flex flex-wrap gap-1.5">
          {HERO_GLB_PRESETS.map((preset) => {
            const active = preset.slug === activePreset.slug;
            return (
              <button
                key={preset.slug}
                type="button"
                onClick={() => setActivePreset(preset)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  active
                    ? "bg-crimson text-white"
                    : "bg-cream/10 text-slate-200 hover:bg-cream/20"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3D Canvas */}
      <div className="absolute inset-0">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 0.3, 4.3], fov: 45 }}
        >
          <Lighting />
          <Suspense fallback={null}>
            <RotatingGlbModel key={activePreset.url} url={activePreset.url} />
          </Suspense>
          <OrbitControls
            enablePan={false}
            minDistance={2.2}
            maxDistance={7}
          />
        </Canvas>
      </div>

      {/* Bottom Hint */}
      <div className="pointer-events-none relative z-10 flex items-center justify-between text-[12px] text-[#C9CDD6]">
        <span>Seret untuk memutar · Scroll untuk zoom</span>
        <span className="rounded-full bg-cream px-3 py-1 font-semibold text-ink">
          Mode Interaktif 3D
        </span>
      </div>
    </div>
  );
}
