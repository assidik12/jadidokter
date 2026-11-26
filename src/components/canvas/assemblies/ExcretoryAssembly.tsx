"use client";

import { AnatomyPartGroup, useAnatomyHover } from "@/components/canvas/assemblies/AnatomyPart";

export function ExcretoryAssembly() {
  const { hoveredMesh, setHoveredMesh } = useAnatomyHover();

  return (
    <group name="excretory_assembly">
      {/* Ginjal Kanan & Kiri */}
      <AnatomyPartGroup
        meshName="mesh_excretory_kidney_left"
        basePosition={[0.62, 0.55, 0]}
        explodeOffset={[0.55, 0.25, 0]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            <mesh scale={[0.85, 1.25, 0.65]} castShadow>
              <capsuleGeometry args={[0.24, 0.28, 14, 22]} />
              <meshStandardMaterial color="#9f1239" roughness={0.4} emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
            <mesh position={[-1.24, -0.08, 0]} scale={[0.85, 1.25, 0.65]} castShadow>
              <capsuleGeometry args={[0.24, 0.28, 14, 22]} />
              <meshStandardMaterial color="#9f1239" roughness={0.4} emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
          </group>
        )}
      </AnatomyPartGroup>

      {/* Pelvis Renalis */}
      <AnatomyPartGroup
        meshName="mesh_excretory_renal_pelvis"
        basePosition={[-0.45, 0.47, 0.12]}
        explodeOffset={[-0.45, 0.2, 0.45]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh rotation={[0, 0, -Math.PI / 2]} castShadow>
            <coneGeometry args={[0.14, 0.26, 16]} />
            <meshStandardMaterial color="#fde047" roughness={0.35} emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Unit Nefron Diperbesar (Sisi Kiri): Glomerulus & Kapsul Bowman */}
      <AnatomyPartGroup
        meshName="mesh_excretory_glomerulus"
        basePosition={[-1.35, 0.65, 0.2]}
        explodeOffset={[-0.65, 0.35, 0.4]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            <mesh>
              <sphereGeometry args={[0.16, 18, 18]} />
              <meshStandardMaterial color="#ef4444" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <sphereGeometry args={[0.24, 18, 18, 0, Math.PI * 1.4]} />
              <meshStandardMaterial
                color="#fef08a"
                transparent
                opacity={0.55}
                emissive={emissive}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
          </group>
        )}
      </AnatomyPartGroup>

      {/* Tubulus Kontortus & Lengkung Henle */}
      <AnatomyPartGroup
        meshName="mesh_excretory_nephron_tubule"
        basePosition={[-1.35, 0.1, 0.2]}
        explodeOffset={[-0.65, -0.15, 0.4]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            <mesh position={[-0.08, 0.15, 0]} castShadow>
              <cylinderGeometry args={[0.045, 0.045, 0.65, 14]} />
              <meshStandardMaterial color="#f59e0b" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
            <mesh position={[0.08, 0.15, 0]} castShadow>
              <cylinderGeometry args={[0.045, 0.045, 0.65, 14]} />
              <meshStandardMaterial color="#f59e0b" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
            <mesh position={[0, -0.18, 0]} rotation={[0, 0, Math.PI]} castShadow>
              <torusGeometry args={[0.08, 0.042, 12, 20, Math.PI]} />
              <meshStandardMaterial color="#fbbf24" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
          </group>
        )}
      </AnatomyPartGroup>

      {/* Ureter */}
      <AnatomyPartGroup
        meshName="mesh_excretory_ureter"
        basePosition={[0, -0.15, 0]}
        explodeOffset={[0, -0.1, 0.35]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            <mesh position={[-0.36, 0, 0]} rotation={[0, 0, 0.22]} castShadow>
              <cylinderGeometry args={[0.038, 0.038, 1.15, 14]} />
              <meshStandardMaterial color="#fde047" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
            <mesh position={[0.36, 0, 0]} rotation={[0, 0, -0.22]} castShadow>
              <cylinderGeometry args={[0.038, 0.038, 1.15, 14]} />
              <meshStandardMaterial color="#fde047" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
          </group>
        )}
      </AnatomyPartGroup>

      {/* Kandung Kemih */}
      <AnatomyPartGroup
        meshName="mesh_excretory_bladder"
        basePosition={[0, -0.88, 0.06]}
        explodeOffset={[0, -0.45, 0.35]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh scale={[1.1, 0.95, 0.85]} castShadow>
            <sphereGeometry args={[0.32, 22, 22]} />
            <meshStandardMaterial color="#fb7185" roughness={0.35} emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Uretra */}
      <AnatomyPartGroup
        meshName="mesh_excretory_urethra"
        basePosition={[0, -1.28, 0.06]}
        explodeOffset={[0, -0.75, 0.35]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh castShadow>
            <cylinderGeometry args={[0.045, 0.04, 0.3, 14]} />
            <meshStandardMaterial color="#f43f5e" emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>
    </group>
  );
}
