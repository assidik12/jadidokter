"use client";

import { type ThreeEvent, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { AnatomyPartGroup, useAnatomyHover } from "@/components/canvas/assemblies/AnatomyPart";
import { soundManager } from "@/lib/audio/soundManager";
import { useGameStore } from "@/stores/useGameStore";

interface HeartPartSpec {
  meshName: string;
  basePosition: [number, number, number];
  explodeOffset: [number, number, number];
  rotation?: [number, number, number];
  color: string;
  isChamber?: boolean;
  kind:
    | "rightAtrium"
    | "leftAtrium"
    | "rightVentricle"
    | "leftVentricle"
    | "septum"
    | "aorta"
    | "pulmonaryArtery"
    | "svc"
    | "ivc"
    | "pulmonaryVein"
    | "valve";
}

const HEART_DETAILED_PARTS: HeartPartSpec[] = [
  {
    meshName: "mesh_heart_right_atrium",
    basePosition: [-0.62, 0.34, 0.0],
    explodeOffset: [-0.95, 0.45, 0.1],
    color: "#1d4ed8",
    isChamber: true,
    kind: "rightAtrium",
  },
  {
    meshName: "mesh_heart_left_atrium",
    basePosition: [0.62, 0.34, -0.04],
    explodeOffset: [0.95, 0.45, -0.1],
    color: "#e11d48",
    isChamber: true,
    kind: "leftAtrium",
  },
  {
    meshName: "mesh_heart_right_ventricle",
    basePosition: [-0.48, -0.52, 0.08],
    explodeOffset: [-0.85, -0.65, 0.25],
    rotation: [0, 0, 0.22],
    color: "#2563eb",
    isChamber: true,
    kind: "rightVentricle",
  },
  {
    meshName: "mesh_heart_left_ventricle",
    basePosition: [0.48, -0.56, 0.04],
    explodeOffset: [0.85, -0.65, 0.18],
    rotation: [0, 0, -0.24],
    color: "#be123c",
    isChamber: true,
    kind: "leftVentricle",
  },
  {
    meshName: "mesh_heart_septum",
    basePosition: [0.0, -0.52, 0.05],
    explodeOffset: [0.0, -0.95, -0.25],
    color: "#9f1239",
    kind: "septum",
  },
  {
    meshName: "mesh_heart_aorta",
    basePosition: [0.15, 0.95, -0.05],
    explodeOffset: [0.18, 0.95, -0.1],
    rotation: [0, 0, -0.18],
    color: "#ef4444",
    kind: "aorta",
  },
  {
    meshName: "mesh_heart_pulmonary_artery",
    basePosition: [-0.14, 0.68, 0.24],
    explodeOffset: [-0.2, 0.78, 0.55],
    color: "#38bdf8",
    kind: "pulmonaryArtery",
  },
  {
    meshName: "mesh_heart_superior_vena_cava",
    basePosition: [-0.88, 1.02, -0.04],
    explodeOffset: [-1.15, 0.85, -0.05],
    color: "#3b82f6",
    kind: "svc",
  },
  {
    meshName: "mesh_heart_inferior_vena_cava",
    basePosition: [-0.88, -0.82, -0.18],
    explodeOffset: [-1.15, -0.85, -0.2],
    color: "#3b82f6",
    kind: "ivc",
  },
  {
    meshName: "mesh_heart_pulmonary_vein",
    basePosition: [1.05, 0.38, -0.12],
    explodeOffset: [1.25, 0.5, -0.15],
    color: "#fb7185",
    kind: "pulmonaryVein",
  },
  {
    meshName: "mesh_heart_tricuspid_valve",
    basePosition: [-0.56, -0.08, 0.06],
    explodeOffset: [-0.58, 0.0, 0.45],
    rotation: [Math.PI / 2, 0, 0],
    color: "#f8fafc",
    kind: "valve",
  },
  {
    meshName: "mesh_heart_pulmonary_valve",
    basePosition: [-0.24, 0.18, 0.26],
    explodeOffset: [-0.25, 0.28, 0.65],
    rotation: [Math.PI / 2.3, 0.15, 0],
    color: "#e2e8f0",
    kind: "valve",
  },
  {
    meshName: "mesh_heart_mitral_valve",
    basePosition: [0.56, -0.08, 0.02],
    explodeOffset: [0.58, 0.0, 0.45],
    rotation: [Math.PI / 2, 0, 0],
    color: "#f8fafc",
    kind: "valve",
  },
  {
    meshName: "mesh_heart_aortic_valve",
    basePosition: [0.22, 0.15, 0.05],
    explodeOffset: [0.22, 0.26, 0.55],
    rotation: [Math.PI / 2.2, -0.15, 0],
    color: "#e2e8f0",
    kind: "valve",
  },
];

function BloodFlowParticles() {
  const physiologyAnim = useGameStore((s) => s.physiologyAnim);
  const particleRefs = useRef<(THREE.Mesh | null)[]>([]);

  // Pulmonary path: RA -> RV -> Pulmonary Artery -> Left Atrium
  const pulmonaryCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.88, 1.35, 0.15),
        new THREE.Vector3(-0.62, 0.34, 0.28),
        new THREE.Vector3(-0.48, -0.5, 0.32),
        new THREE.Vector3(-0.18, 0.72, 0.45),
        new THREE.Vector3(0.45, 0.95, 0.35),
        new THREE.Vector3(1.15, 0.42, 0.12),
        new THREE.Vector3(0.62, 0.34, 0.25),
      ]),
    []
  );

  // Systemic path: LA -> LV -> Aorta -> Body -> Vena Cava -> RA
  const systemicCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.62, 0.34, 0.25),
        new THREE.Vector3(0.48, -0.56, 0.3),
        new THREE.Vector3(0.2, 0.2, 0.28),
        new THREE.Vector3(0.15, 1.32, 0.15),
        new THREE.Vector3(0.95, 1.15, 0.08),
        new THREE.Vector3(0.95, -1.05, 0.05),
        new THREE.Vector3(-0.88, -1.05, 0.05),
        new THREE.Vector3(-0.62, 0.34, 0.25),
      ]),
    []
  );

  useFrame(({ clock }) => {
    if (!physiologyAnim) return;
    const tBase = clock.getElapsedTime() * 0.22;

    for (let i = 0; i < 12; i++) {
      const mesh = particleRefs.current[i];
      if (!mesh) continue;
      const isPulmonary = i < 6;
      const idx = isPulmonary ? i : i - 6;
      const t = (tBase + idx / 6) % 1;
      const point = (isPulmonary ? pulmonaryCurve : systemicCurve).getPointAt(t);
      mesh.position.copy(point);
    }
  });

  if (!physiologyAnim) return null;

  return (
    <group name="blood_flow_particles">
      {Array.from({ length: 12 }).map((_, i) => {
        const isPulmonary = i < 6;
        return (
          <mesh
            key={i}
            ref={(el) => {
              particleRefs.current[i] = el;
            }}
          >
            <sphereGeometry args={[0.055, 10, 10]} />
            <meshStandardMaterial
              color={isPulmonary ? "#38bdf8" : "#f43f5e"}
              emissive={isPulmonary ? "#0284c7" : "#e11d48"}
              emissiveIntensity={0.85}
            />
          </mesh>
        );
      })}
    </group>
  );
}

export function HeartAssembly() {
  const selectedMesh = useGameStore((s) => s.selectedMesh);
  const explodeFactor = useGameStore((s) => s.explodeFactor);
  const setSelectedMesh = useGameStore((s) => s.setSelectedMesh);
  const [hoveredMesh, setHoveredMesh] = useState<string | null>(null);
  const { hoveredMesh: circHover, setHoveredMesh: setCircHover } = useAnatomyHover();

  useEffect(() => {
    document.body.style.cursor = hoveredMesh || circHover ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hoveredMesh, circHover]);

  const handleSelect = (event: ThreeEvent<MouseEvent>, meshName: string) => {
    event.stopPropagation();
    setSelectedMesh(meshName);
    soundManager.playSelect();
  };

  const handleHoverIn = (event: ThreeEvent<PointerEvent>, meshName: string) => {
    event.stopPropagation();
    setHoveredMesh(meshName);
  };

  const handleHoverOut = (event: ThreeEvent<PointerEvent>, meshName: string) => {
    event.stopPropagation();
    setHoveredMesh((prev) => (prev === meshName ? null : prev));
  };

  return (
    <group name="heart_assembly">
      {HEART_DETAILED_PARTS.map((part) => {
        const isSelected = selectedMesh === part.meshName;
        const isHovered = hoveredMesh === part.meshName;

        const pos: [number, number, number] = [
          part.basePosition[0] + part.explodeOffset[0] * explodeFactor,
          part.basePosition[1] + part.explodeOffset[1] * explodeFactor,
          part.basePosition[2] + part.explodeOffset[2] * explodeFactor,
        ];

        const emissiveColor = isSelected ? "#facc15" : isHovered ? "#ffffff" : "#000000";
        const emissiveIntensity = isSelected ? 0.55 : isHovered ? 0.25 : 0;

        const chamberOpacity = part.isChamber
          ? Math.max(0.55, 1 - explodeFactor * 0.45)
          : 1;
        const isTransparent = part.isChamber && explodeFactor > 0.05;

        const meshProps = {
          onClick: (e: ThreeEvent<MouseEvent>) => handleSelect(e, part.meshName),
          onPointerOver: (e: ThreeEvent<PointerEvent>) => handleHoverIn(e, part.meshName),
          onPointerOut: (e: ThreeEvent<PointerEvent>) => handleHoverOut(e, part.meshName),
          castShadow: true,
          receiveShadow: true,
        };

        const materialElement = (
          <meshStandardMaterial
            color={part.color}
            roughness={part.kind === "valve" ? 0.25 : 0.38}
            metalness={0.08}
            emissive={emissiveColor}
            emissiveIntensity={emissiveIntensity}
            transparent={isTransparent}
            opacity={chamberOpacity}
          />
        );

        return (
          <group key={part.meshName} position={pos} rotation={part.rotation}>
            {part.kind === "rightAtrium" && (
              <mesh name={part.meshName} {...meshProps}>
                <sphereGeometry args={[0.38, 24, 24]} />
                {materialElement}
              </mesh>
            )}
            {part.kind === "leftAtrium" && (
              <mesh name={part.meshName} {...meshProps}>
                <sphereGeometry args={[0.37, 24, 24]} />
                {materialElement}
              </mesh>
            )}
            {part.kind === "rightVentricle" && (
              <mesh name={part.meshName} {...meshProps}>
                <capsuleGeometry args={[0.35, 0.72, 16, 24]} />
                {materialElement}
              </mesh>
            )}
            {part.kind === "leftVentricle" && (
              <mesh name={part.meshName} {...meshProps}>
                <capsuleGeometry args={[0.42, 0.82, 16, 24]} />
                {materialElement}
              </mesh>
            )}
            {part.kind === "septum" && (
              <mesh name={part.meshName} {...meshProps}>
                <boxGeometry args={[0.14, 0.96, 0.34]} />
                {materialElement}
              </mesh>
            )}
            {part.kind === "svc" && (
              <mesh name={part.meshName} {...meshProps}>
                <cylinderGeometry args={[0.14, 0.14, 0.78, 20]} />
                {materialElement}
              </mesh>
            )}
            {part.kind === "ivc" && (
              <mesh name={part.meshName} {...meshProps}>
                <cylinderGeometry args={[0.15, 0.15, 0.65, 20]} />
                {materialElement}
              </mesh>
            )}
            {part.kind === "pulmonaryVein" && (
              <group>
                <mesh
                  name={part.meshName}
                  position={[0, 0.08, 0]}
                  rotation={[0, 0, Math.PI / 2]}
                  {...meshProps}
                >
                  <cylinderGeometry args={[0.08, 0.08, 0.45, 16]} />
                  {materialElement}
                </mesh>
                <mesh
                  position={[0, -0.09, 0.03]}
                  rotation={[0, 0, Math.PI / 2]}
                  {...meshProps}
                >
                  <cylinderGeometry args={[0.075, 0.075, 0.45, 16]} />
                  {materialElement}
                </mesh>
              </group>
            )}
            {part.kind === "aorta" && (
              <group>
                <mesh name={part.meshName} {...meshProps}>
                  <torusGeometry args={[0.38, 0.14, 16, 32, Math.PI * 1.15]} />
                  {materialElement}
                </mesh>
                <mesh position={[-0.12, 0.48, 0]} {...meshProps}>
                  <cylinderGeometry args={[0.055, 0.06, 0.32, 14]} />
                  {materialElement}
                </mesh>
                <mesh position={[0.04, 0.5, 0]} {...meshProps}>
                  <cylinderGeometry args={[0.05, 0.055, 0.32, 14]} />
                  {materialElement}
                </mesh>
                <mesh position={[0.2, 0.46, 0]} {...meshProps}>
                  <cylinderGeometry args={[0.05, 0.055, 0.3, 14]} />
                  {materialElement}
                </mesh>
              </group>
            )}
            {part.kind === "pulmonaryArtery" && (
              <group>
                <mesh name={part.meshName} rotation={[0, 0, 0.2]} {...meshProps}>
                  <cylinderGeometry args={[0.13, 0.14, 0.68, 20]} />
                  {materialElement}
                </mesh>
                <mesh
                  position={[0.24, 0.32, -0.04]}
                  rotation={[0, 0, -1.05]}
                  {...meshProps}
                >
                  <cylinderGeometry args={[0.09, 0.1, 0.56, 16]} />
                  {materialElement}
                </mesh>
                <mesh
                  position={[-0.24, 0.3, -0.05]}
                  rotation={[0, 0, 1.05]}
                  {...meshProps}
                >
                  <cylinderGeometry args={[0.09, 0.1, 0.52, 16]} />
                  {materialElement}
                </mesh>
              </group>
            )}
            {part.kind === "valve" && (
              <group>
                <mesh name={part.meshName} {...meshProps}>
                  <torusGeometry args={[0.16, 0.045, 14, 24]} />
                  {materialElement}
                </mesh>
                <mesh rotation={[Math.PI / 2, 0, 0]} {...meshProps}>
                  <cylinderGeometry args={[0.13, 0.13, 0.03, 20]} />
                  {materialElement}
                </mesh>
              </group>
            )}
          </group>
        );
      })}

      {/* Clickable Circulation Pathway Halos */}
      <AnatomyPartGroup
        meshName="mesh_heart_pulmonary_circulation"
        basePosition={[-0.2, 1.35, 0.18]}
        explodeOffset={[0, 0.4, 0.3]}
        hoveredMesh={circHover}
        setHoveredMesh={setCircHover}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.45, 0.035, 12, 32]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive={emissive === "#000000" ? "#0284c7" : emissive}
              emissiveIntensity={emissiveIntensity || 0.35}
            />
          </mesh>
        )}
      </AnatomyPartGroup>

      <AnatomyPartGroup
        meshName="mesh_heart_systemic_circulation"
        basePosition={[0.75, -1.15, 0.15]}
        explodeOffset={[0.3, -0.4, 0.25]}
        hoveredMesh={circHover}
        setHoveredMesh={setCircHover}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.42, 0.035, 12, 32]} />
            <meshStandardMaterial
              color="#f43f5e"
              emissive={emissive === "#000000" ? "#be123c" : emissive}
              emissiveIntensity={emissiveIntensity || 0.35}
            />
          </mesh>
        )}
      </AnatomyPartGroup>

      <BloodFlowParticles />
    </group>
  );
}
