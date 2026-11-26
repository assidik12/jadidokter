"use client";

import { AnatomyPartGroup, useAnatomyHover } from "@/components/canvas/assemblies/AnatomyPart";

export function EndocrineAssembly() {
  const { hoveredMesh, setHoveredMesh } = useAnatomyHover();

  return (
    <group name="endocrine_assembly">
      {/* Siluet tubuh semi-transparan sebagai referensi anatomi kelenjar */}
      <mesh position={[0, 0.1, -0.08]}>
        <capsuleGeometry args={[0.68, 1.55, 12, 24]} />
        <meshStandardMaterial color="#64748b" transparent opacity={0.14} depthWrite={false} />
      </mesh>
      <mesh position={[0, 1.48, -0.05]}>
        <sphereGeometry args={[0.36, 20, 20]} />
        <meshStandardMaterial color="#64748b" transparent opacity={0.16} depthWrite={false} />
      </mesh>

      {/* Kelenjar Hipofisis */}
      <AnatomyPartGroup
        meshName="mesh_endocrine_pituitary"
        basePosition={[0, 1.44, 0.08]}
        explodeOffset={[0, 0.4, 0.5]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh castShadow>
            <sphereGeometry args={[0.1, 18, 18]} />
            <meshStandardMaterial color="#f43f5e" emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Kelenjar Pineal */}
      <AnatomyPartGroup
        meshName="mesh_endocrine_pineal"
        basePosition={[0, 1.54, -0.14]}
        explodeOffset={[0, 0.45, -0.5]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh castShadow>
            <sphereGeometry args={[0.075, 16, 16]} />
            <meshStandardMaterial color="#a855f7" emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Kelenjar Tiroid (kupu-kupu) */}
      <AnatomyPartGroup
        meshName="mesh_endocrine_thyroid"
        basePosition={[0, 0.92, 0.12]}
        explodeOffset={[0, 0.15, 0.55]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            <mesh position={[-0.14, 0, 0]} scale={[0.9, 1.4, 0.6]} castShadow>
              <sphereGeometry args={[0.12, 16, 16]} />
              <meshStandardMaterial color="#fb7185" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
            <mesh position={[0.14, 0, 0]} scale={[0.9, 1.4, 0.6]} castShadow>
              <sphereGeometry args={[0.12, 16, 16]} />
              <meshStandardMaterial color="#fb7185" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
            <mesh>
              <boxGeometry args={[0.16, 0.08, 0.08]} />
              <meshStandardMaterial color="#fb7185" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
          </group>
        )}
      </AnatomyPartGroup>

      {/* Kelenjar Paratiroid */}
      <AnatomyPartGroup
        meshName="mesh_endocrine_parathyroid"
        basePosition={[0, 0.92, -0.06]}
        explodeOffset={[0, 0.15, -0.45]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            {[
              [-0.14, 0.08, 0],
              [0.14, 0.08, 0],
              [-0.14, -0.08, 0],
              [0.14, -0.08, 0],
            ].map(([x, y, z], idx) => (
              <mesh key={idx} position={[x, y, z]}>
                <sphereGeometry args={[0.045, 12, 12]} />
                <meshStandardMaterial color="#facc15" emissive={emissive} emissiveIntensity={emissiveIntensity} />
              </mesh>
            ))}
          </group>
        )}
      </AnatomyPartGroup>

      {/* Kelenjar Adrenal */}
      <AnatomyPartGroup
        meshName="mesh_endocrine_adrenal"
        basePosition={[0, 0.18, 0.02]}
        explodeOffset={[0, 0.1, 0.5]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            <mesh position={[-0.42, 0, 0]} castShadow>
              <coneGeometry args={[0.14, 0.2, 16]} />
              <meshStandardMaterial color="#f59e0b" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
            <mesh position={[0.42, 0, 0]} castShadow>
              <coneGeometry args={[0.14, 0.2, 16]} />
              <meshStandardMaterial color="#f59e0b" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
          </group>
        )}
      </AnatomyPartGroup>

      {/* Pankreas Endokrin */}
      <AnatomyPartGroup
        meshName="mesh_endocrine_pancreas"
        basePosition={[0.16, -0.1, 0.12]}
        explodeOffset={[0.45, -0.1, 0.45]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh rotation={[0, 0, 1.35]} castShadow>
            <capsuleGeometry args={[0.09, 0.42, 10, 16]} />
            <meshStandardMaterial color="#eab308" emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Gonad */}
      <AnatomyPartGroup
        meshName="mesh_endocrine_gonads"
        basePosition={[0, -0.88, 0.08]}
        explodeOffset={[0, -0.45, 0.35]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            <mesh position={[-0.22, 0, 0]} castShadow>
              <sphereGeometry args={[0.12, 16, 16]} />
              <meshStandardMaterial color="#38bdf8" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
            <mesh position={[0.22, 0, 0]} castShadow>
              <sphereGeometry args={[0.12, 16, 16]} />
              <meshStandardMaterial color="#ec4899" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
          </group>
        )}
      </AnatomyPartGroup>
    </group>
  );
}
