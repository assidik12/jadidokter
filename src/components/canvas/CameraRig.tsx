"use client";

import { OrbitControls } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import gsap from "gsap";
import { type ComponentRef, useEffect, useRef } from "react";
import type { OrganHotspotDTO } from "@/types/anatomy";

interface CameraRigProps {
  selectedMesh: string | null;
  hotspots: OrganHotspotDTO[];
  resetToken: number;
}

const DEFAULT_POSITION: [number, number, number] = [0, 0.4, 4.2];
const DEFAULT_TARGET: [number, number, number] = [0, 0.1, 0];

export function CameraRig({
  selectedMesh,
  hotspots,
  resetToken,
}: CameraRigProps) {
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  const { camera } = useThree();

  useEffect(() => {
    const hotspot = hotspots.find((item) => item.meshName === selectedMesh);
    const nextPos = hotspot?.cameraPosJson.position ?? DEFAULT_POSITION;
    const nextTarget = hotspot?.cameraPosJson.target ?? DEFAULT_TARGET;

    gsap.killTweensOf(camera.position);
    gsap.to(camera.position, {
      x: nextPos[0],
      y: nextPos[1],
      z: nextPos[2],
      duration: 0.85,
      ease: "power2.out",
    });

    const controls = controlsRef.current;
    if (controls) {
      gsap.killTweensOf(controls.target);
      gsap.to(controls.target, {
        x: nextTarget[0],
        y: nextTarget[1],
        z: nextTarget[2],
        duration: 0.85,
        ease: "power2.out",
        onUpdate: () => {
          controls.update();
        },
      });
    }
  }, [selectedMesh, hotspots, camera, resetToken]);

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.08}
      minDistance={1.8}
      maxDistance={8}
      enablePan={false}
    />
  );
}
