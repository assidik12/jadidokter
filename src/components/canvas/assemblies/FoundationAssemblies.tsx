"use client";

import { AnatomyPartGroup, useAnatomyHover } from "@/components/canvas/assemblies/AnatomyPart";
import { useGameStore } from "@/stores/useGameStore";

export function ReproductiveAssembly() {
  const { hoveredMesh, setHoveredMesh } = useAnatomyHover();
  const reproFilter = useGameStore((s) => s.reproFilter);

  const showMale = reproFilter === "ALL" || reproFilter === "MALE";
  const showFemale = reproFilter === "ALL" || reproFilter === "FEMALE";
  const maleX = reproFilter === "MALE" ? 0 : -0.75;
  const femaleX = reproFilter === "FEMALE" ? 0 : 0.75;

  return (
    <group name="reproductive_assembly">
      {showMale && (
        <group name="repro_male_group">
          <AnatomyPartGroup
            meshName="mesh_repro_testis"
            basePosition={[maleX, -0.52, 0]}
            explodeOffset={[-0.35, -0.35, 0.25]}
            hoveredMesh={hoveredMesh}
            setHoveredMesh={setHoveredMesh}
          >
            {({ emissive, emissiveIntensity }) => (
              <group>
                <mesh position={[-0.14, 0, 0]} castShadow>
                  <sphereGeometry args={[0.14, 18, 18]} />
                  <meshStandardMaterial color="#38bdf8" emissive={emissive} emissiveIntensity={emissiveIntensity} />
                </mesh>
                <mesh position={[0.14, 0, 0]} castShadow>
                  <sphereGeometry args={[0.14, 18, 18]} />
                  <meshStandardMaterial color="#38bdf8" emissive={emissive} emissiveIntensity={emissiveIntensity} />
                </mesh>
              </group>
            )}
          </AnatomyPartGroup>

          <AnatomyPartGroup
            meshName="mesh_repro_vas_deferens"
            basePosition={[maleX, 0.15, 0]}
            explodeOffset={[-0.35, 0.25, 0.25]}
            hoveredMesh={hoveredMesh}
            setHoveredMesh={setHoveredMesh}
          >
            {({ emissive, emissiveIntensity }) => (
              <group>
                <mesh position={[0, 0.16, 0]} castShadow>
                  <sphereGeometry args={[0.16, 18, 18]} />
                  <meshStandardMaterial color="#0ea5e9" emissive={emissive} emissiveIntensity={emissiveIntensity} />
                </mesh>
                <mesh position={[-0.14, -0.18, 0]} castShadow>
                  <cylinderGeometry args={[0.035, 0.035, 0.68, 12]} />
                  <meshStandardMaterial color="#7dd3fc" emissive={emissive} emissiveIntensity={emissiveIntensity} />
                </mesh>
                <mesh position={[0.14, -0.18, 0]} castShadow>
                  <cylinderGeometry args={[0.035, 0.035, 0.68, 12]} />
                  <meshStandardMaterial color="#7dd3fc" emissive={emissive} emissiveIntensity={emissiveIntensity} />
                </mesh>
              </group>
            )}
          </AnatomyPartGroup>
        </group>
      )}

      {showFemale && (
        <group name="repro_female_group">
          <AnatomyPartGroup
            meshName="mesh_repro_uterus"
            basePosition={[femaleX, -0.2, 0]}
            explodeOffset={[0.35, -0.25, 0.25]}
            hoveredMesh={hoveredMesh}
            setHoveredMesh={setHoveredMesh}
          >
            {({ emissive, emissiveIntensity }) => (
              <mesh scale={[1.1, 1.35, 0.75]} castShadow>
                <coneGeometry args={[0.26, 0.56, 20]} />
                <meshStandardMaterial color="#ec4899" emissive={emissive} emissiveIntensity={emissiveIntensity} />
              </mesh>
            )}
          </AnatomyPartGroup>

          <AnatomyPartGroup
            meshName="mesh_repro_fallopian"
            basePosition={[femaleX, 0.28, 0]}
            explodeOffset={[0.35, 0.35, 0.25]}
            hoveredMesh={hoveredMesh}
            setHoveredMesh={setHoveredMesh}
          >
            {({ emissive, emissiveIntensity }) => (
              <group>
                <mesh position={[-0.28, 0, 0]} rotation={[0, 0, 1.3]} castShadow>
                  <capsuleGeometry args={[0.045, 0.42, 10, 16]} />
                  <meshStandardMaterial color="#f472b6" emissive={emissive} emissiveIntensity={emissiveIntensity} />
                </mesh>
                <mesh position={[0.28, 0, 0]} rotation={[0, 0, -1.3]} castShadow>
                  <capsuleGeometry args={[0.045, 0.42, 10, 16]} />
                  <meshStandardMaterial color="#f472b6" emissive={emissive} emissiveIntensity={emissiveIntensity} />
                </mesh>
              </group>
            )}
          </AnatomyPartGroup>

          <AnatomyPartGroup
            meshName="mesh_repro_ovary"
            basePosition={[femaleX, 0.08, 0]}
            explodeOffset={[0.55, 0.1, 0.3]}
            hoveredMesh={hoveredMesh}
            setHoveredMesh={setHoveredMesh}
          >
            {({ emissive, emissiveIntensity }) => (
              <group>
                <mesh position={[-0.46, 0, 0]} castShadow>
                  <sphereGeometry args={[0.12, 16, 16]} />
                  <meshStandardMaterial color="#fbbf24" emissive={emissive} emissiveIntensity={emissiveIntensity} />
                </mesh>
                <mesh position={[0.46, 0, 0]} castShadow>
                  <sphereGeometry args={[0.12, 16, 16]} />
                  <meshStandardMaterial color="#fbbf24" emissive={emissive} emissiveIntensity={emissiveIntensity} />
                </mesh>
              </group>
            )}
          </AnatomyPartGroup>
        </group>
      )}
    </group>
  );
}

export function LymphaticAssembly() {
  const { hoveredMesh, setHoveredMesh } = useAnatomyHover();

  return (
    <group name="lymphatic_assembly">
      {/* Pembuluh Limfe */}
      <AnatomyPartGroup
        meshName="mesh_lymph_vessels"
        basePosition={[0, 0.05, -0.05]}
        explodeOffset={[0, 0, -0.4]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            <mesh castShadow>
              <cylinderGeometry args={[0.04, 0.04, 1.9, 14]} />
              <meshStandardMaterial color="#22c55e" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
            <mesh position={[0, 0.4, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.03, 0.03, 1.2, 12]} />
              <meshStandardMaterial color="#22c55e" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
          </group>
        )}
      </AnatomyPartGroup>

      {/* Nodus Limfatikus */}
      <AnatomyPartGroup
        meshName="mesh_lymph_nodes"
        basePosition={[-0.35, 0.72, 0.08]}
        explodeOffset={[-0.45, 0.25, 0.35]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            {[
              [0, 0, 0],
              [0.7, 0, 0],
              [0.12, -0.15, 0],
              [0.58, -0.15, 0],
            ].map(([x, y, z], idx) => (
              <mesh key={idx} position={[x, y, z]} castShadow>
                <sphereGeometry args={[0.085, 16, 16]} />
                <meshStandardMaterial color="#4ade80" emissive={emissive} emissiveIntensity={emissiveIntensity} />
              </mesh>
            ))}
          </group>
        )}
      </AnatomyPartGroup>

      {/* Timus */}
      <AnatomyPartGroup
        meshName="mesh_lymph_thymus"
        basePosition={[0, 0.55, 0.14]}
        explodeOffset={[0, 0.2, 0.55]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh scale={[1.1, 1.2, 0.65]} castShadow>
            <sphereGeometry args={[0.2, 18, 18]} />
            <meshStandardMaterial color="#a3e635" emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Limpa (Lien) */}
      <AnatomyPartGroup
        meshName="mesh_lymph_spleen"
        basePosition={[0.6, 0.15, 0.04]}
        explodeOffset={[0.65, 0.1, 0.35]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh rotation={[0, 0, 0.3]} scale={[0.9, 1.35, 0.7]} castShadow>
            <capsuleGeometry args={[0.2, 0.22, 12, 18]} />
            <meshStandardMaterial color="#9f1239" emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Sumsum Tulang Merah */}
      <AnatomyPartGroup
        meshName="mesh_lymph_bone_marrow"
        basePosition={[-0.5, -0.65, 0.04]}
        explodeOffset={[-0.65, -0.35, 0.25]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            <mesh>
              <capsuleGeometry args={[0.14, 0.72, 10, 16]} />
              <meshStandardMaterial color="#f1f5f9" transparent opacity={0.55} />
            </mesh>
            <mesh castShadow>
              <capsuleGeometry args={[0.075, 0.62, 10, 16]} />
              <meshStandardMaterial color="#dc2626" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
          </group>
        )}
      </AnatomyPartGroup>
    </group>
  );
}

export function IntegumentAssembly() {
  const { hoveredMesh, setHoveredMesh } = useAnatomyHover();

  return (
    <group name="integument_assembly">
      {/* Epidermis */}
      <AnatomyPartGroup
        meshName="mesh_skin_epidermis"
        basePosition={[0, 0.52, 0]}
        explodeOffset={[0, 0.6, 0]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh castShadow receiveShadow>
            <boxGeometry args={[2.1, 0.24, 1.4]} />
            <meshStandardMaterial color="#f3c6a5" roughness={0.55} emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Dermis */}
      <AnatomyPartGroup
        meshName="mesh_skin_dermis"
        basePosition={[0, 0.02, 0]}
        explodeOffset={[0, 0, 0]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh castShadow receiveShadow>
            <boxGeometry args={[2.1, 0.68, 1.4]} />
            <meshStandardMaterial color="#fb7185" roughness={0.45} emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Hipodermis */}
      <AnatomyPartGroup
        meshName="mesh_skin_hypodermis"
        basePosition={[0, -0.58, 0]}
        explodeOffset={[0, -0.6, 0]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh castShadow receiveShadow>
            <boxGeometry args={[2.1, 0.44, 1.4]} />
            <meshStandardMaterial color="#facc15" roughness={0.4} emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Kelenjar Keringat & Folikel Rambut */}
      <AnatomyPartGroup
        meshName="mesh_skin_sweat_gland"
        basePosition={[-0.35, 0.25, 0.22]}
        explodeOffset={[-0.3, 0.25, 0.65]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            {/* Folikel & Batang Rambut */}
            <mesh position={[0, 0.35, 0]} rotation={[0, 0, 0.12]} castShadow>
              <cylinderGeometry args={[0.035, 0.045, 0.95, 12]} />
              <meshStandardMaterial color="#451a03" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
            {/* Kelenjar Keringat */}
            <mesh position={[0.45, -0.25, 0.15]} castShadow>
              <torusGeometry args={[0.1, 0.035, 10, 20]} />
              <meshStandardMaterial color="#38bdf8" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
          </group>
        )}
      </AnatomyPartGroup>
    </group>
  );
}

export function FullBodyAssembly() {
  const { hoveredMesh, setHoveredMesh } = useAnatomyHover();

  return (
    <group name="full_body_assembly">
      {/* Kepala & Leher */}
      <AnatomyPartGroup
        meshName="mesh_body_head_neck"
        basePosition={[0, 1.45, 0]}
        explodeOffset={[0, 0.65, 0]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            <mesh position={[0, 0.12, 0]} castShadow>
              <sphereGeometry args={[0.3, 22, 22]} />
              <meshStandardMaterial color="#f59e0b" roughness={0.4} emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
            <mesh position={[0, -0.22, 0]} castShadow>
              <cylinderGeometry args={[0.13, 0.15, 0.24, 16]} />
              <meshStandardMaterial color="#fbbf24" roughness={0.4} emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
          </group>
        )}
      </AnatomyPartGroup>

      {/* Toraks (Dada) */}
      <AnatomyPartGroup
        meshName="mesh_body_thorax"
        basePosition={[0, 0.58, 0]}
        explodeOffset={[0, 0.25, 0.35]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh scale={[1.15, 1.0, 0.72]} castShadow>
            <boxGeometry args={[0.88, 0.68, 0.55]} />
            <meshStandardMaterial color="#e11d48" roughness={0.4} emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Abdomen (Perut) */}
      <AnatomyPartGroup
        meshName="mesh_body_abdomen"
        basePosition={[0, -0.05, 0]}
        explodeOffset={[0, 0, 0.35]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh scale={[1.05, 1.0, 0.7]} castShadow>
            <boxGeometry args={[0.82, 0.52, 0.52]} />
            <meshStandardMaterial color="#10b981" roughness={0.42} emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Pelvis (Panggul) */}
      <AnatomyPartGroup
        meshName="mesh_body_pelvis"
        basePosition={[0, -0.55, 0]}
        explodeOffset={[0, -0.25, 0.35]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh scale={[1.12, 0.85, 0.72]} castShadow>
            <boxGeometry args={[0.82, 0.38, 0.52]} />
            <meshStandardMaterial color="#8b5cf6" roughness={0.42} emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Anggota Gerak Atas (Kanan & Kiri) */}
      <AnatomyPartGroup
        meshName="mesh_body_upper_limbs"
        basePosition={[0, 0.22, 0]}
        explodeOffset={[0, 0.15, -0.35]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            <mesh position={[-0.72, 0, 0]} rotation={[0, 0, 0.1]} castShadow>
              <capsuleGeometry args={[0.12, 0.95, 10, 18]} />
              <meshStandardMaterial color="#38bdf8" roughness={0.4} emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
            <mesh position={[0.72, 0, 0]} rotation={[0, 0, -0.1]} castShadow>
              <capsuleGeometry args={[0.12, 0.95, 10, 18]} />
              <meshStandardMaterial color="#38bdf8" roughness={0.4} emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
          </group>
        )}
      </AnatomyPartGroup>

      {/* Anggota Gerak Bawah (Kanan & Kiri) */}
      <AnatomyPartGroup
        meshName="mesh_body_lower_limbs"
        basePosition={[0, -1.32, 0]}
        explodeOffset={[0, -0.55, 0]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            <mesh position={[-0.25, 0, 0]} castShadow>
              <capsuleGeometry args={[0.15, 1.05, 10, 18]} />
              <meshStandardMaterial color="#64748b" roughness={0.42} emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
            <mesh position={[0.25, 0, 0]} castShadow>
              <capsuleGeometry args={[0.15, 1.05, 10, 18]} />
              <meshStandardMaterial color="#64748b" roughness={0.42} emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
          </group>
        )}
      </AnatomyPartGroup>
    </group>
  );
}
