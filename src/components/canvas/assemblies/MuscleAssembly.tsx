"use client";

import { AnatomyPartGroup, useAnatomyHover } from "@/components/canvas/assemblies/AnatomyPart";

export function MuscleAssembly() {
  const { hoveredMesh, setHoveredMesh } = useAnatomyHover();

  return (
    <group name="muscle_assembly">
      {/* 3 Jenis Jaringan Otot (Plaque perbandingan di atas) */}
      <AnatomyPartGroup
        meshName="mesh_muscle_type_skeletal"
        basePosition={[-1.15, 1.25, 0]}
        explodeOffset={[-0.35, 0.35, 0]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            <mesh castShadow>
              <cylinderGeometry args={[0.18, 0.18, 0.48, 20]} />
              <meshStandardMaterial color="#dc2626" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
            {[-0.14, 0, 0.14].map((y, idx) => (
              <mesh key={idx} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.185, 0.015, 8, 20]} />
                <meshStandardMaterial color="#fecaca" />
              </mesh>
            ))}
          </group>
        )}
      </AnatomyPartGroup>

      <AnatomyPartGroup
        meshName="mesh_muscle_type_smooth"
        basePosition={[0, 1.25, 0]}
        explodeOffset={[0, 0.4, 0]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh rotation={[0, 0, Math.PI / 2]} scale={[1, 2.2, 1]} castShadow>
            <sphereGeometry args={[0.16, 20, 20]} />
            <meshStandardMaterial color="#fb7185" emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      <AnatomyPartGroup
        meshName="mesh_muscle_type_cardiac"
        basePosition={[1.15, 1.25, 0]}
        explodeOffset={[0.35, 0.35, 0]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            <mesh rotation={[0, 0, 0.3]} castShadow>
              <capsuleGeometry args={[0.11, 0.34, 8, 16]} />
              <meshStandardMaterial color="#b91c1c" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
            <mesh position={[0.1, 0.05, 0]} rotation={[0, 0, -0.5]} castShadow>
              <capsuleGeometry args={[0.09, 0.28, 8, 16]} />
              <meshStandardMaterial color="#b91c1c" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
          </group>
        )}
      </AnatomyPartGroup>

      {/* Otot Dada Besar (Pectoralis Major) */}
      <AnatomyPartGroup
        meshName="mesh_muscle_pectoralis_major"
        basePosition={[0, 0.4, 0.2]}
        explodeOffset={[0, 0.15, 0.55]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            <mesh position={[-0.28, 0, 0]} scale={[1.2, 0.85, 0.45]} castShadow>
              <sphereGeometry args={[0.28, 20, 20]} />
              <meshStandardMaterial color="#dc2626" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
            <mesh position={[0.28, 0, 0]} scale={[1.2, 0.85, 0.45]} castShadow>
              <sphereGeometry args={[0.28, 20, 20]} />
              <meshStandardMaterial color="#dc2626" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
          </group>
        )}
      </AnatomyPartGroup>

      {/* Otot Biseps Lengan */}
      <AnatomyPartGroup
        meshName="mesh_muscle_biceps_brachii"
        basePosition={[-0.86, 0.12, 0.12]}
        explodeOffset={[-0.65, 0.1, 0.35]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh rotation={[0, 0, 0.14]} castShadow>
            <capsuleGeometry args={[0.13, 0.42, 10, 18]} />
            <meshStandardMaterial color="#ef4444" emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Otot Triseps Lengan */}
      <AnatomyPartGroup
        meshName="mesh_muscle_triceps_brachii"
        basePosition={[0.86, 0.12, -0.14]}
        explodeOffset={[0.65, 0.1, -0.35]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh rotation={[0, 0, -0.14]} castShadow>
            <capsuleGeometry args={[0.13, 0.44, 10, 18]} />
            <meshStandardMaterial color="#b91c1c" emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Otot Diafragma */}
      <AnatomyPartGroup
        meshName="mesh_muscle_diaphragm"
        basePosition={[0, 0.04, -0.02]}
        explodeOffset={[0, 0.05, -0.45]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh scale={[1.25, 0.4, 0.7]} castShadow>
            <sphereGeometry args={[0.45, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#991b1b" emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Otot Perut Lurus (Rectus Abdominis) */}
      <AnatomyPartGroup
        meshName="mesh_muscle_rectus_abdominis"
        basePosition={[0, -0.28, 0.18]}
        explodeOffset={[0, -0.05, 0.55]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            {[-0.14, 0.02, 0.18].map((y, idx) => (
              <group key={idx} position={[0, y, 0]}>
                <mesh position={[-0.12, 0, 0]} castShadow>
                  <boxGeometry args={[0.19, 0.13, 0.09]} />
                  <meshStandardMaterial color="#dc2626" emissive={emissive} emissiveIntensity={emissiveIntensity} />
                </mesh>
                <mesh position={[0.12, 0, 0]} castShadow>
                  <boxGeometry args={[0.19, 0.13, 0.09]} />
                  <meshStandardMaterial color="#dc2626" emissive={emissive} emissiveIntensity={emissiveIntensity} />
                </mesh>
              </group>
            ))}
          </group>
        )}
      </AnatomyPartGroup>

      {/* Otot Kuadrisep Paha */}
      <AnatomyPartGroup
        meshName="mesh_muscle_quadriceps_femoris"
        basePosition={[-0.34, -0.92, 0.1]}
        explodeOffset={[-0.45, -0.35, 0.3]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <mesh castShadow>
            <capsuleGeometry args={[0.17, 0.56, 12, 18]} />
            <meshStandardMaterial color="#ef4444" emissive={emissive} emissiveIntensity={emissiveIntensity} />
          </mesh>
        )}
      </AnatomyPartGroup>

      {/* Otot Betis (Gastroknemius) */}
      <AnatomyPartGroup
        meshName="mesh_muscle_gastrocnemius"
        basePosition={[0.34, -1.25, -0.12]}
        explodeOffset={[0.45, -0.5, -0.3]}
        hoveredMesh={hoveredMesh}
        setHoveredMesh={setHoveredMesh}
      >
        {({ emissive, emissiveIntensity }) => (
          <group>
            <mesh castShadow>
              <capsuleGeometry args={[0.14, 0.42, 10, 18]} />
              <meshStandardMaterial color="#b91c1c" emissive={emissive} emissiveIntensity={emissiveIntensity} />
            </mesh>
            <mesh position={[0, -0.32, 0]}>
              <cylinderGeometry args={[0.045, 0.045, 0.25, 12]} />
              <meshStandardMaterial color="#f8fafc" />
            </mesh>
          </group>
        )}
      </AnatomyPartGroup>
    </group>
  );
}
