"use client";

import { AnatomyPartGroup, useAnatomyHover } from "@/components/canvas/assemblies/AnatomyPart";

export function NervousAssembly() {
  const { hoveredMesh, setHoveredMesh } = useAnatomyHover();

  return (
    <group name="nervous_assembly">
      {/* Lobus Frontal */}
      <AnatomyPartGroup
        meshName="mesh_nerve_frontal_lobe"
        basePosition={[0, 1.15, 0.3]}
        explodeOffset={[0, 0.35, 0.65]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh scale={[1.1, 0.88, 0.9]} castShadow>
            <sphereGeometry args={[0.36, 22, 22]} />
            <meshStandardMaterial color="#f59e0b" roughness={0.4} emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Lobus Parietal */}
      <AnatomyPartGroup
        meshName="mesh_nerve_parietal_lobe"
        basePosition={[0, 1.38, -0.08]}
        explodeOffset={[0, 0.72, -0.1]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh scale={[1.15, 0.78, 0.95]} castShadow>
            <sphereGeometry args={[0.36, 22, 22]} />
            <meshStandardMaterial color="#38bdf8" roughness={0.4} emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Lobus Temporal */}
      <AnatomyPartGroup
        meshName="mesh_nerve_temporal_lobe"
        basePosition={[0.42, 1.0, 0.02]}
        explodeOffset={[0.68, 0.1, 0.1]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            <mesh castShadow>
              <capsuleGeometry args={[0.16, 0.34, 12, 18]} />
              <meshStandardMaterial color="#34d399" roughness={0.4} emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
            <mesh position={[-0.84, 0, 0]} castShadow>
              <capsuleGeometry args={[0.16, 0.34, 12, 18]} />
              <meshStandardMaterial color="#34d399" roughness={0.4} emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
          </group>
        )}
      </AnatomyPartGroup>

      {/* Lobus Oksipital */}
      <AnatomyPartGroup
        meshName="mesh_nerve_occipital_lobe"
        basePosition={[0, 1.08, -0.4]}
        explodeOffset={[0, 0.2, -0.65]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh scale={[1.0, 0.8, 0.75]} castShadow>
            <sphereGeometry args={[0.32, 20, 20]} />
            <meshStandardMaterial color="#a855f7" roughness={0.4} emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Serebelum */}
      <AnatomyPartGroup
        meshName="mesh_nerve_cerebellum"
        basePosition={[0, 0.68, -0.32]}
        explodeOffset={[0, -0.1, -0.65]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh scale={[1.3, 0.75, 0.85]} castShadow>
            <sphereGeometry args={[0.26, 20, 20]} />
            <meshStandardMaterial color="#f43f5e" roughness={0.45} emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Batang Otak */}
      <AnatomyPartGroup
        meshName="mesh_nerve_brainstem"
        basePosition={[0, 0.62, -0.02]}
        explodeOffset={[0, -0.05, 0.35]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh rotation={[0.2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.12, 0.08, 0.44, 18]} />
            <meshStandardMaterial color="#fde047" roughness={0.35} emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Medula Spinalis */}
      <AnatomyPartGroup
        meshName="mesh_nerve_spinal_cord"
        basePosition={[0, -0.38, -0.1]}
        explodeOffset={[0, -0.35, -0.25]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh castShadow>
            <cylinderGeometry args={[0.065, 0.045, 1.55, 18]} />
            <meshStandardMaterial color="#fef08a" roughness={0.35} emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Saraf Kranial */}
      <AnatomyPartGroup
        meshName="mesh_nerve_cranial_nerves"
        basePosition={[-0.25, 0.78, 0.14]}
        explodeOffset={[-0.55, 0.15, 0.45]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            {[-0.1, 0, 0.1].map((y, idx) => (
              <mesh key={idx} position={[0, y, 0]} rotation={[0, 0, 1.2]}>
                <cylinderGeometry args={[0.018, 0.018, 0.42, 10]} />
                <meshStandardMaterial color="#fbbf24" emissive={emissive} emissiveIntensity={emissiveIntensity} />
              </mesh>
            ))}
          </group>
        )}
      </AnatomyPartGroup>

      {/* Saraf Tepi */}
      <AnatomyPartGroup
        meshName="mesh_nerve_peripheral_nerves"
        basePosition={[0, -0.35, -0.05]}
        explodeOffset={[0, -0.25, 0.35]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            {[-0.65, -0.25, 0.15, 0.45].map((y, idx) => (
              <group key={idx} position={[0, y, 0]}>
                <mesh position={[-0.38, -0.08, 0]} rotation={[0, 0, 1.25]}>
                  <cylinderGeometry args={[0.016, 0.012, 0.78, 10]} />
                  <meshStandardMaterial color="#facc15" emissive={emissive} emissiveIntensity={emissiveIntensity} />
                </mesh>
                <mesh position={[0.38, -0.08, 0]} rotation={[0, 0, -1.25]}>
                  <cylinderGeometry args={[0.016, 0.012, 0.78, 10]} />
                  <meshStandardMaterial color="#facc15" emissive={emissive} emissiveIntensity={emissiveIntensity} />
                </mesh>
              </group>
            ))}
          </group>
        )}
      </AnatomyPartGroup>
    </group>
  );
}
