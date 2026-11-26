"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type * as THREE from "three";
import { AnatomyPartGroup, useAnatomyHover } from "@/components/canvas/assemblies/AnatomyPart";
import { useGameStore } from "@/stores/useGameStore";

export function RespiratoryAssembly() {
  const { hoveredMesh, setHoveredMesh } = useAnatomyHover();
  const physiologyAnim = useGameStore((s) => s.physiologyAnim);

  const rightLungRef = useRef<THREE.Group>(null);
  const leftLungRef = useRef<THREE.Group>(null);
  const alveoliRef = useRef<THREE.Group>(null);
  const diaphragmRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!physiologyAnim) return;
    // Breathing cycle (~4 seconds per breath): 0 -> 1 inspiration, 1 -> 0 expiration
    const breath = (Math.sin(clock.getElapsedTime() * 1.55) + 1) * 0.5;
    const lungScale = 1 + breath * 0.095;

    if (rightLungRef.current) {
      rightLungRef.current.scale.set(lungScale, lungScale, lungScale);
    }
    if (leftLungRef.current) {
      leftLungRef.current.scale.set(lungScale, lungScale, lungScale);
    }
    if (alveoliRef.current) {
      const alvScale = 1 + breath * 0.14;
      alveoliRef.current.scale.set(alvScale, alvScale, alvScale);
    }
    if (diaphragmRef.current) {
      // Diaphragm contracts downward and flattens on inspiration
      diaphragmRef.current.position.y = -breath * 0.16;
      diaphragmRef.current.scale.y = 1 - breath * 0.25;
    }
  });

  return (
    <group name="respiratory_assembly">
      {/* Rongga Hidung */}
      <AnatomyPartGroup
        meshName="mesh_resp_nasal_cavity"
        basePosition={[0, 1.48, 0.2]}
        explodeOffset={[0, 0.55, 0.45]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.26, 0.22, 0.34]} />
            <meshStandardMaterial
              color="#f472b6"
              roughness={0.45}
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Faring */}
      <AnatomyPartGroup
        meshName="mesh_resp_pharynx"
        basePosition={[0, 1.22, -0.04]}
        explodeOffset={[0, 0.4, -0.35]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.13, 0.12, 0.32, 18]} />
            <meshStandardMaterial
              color="#fb7185"
              roughness={0.42}
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Laring */}
      <AnatomyPartGroup
        meshName="mesh_resp_larynx"
        basePosition={[0, 0.92, 0.04]}
        explodeOffset={[0, 0.25, 0.35]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.16, 0.13, 0.22, 18]} />
            <meshStandardMaterial
              color="#e2e8f0"
              roughness={0.35}
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Trakea dengan cincin kartilago */}
      <AnatomyPartGroup
        meshName="mesh_resp_trachea"
        basePosition={[0, 0.55, 0.0]}
        explodeOffset={[0, 0.15, 0.25]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            <mesh castShadow receiveShadow>
              <cylinderGeometry args={[0.11, 0.11, 0.52, 20]} />
              <meshStandardMaterial
                color="#cbd5e1"
                roughness={0.4}
                emissive={emissive}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
            {[-0.18, -0.09, 0, 0.09, 0.18].map((y, idx) => (
              <mesh key={idx} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.115, 0.018, 10, 22]} />
                <meshStandardMaterial
                  color="#f8fafc"
                  emissive={emissive}
                  emissiveIntensity={emissiveIntensity}
                />
              </mesh>
            ))}
          </group>
        )}
      </AnatomyPartGroup>

      {/* Bronkus Primer */}
      <AnatomyPartGroup
        meshName="mesh_resp_bronchus"
        basePosition={[0, 0.22, 0.0]}
        explodeOffset={[0, 0.05, 0.35]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            <mesh position={[-0.22, -0.06, 0]} rotation={[0, 0, 0.92]}>
              <cylinderGeometry args={[0.075, 0.085, 0.52, 16]} />
              <meshStandardMaterial
                color="#94a3b8"
                emissive={emissive}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
            <mesh position={[0.24, -0.08, 0]} rotation={[0, 0, -0.98]}>
              <cylinderGeometry args={[0.07, 0.08, 0.56, 16]} />
              <meshStandardMaterial
                color="#94a3b8"
                emissive={emissive}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
          </group>
        )}
      </AnatomyPartGroup>

      {/* Paru Kanan (3 lobus) */}
      <AnatomyPartGroup
        meshName="mesh_resp_right_lung"
        basePosition={[-0.68, 0.02, 0.0]}
        explodeOffset={[-0.75, 0.05, 0.1]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group ref={rightLungRef}>
            <mesh position={[0, 0.34, 0]} castShadow>
              <sphereGeometry args={[0.38, 22, 22]} />
              <meshStandardMaterial
                color="#fb7185"
                roughness={0.45}
                transparent
                opacity={0.88}
                emissive={emissive}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
            <mesh position={[-0.04, 0.0, 0.02]} castShadow>
              <sphereGeometry args={[0.42, 22, 22]} />
              <meshStandardMaterial
                color="#f43f5e"
                roughness={0.45}
                transparent
                opacity={0.88}
                emissive={emissive}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
            <mesh position={[-0.06, -0.34, 0]} castShadow>
              <sphereGeometry args={[0.44, 22, 22]} />
              <meshStandardMaterial
                color="#e11d48"
                roughness={0.45}
                transparent
                opacity={0.88}
                emissive={emissive}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
          </group>
        )}
      </AnatomyPartGroup>

      {/* Paru Kiri (2 lobus) */}
      <AnatomyPartGroup
        meshName="mesh_resp_left_lung"
        basePosition={[0.68, 0.02, 0.0]}
        explodeOffset={[0.75, 0.05, 0.1]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group ref={leftLungRef}>
            <mesh position={[0, 0.25, 0]} castShadow>
              <sphereGeometry args={[0.41, 22, 22]} />
              <meshStandardMaterial
                color="#fb7185"
                roughness={0.45}
                transparent
                opacity={0.88}
                emissive={emissive}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
            <mesh position={[0.06, -0.25, 0]} castShadow>
              <sphereGeometry args={[0.43, 22, 22]} />
              <meshStandardMaterial
                color="#e11d48"
                roughness={0.45}
                transparent
                opacity={0.88}
                emissive={emissive}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
          </group>
        )}
      </AnatomyPartGroup>

      {/* Gugus Alveolus */}
      <AnatomyPartGroup
        meshName="mesh_resp_alveolus"
        basePosition={[0.58, -0.18, 0.34]}
        explodeOffset={[0.85, -0.15, 0.65]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group ref={alveoliRef}>
            {[
              [0, 0, 0],
              [0.11, 0.07, 0.04],
              [-0.1, 0.08, 0.03],
              [0.06, -0.1, 0.05],
              [-0.08, -0.09, 0.02],
            ].map(([x, y, z], idx) => (
              <mesh key={idx} position={[x, y, z]}>
                <sphereGeometry args={[0.09, 16, 16]} />
                <meshStandardMaterial
                  color="#fda4af"
                  roughness={0.3}
                  emissive={emissive}
                  emissiveIntensity={emissiveIntensity}
                />
              </mesh>
            ))}
          </group>
        )}
      </AnatomyPartGroup>

      {/* Diafragma (Animasi Ventilasi) */}
      <AnatomyPartGroup
        meshName="mesh_resp_diaphragm"
        basePosition={[0, -0.72, 0]}
        explodeOffset={[0, -0.65, 0]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group ref={diaphragmRef}>
            <mesh scale={[1.35, 0.45, 0.82]} castShadow>
              <sphereGeometry args={[0.92, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <meshStandardMaterial
                color="#b91c1c"
                roughness={0.45}
                emissive={emissive}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
          </group>
        )}
      </AnatomyPartGroup>
    </group>
  );
}
