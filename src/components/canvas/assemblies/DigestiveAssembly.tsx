"use client";

import { AnatomyPartGroup, useAnatomyHover } from "@/components/canvas/assemblies/AnatomyPart";

export function DigestiveAssembly() {
  const { hoveredMesh, setHoveredMesh } = useAnatomyHover();

  return (
    <group name="digestive_assembly">
      {/* Rongga Mulut & Kelenjar Ludah */}
      <AnatomyPartGroup
        meshName="mesh_gi_mouth"
        basePosition={[0, 1.55, 0.12]}
        explodeOffset={[0, 0.55, 0.4]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            <mesh castShadow>
              <boxGeometry args={[0.38, 0.22, 0.28]} />
              <meshStandardMaterial color="#fb7185" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
            <mesh position={[-0.24, -0.02, -0.05]}>
              <sphereGeometry args={[0.08, 12, 12]} />
              <meshStandardMaterial color="#fda4af" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
            <mesh position={[0.24, -0.02, -0.05]}>
              <sphereGeometry args={[0.08, 12, 12]} />
              <meshStandardMaterial color="#fda4af" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
          </group>
        )}
      </AnatomyPartGroup>

      {/* Esofagus */}
      <AnatomyPartGroup
        meshName="mesh_gi_esophagus"
        basePosition={[0, 1.0, 0]}
        explodeOffset={[0, 0.25, -0.3]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh castShadow>
            <cylinderGeometry args={[0.09, 0.09, 0.85, 18]} />
            <meshStandardMaterial color="#f43f5e" emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Hati (Hepar) */}
      <AnatomyPartGroup
        meshName="mesh_gi_liver"
        basePosition={[-0.42, 0.42, 0.08]}
        explodeOffset={[-0.75, 0.25, 0.3]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh rotation={[0, 0, -0.25]} scale={[1.45, 0.85, 0.9]} castShadow>
            <sphereGeometry args={[0.36, 22, 22]} />
            <meshStandardMaterial color="#9f1239" roughness={0.35} emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Kantung Empedu */}
      <AnatomyPartGroup
        meshName="mesh_gi_gallbladder"
        basePosition={[-0.35, 0.12, 0.25]}
        explodeOffset={[-0.75, 0.0, 0.65]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh rotation={[0.4, 0, -0.2]} castShadow>
            <capsuleGeometry args={[0.08, 0.16, 10, 16]} />
            <meshStandardMaterial color="#16a34a" roughness={0.3} emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Lambung */}
      <AnatomyPartGroup
        meshName="mesh_gi_stomach"
        basePosition={[0.35, 0.3, 0.08]}
        explodeOffset={[0.75, 0.18, 0.3]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh rotation={[0, 0, -0.55]} scale={[1.15, 1.35, 0.9]} castShadow>
            <capsuleGeometry args={[0.24, 0.34, 14, 22]} />
            <meshStandardMaterial color="#e11d48" roughness={0.4} emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Pankreas */}
      <AnatomyPartGroup
        meshName="mesh_gi_pancreas"
        basePosition={[0.15, 0.02, -0.06]}
        explodeOffset={[0.45, -0.05, -0.45]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh rotation={[0, 0, 1.35]} castShadow>
            <capsuleGeometry args={[0.1, 0.46, 10, 18]} />
            <meshStandardMaterial color="#eab308" roughness={0.45} emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Usus Halus */}
      <AnatomyPartGroup
        meshName="mesh_gi_small_intestine"
        basePosition={[0, -0.52, 0.1]}
        explodeOffset={[0, -0.25, 0.65]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            {[-0.14, 0, 0.14].map((y, idx) => (
              <mesh key={idx} position={[0, y, (idx % 2) * 0.06]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <torusGeometry args={[0.24 - idx * 0.02, 0.075, 12, 24]} />
                <meshStandardMaterial color="#fda4af" emissive={emissive} emissiveIntensity={emissiveIntensity} />
              </mesh>
            ))}
          </group>
        )}
      </AnatomyPartGroup>

      {/* Usus Besar (Kolon) */}
      <AnatomyPartGroup
        meshName="mesh_gi_large_intestine"
        basePosition={[0, -0.48, 0.0]}
        explodeOffset={[0, -0.35, -0.2]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            {/* Asendens */}
            <mesh position={[-0.5, 0, 0]} castShadow>
              <capsuleGeometry args={[0.11, 0.65, 10, 18]} />
              <meshStandardMaterial color="#be185d" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
            {/* Transversum */}
            <mesh position={[0, 0.34, 0.04]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <capsuleGeometry args={[0.11, 0.92, 10, 18]} />
              <meshStandardMaterial color="#be185d" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
            {/* Desendens */}
            <mesh position={[0.5, 0, 0]} castShadow>
              <capsuleGeometry args={[0.11, 0.65, 10, 18]} />
              <meshStandardMaterial color="#be185d" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
          </group>
        )}
      </AnatomyPartGroup>

      {/* Rektum & Anus */}
      <AnatomyPartGroup
        meshName="mesh_gi_rectum_anus"
        basePosition={[0, -1.15, 0]}
        explodeOffset={[0, -0.75, 0]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh castShadow>
            <cylinderGeometry args={[0.11, 0.08, 0.42, 18]} />
            <meshStandardMaterial color="#9d174d" emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>
    </group>
  );
}
