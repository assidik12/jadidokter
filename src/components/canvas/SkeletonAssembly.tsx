"use client";

import type { ThreeEvent } from "@react-three/fiber";
import { useEffect, useState } from "react";
import { soundManager } from "@/lib/audio/soundManager";
import { useGameStore } from "@/stores/useGameStore";

interface SkeletonPartSpec {
  meshName: string;
  basePosition: [number, number, number];
  explodeOffset: [number, number, number];
  color: string;
  kind:
    | "cranium"
    | "mandible"
    | "cervical"
    | "clavicle"
    | "scapula"
    | "sternum"
    | "ribCage"
    | "thoracic"
    | "upperLimb"
    | "lowerLimb"
    | "jointSynarthrosis"
    | "jointAmphiarthrosis"
    | "jointBallSocket"
    | "jointHinge"
    | "jointPivotSaddle";
}

const SKELETON_PARTS: SkeletonPartSpec[] = [
  {
    meshName: "mesh_skeleton_cranium",
    basePosition: [0, 1.38, 0],
    explodeOffset: [0, 0.95, 0],
    color: "#f8fafc",
    kind: "cranium",
  },
  {
    meshName: "mesh_skeleton_mandible",
    basePosition: [0, 0.96, 0.22],
    explodeOffset: [0, 0.45, 0.65],
    color: "#e2e8f0",
    kind: "mandible",
  },
  {
    meshName: "mesh_skeleton_cervical_vertebrae",
    basePosition: [0, 0.64, -0.14],
    explodeOffset: [0, 0.35, -0.55],
    color: "#cbd5e1",
    kind: "cervical",
  },
  {
    meshName: "mesh_skeleton_clavicle",
    basePosition: [0, 0.38, 0.22],
    explodeOffset: [0, 0.45, 0.72],
    color: "#f1f5f9",
    kind: "clavicle",
  },
  {
    meshName: "mesh_skeleton_scapula",
    basePosition: [0, 0.08, -0.38],
    explodeOffset: [0, 0.2, -0.95],
    color: "#e2e8f0",
    kind: "scapula",
  },
  {
    meshName: "mesh_skeleton_sternum",
    basePosition: [0, -0.14, 0.42],
    explodeOffset: [0, -0.05, 0.95],
    color: "#f8fafc",
    kind: "sternum",
  },
  {
    meshName: "mesh_skeleton_rib_cage",
    basePosition: [0, -0.22, 0.02],
    explodeOffset: [0, -0.18, 0.12],
    color: "#f1f5f9",
    kind: "ribCage",
  },
  {
    meshName: "mesh_skeleton_thoracic_vertebrae",
    basePosition: [0, -0.26, -0.34],
    explodeOffset: [0, -0.32, -0.95],
    color: "#cbd5e1",
    kind: "thoracic",
  },
  {
    meshName: "mesh_skeleton_upper_limb",
    basePosition: [-0.95, -0.15, 0.05],
    explodeOffset: [-0.75, 0.0, 0.15],
    color: "#f8fafc",
    kind: "upperLimb",
  },
  {
    meshName: "mesh_skeleton_lower_limb",
    basePosition: [0, -1.05, 0.0],
    explodeOffset: [0, -0.65, 0.1],
    color: "#f1f5f9",
    kind: "lowerLimb",
  },
  // 5 Joint Markers
  {
    meshName: "mesh_skeleton_joint_synarthrosis",
    basePosition: [0, 1.62, 0.05],
    explodeOffset: [0, 1.15, 0.1],
    color: "#f59e0b",
    kind: "jointSynarthrosis",
  },
  {
    meshName: "mesh_skeleton_joint_amphiarthrosis",
    basePosition: [0, -0.62, -0.18],
    explodeOffset: [0, -0.35, -0.65],
    color: "#f59e0b",
    kind: "jointAmphiarthrosis",
  },
  {
    meshName: "mesh_skeleton_joint_ball_socket",
    basePosition: [-0.78, 0.25, 0.05],
    explodeOffset: [-0.7, 0.2, 0.2],
    color: "#38bdf8",
    kind: "jointBallSocket",
  },
  {
    meshName: "mesh_skeleton_joint_hinge",
    basePosition: [-0.96, -0.28, 0.05],
    explodeOffset: [-0.85, -0.1, 0.25],
    color: "#38bdf8",
    kind: "jointHinge",
  },
  {
    meshName: "mesh_skeleton_joint_pivot_saddle",
    basePosition: [0, 0.78, -0.12],
    explodeOffset: [0, 0.45, -0.45],
    color: "#38bdf8",
    kind: "jointPivotSaddle",
  },
];

export function SkeletonAssembly() {
  const selectedMesh = useGameStore((s) => s.selectedMesh);
  const explodeFactor = useGameStore((s) => s.explodeFactor);
  const setSelectedMesh = useGameStore((s) => s.setSelectedMesh);
  const [hoveredMesh, setHoveredMesh] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.cursor = hoveredMesh ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hoveredMesh]);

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
    <group name="skeleton_assembly">
      {SKELETON_PARTS.map((part) => {
        const isSelected = selectedMesh === part.meshName;
        const isHovered = hoveredMesh === part.meshName;
        const isJoint = part.kind.startsWith("joint");

        const pos: [number, number, number] = [
          part.basePosition[0] + part.explodeOffset[0] * explodeFactor,
          part.basePosition[1] + part.explodeOffset[1] * explodeFactor,
          part.basePosition[2] + part.explodeOffset[2] * explodeFactor,
        ];

        const emissiveColor = isSelected
          ? "#facc15"
          : isHovered
            ? "#38bdf8"
            : isJoint
              ? part.color
              : "#000000";
        const emissiveIntensity = isSelected
          ? 0.55
          : isHovered
            ? 0.35
            : isJoint
              ? 0.25
              : 0;

        const meshProps = {
          onClick: (e: ThreeEvent<MouseEvent>) => handleSelect(e, part.meshName),
          onPointerOver: (e: ThreeEvent<PointerEvent>) =>
            handleHoverIn(e, part.meshName),
          onPointerOut: (e: ThreeEvent<PointerEvent>) =>
            handleHoverOut(e, part.meshName),
          castShadow: true,
          receiveShadow: true,
        };

        const mat = (
          <meshStandardMaterial
            color={part.color}
            roughness={isJoint ? 0.25 : 0.48}
            metalness={0.08}
            emissive={emissiveColor}
            emissiveIntensity={emissiveIntensity}
          />
        );

        return (
          <group key={part.meshName} position={pos}>
            {part.kind === "cranium" && (
              <group name={part.meshName}>
                <mesh name={part.meshName} scale={[0.92, 1.08, 1.02]} {...meshProps}>
                  <sphereGeometry args={[0.42, 24, 24]} />
                  {mat}
                </mesh>
                <mesh name={part.meshName} position={[0, -0.18, 0.24]} {...meshProps}>
                  <boxGeometry args={[0.36, 0.26, 0.28]} />
                  {mat}
                </mesh>
              </group>
            )}

            {part.kind === "mandible" && (
              <group name={part.meshName}>
                <mesh name={part.meshName} {...meshProps}>
                  <boxGeometry args={[0.36, 0.14, 0.24]} />
                  {mat}
                </mesh>
                <mesh name={part.meshName} position={[-0.17, 0.12, -0.06]} {...meshProps}>
                  <boxGeometry args={[0.07, 0.24, 0.1]} />
                  {mat}
                </mesh>
                <mesh name={part.meshName} position={[0.17, 0.12, -0.06]} {...meshProps}>
                  <boxGeometry args={[0.07, 0.24, 0.1]} />
                  {mat}
                </mesh>
              </group>
            )}

            {part.kind === "cervical" && (
              <group name={part.meshName}>
                {[0.18, 0.09, 0, -0.09, -0.18].map((yOffset, idx) => (
                  <mesh key={idx} name={part.meshName} position={[0, yOffset, 0]} {...meshProps}>
                    <cylinderGeometry args={[0.11, 0.11, 0.065, 16]} />
                    {mat}
                  </mesh>
                ))}
              </group>
            )}

            {part.kind === "clavicle" && (
              <group name={part.meshName}>
                <mesh
                  name={part.meshName}
                  position={[-0.36, 0, 0]}
                  rotation={[0, 0, Math.PI / 2 - 0.12]}
                  {...meshProps}
                >
                  <capsuleGeometry args={[0.045, 0.56, 8, 16]} />
                  {mat}
                </mesh>
                <mesh
                  name={part.meshName}
                  position={[0.36, 0, 0]}
                  rotation={[0, 0, -Math.PI / 2 + 0.12]}
                  {...meshProps}
                >
                  <capsuleGeometry args={[0.045, 0.56, 8, 16]} />
                  {mat}
                </mesh>
              </group>
            )}

            {part.kind === "scapula" && (
              <group name={part.meshName}>
                <mesh name={part.meshName} position={[-0.48, 0, 0]} rotation={[0.1, 0.2, 0.15]} {...meshProps}>
                  <boxGeometry args={[0.38, 0.52, 0.06]} />
                  {mat}
                </mesh>
                <mesh name={part.meshName} position={[0.48, 0, 0]} rotation={[0.1, -0.2, -0.15]} {...meshProps}>
                  <boxGeometry args={[0.38, 0.52, 0.06]} />
                  {mat}
                </mesh>
              </group>
            )}

            {part.kind === "sternum" && (
              <group name={part.meshName}>
                <mesh name={part.meshName} position={[0, 0.24, 0]} {...meshProps}>
                  <boxGeometry args={[0.2, 0.16, 0.06]} />
                  {mat}
                </mesh>
                <mesh name={part.meshName} position={[0, -0.04, 0]} {...meshProps}>
                  <boxGeometry args={[0.12, 0.42, 0.05]} />
                  {mat}
                </mesh>
                <mesh name={part.meshName} position={[0, -0.32, 0]} {...meshProps}>
                  <coneGeometry args={[0.05, 0.14, 12]} />
                  {mat}
                </mesh>
              </group>
            )}

            {part.kind === "ribCage" && (
              <group name={part.meshName}>
                {[0.32, 0.16, 0.0, -0.16, -0.32].map((yOffset, idx) => {
                  const radius = 0.48 + Math.sin(((idx + 1) / 6) * Math.PI) * 0.18;
                  return (
                    <mesh
                      key={idx}
                      name={part.meshName}
                      position={[0, yOffset, 0]}
                      rotation={[Math.PI / 2, 0, 0]}
                      scale={[1.15, 0.72, 1]}
                      {...meshProps}
                    >
                      <torusGeometry args={[radius, 0.032, 10, 28]} />
                      {mat}
                    </mesh>
                  );
                })}
              </group>
            )}

            {part.kind === "thoracic" && (
              <group name={part.meshName}>
                {[0.35, 0.21, 0.07, -0.07, -0.21, -0.35].map((yOffset, idx) => (
                  <mesh key={idx} name={part.meshName} position={[0, yOffset, 0]} {...meshProps}>
                    <cylinderGeometry args={[0.13, 0.13, 0.09, 16]} />
                    {mat}
                  </mesh>
                ))}
              </group>
            )}

            {part.kind === "upperLimb" && (
              <group name={part.meshName}>
                {/* Humerus */}
                <mesh name={part.meshName} position={[0, 0.16, 0]} rotation={[0, 0, 0.12]} {...meshProps}>
                  <capsuleGeometry args={[0.06, 0.48, 8, 16]} />
                  {mat}
                </mesh>
                {/* Radius & Ulna */}
                <mesh name={part.meshName} position={[-0.08, -0.38, 0.04]} rotation={[0, 0, 0.06]} {...meshProps}>
                  <capsuleGeometry args={[0.04, 0.42, 8, 14]} />
                  {mat}
                </mesh>
                <mesh name={part.meshName} position={[0.02, -0.38, -0.02]} rotation={[0, 0, 0.06]} {...meshProps}>
                  <capsuleGeometry args={[0.04, 0.42, 8, 14]} />
                  {mat}
                </mesh>
              </group>
            )}

            {part.kind === "lowerLimb" && (
              <group name={part.meshName}>
                {/* Pelvis */}
                <mesh name={part.meshName} position={[0, 0.28, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.35, 0.7, 1]} {...meshProps}>
                  <torusGeometry args={[0.32, 0.085, 12, 24]} />
                  {mat}
                </mesh>
                {/* Femur */}
                <mesh name={part.meshName} position={[-0.28, -0.24, 0]} rotation={[0, 0, -0.06]} {...meshProps}>
                  <capsuleGeometry args={[0.07, 0.56, 8, 16]} />
                  {mat}
                </mesh>
                <mesh name={part.meshName} position={[0.28, -0.24, 0]} rotation={[0, 0, 0.06]} {...meshProps}>
                  <capsuleGeometry args={[0.07, 0.56, 8, 16]} />
                  {mat}
                </mesh>
                {/* Tibia & Fibula */}
                <mesh name={part.meshName} position={[-0.26, -0.82, 0.02]} {...meshProps}>
                  <capsuleGeometry args={[0.05, 0.45, 8, 14]} />
                  {mat}
                </mesh>
                <mesh name={part.meshName} position={[0.26, -0.82, 0.02]} {...meshProps}>
                  <capsuleGeometry args={[0.05, 0.45, 8, 14]} />
                  {mat}
                </mesh>
              </group>
            )}

            {isJoint && (
              <mesh name={part.meshName} {...meshProps}>
                <octahedronGeometry args={[0.11, 1]} />
                {mat}
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}
