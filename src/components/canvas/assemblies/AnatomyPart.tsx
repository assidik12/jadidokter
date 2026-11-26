"use client";

import type { ThreeEvent } from "@react-three/fiber";
import { type ReactNode, useEffect, useState } from "react";
import { soundManager } from "@/lib/audio/soundManager";
import { useGameStore } from "@/stores/useGameStore";

/**
 * Shared hover/cursor hook for all 3D anatomy assemblies.
 */
export function useAnatomyHover() {
  const [hoveredMesh, setHoveredMesh] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.cursor = hoveredMesh ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hoveredMesh]);

  return { hoveredMesh, setHoveredMesh };
}

interface AnatomyPartGroupProps {
  meshName: string;
  basePosition: [number, number, number];
  explodeOffset?: [number, number, number];
  rotation?: [number, number, number];
  hoveredMesh: string | null;
  setHoveredMesh: (mesh: string | null) => void;
  children: (state: {
    isSelected: boolean;
    isHovered: boolean;
    emissive: string;
    emissiveIntensity: number;
  }) => ReactNode;
}

/**
 * Wraps a procedural 3D anatomy part with unified click-to-select, hover
 * highlight, and explode-mode offset positioning.
 */
export function AnatomyPartGroup({
  meshName,
  basePosition,
  explodeOffset = [0, 0, 0],
  rotation = [0, 0, 0],
  hoveredMesh,
  setHoveredMesh,
  children,
}: AnatomyPartGroupProps) {
  const selectedMesh = useGameStore((s) => s.selectedMesh);
  const explodeFactor = useGameStore((s) => s.explodeFactor);
  const setSelectedMesh = useGameStore((s) => s.setSelectedMesh);

  const isSelected = selectedMesh === meshName;
  const isHovered = hoveredMesh === meshName;

  const pos: [number, number, number] = [
    basePosition[0] + explodeOffset[0] * explodeFactor,
    basePosition[1] + explodeOffset[1] * explodeFactor,
    basePosition[2] + explodeOffset[2] * explodeFactor,
  ];

  const handleSelect = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    setSelectedMesh(meshName);
    soundManager.playSelect();
  };

  const handleHoverIn = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setHoveredMesh(meshName);
  };

  const handleHoverOut = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setHoveredMesh(null);
  };

  const emissive = isSelected ? "#facc15" : isHovered ? "#38bdf8" : "#000000";
  const emissiveIntensity = isSelected ? 0.45 : isHovered ? 0.28 : 0;

  return (
    <group
      name={meshName}
      position={pos}
      rotation={rotation}
      onClick={handleSelect}
      onPointerOver={handleHoverIn}
      onPointerOut={handleHoverOut}
    >
      {children({ isSelected, isHovered, emissive, emissiveIntensity })}
    </group>
  );
}
