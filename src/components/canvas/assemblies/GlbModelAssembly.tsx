"use client";

import { useGLTF } from "@react-three/drei";
import { type ThreeEvent, useFrame } from "@react-three/fiber";
import {
  Component,
  type ReactNode,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import * as THREE from "three";
import { soundManager } from "@/lib/audio/soundManager";
import { useGameStore } from "@/stores/useGameStore";

interface GlbErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface GlbErrorBoundaryState {
  hasError: boolean;
}

class GlbErrorBoundary extends Component<
  GlbErrorBoundaryProps,
  GlbErrorBoundaryState
> {
  constructor(props: GlbErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): GlbErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully fall back to procedural 3D assembly if external .glb fails to load
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface TrackedNode {
  meshName: string;
  object: THREE.Object3D;
  basePosition: THREE.Vector3;
  baseScale: THREE.Vector3;
  explodeOffset: THREE.Vector3;
  materials: THREE.MeshStandardMaterial[];
  baseOpacities: number[];
  isChamber: boolean;
  category: string | null;
}

function isContractMeshName(name: string | null | undefined): name is string {
  return Boolean(name && name.startsWith("mesh_") && !/^mesh_\d+$/.test(name));
}

function findContractMeshName(obj: THREE.Object3D | null): string | null {
  let curr: THREE.Object3D | null = obj;
  while (curr) {
    if (isContractMeshName(curr.name)) {
      return curr.name;
    }
    // Also check userData if assigned during gltf serialization or scene preparation
    const userDataMesh = curr.userData?.meshName as string | undefined;
    if (isContractMeshName(userDataMesh)) {
      return userDataMesh;
    }
    curr = curr.parent;
  }
  return null;
}

function GlbBloodFlowParticles() {
  const physiologyAnim = useGameStore((s) => s.physiologyAnim);
  const particleRefs = useRef<(THREE.Mesh | null)[]>([]);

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
    <group name="glb_blood_flow_particles">
      {Array.from({ length: 12 }).map((_, i) => {
        const isPulmonary = i < 6;
        return (
          <mesh
            key={i}
            ref={(el) => {
              particleRefs.current[i] = el;
            }}
          >
            <sphereGeometry args={[0.055, 12, 12]} />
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

function prepareClonedScene(source: THREE.Group): {
  root: THREE.Group;
  nodes: TrackedNode[];
} {
  const root = source.clone(true);
  const nodes: TrackedNode[] = [];

  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }

    if (isContractMeshName(obj.name)) {
      const mats: THREE.MeshStandardMaterial[] = [];
      const baseOpacities: number[] = [];

      obj.traverse((child) => {
        // Tag child meshes with parent's contract meshName so raycasting on child resolves instantly
        child.userData = { ...child.userData, meshName: obj.name };

        if (child instanceof THREE.Mesh && child.material) {
          const clonedMat = (
            child.material as THREE.MeshStandardMaterial
          ).clone();
          child.material = clonedMat;
          mats.push(clonedMat);
          baseOpacities.push(clonedMat.opacity ?? 1);
        }
      });

      const rawExplode = obj.userData?.explodeOffset as
        | [number, number, number]
        | undefined;
      const explodeVec = rawExplode
        ? new THREE.Vector3(rawExplode[0], rawExplode[1], rawExplode[2])
        : obj.position.clone().multiplyScalar(0.8);

      nodes.push({
        meshName: obj.name,
        object: obj,
        basePosition: obj.position.clone(),
        baseScale: obj.scale.clone(),
        explodeOffset: explodeVec,
        materials: mats,
        baseOpacities,
        isChamber: Boolean(obj.userData?.isChamber),
        category: (obj.userData?.category as string | null) ?? null,
      });
    }
  });

  return { root, nodes };
}

function stepGlbNodes(
  nodes: TrackedNode[],
  params: {
    t: number;
    slug: string;
    selectedMesh: string | null;
    hoveredMesh: string | null;
    explodeFactor: number;
    physiologyAnim: boolean;
    reproFilter: string;
  }
) {
  const {
    t,
    slug,
    selectedMesh,
    hoveredMesh,
    explodeFactor,
    physiologyAnim,
    reproFilter,
  } = params;
  const breath = (Math.sin(t * 1.55) + 1) * 0.5;
  const heartPulse = 1 + Math.sin(t * 5.2) * 0.035;

  for (const item of nodes) {
    const isSelected = selectedMesh === item.meshName;
    const isHovered = hoveredMesh === item.meshName;

    let targetX = item.basePosition.x + item.explodeOffset.x * explodeFactor;
    let targetY = item.basePosition.y + item.explodeOffset.y * explodeFactor;
    const targetZ = item.basePosition.z + item.explodeOffset.z * explodeFactor;

    if (slug === "reproduksi") {
      const isMale =
        item.category === "REPRO_MALE" ||
        item.meshName.includes("testis") ||
        item.meshName.includes("vas_deferens");
      const isFemale = !isMale;

      if (reproFilter === "MALE") {
        item.object.visible = isMale;
        if (isMale) targetX = item.explodeOffset.x * explodeFactor;
      } else if (reproFilter === "FEMALE") {
        item.object.visible = isFemale;
        if (isFemale) targetX = item.explodeOffset.x * explodeFactor;
      } else {
        item.object.visible = true;
      }
    }

    item.object.scale.copy(item.baseScale);
    if (physiologyAnim && slug === "pernapasan") {
      if (
        item.meshName === "mesh_resp_right_lung" ||
        item.meshName === "mesh_resp_left_lung"
      ) {
        item.object.scale.multiplyScalar(1 + breath * 0.095);
      } else if (item.meshName === "mesh_resp_alveolus") {
        item.object.scale.multiplyScalar(1 + breath * 0.14);
      } else if (item.meshName === "mesh_resp_diaphragm") {
        targetY -= breath * 0.16;
        item.object.scale.y = item.baseScale.y * (1 - breath * 0.25);
      }
    } else if (physiologyAnim && slug === "jantung" && item.isChamber) {
      item.object.scale.multiplyScalar(heartPulse);
    }

    item.object.position.set(targetX, targetY, targetZ);

    item.materials.forEach((mat, idx) => {
      if (isSelected) {
        mat.emissive.set("#facc15");
        mat.emissiveIntensity = 0.52;
      } else if (isHovered) {
        mat.emissive.set("#38bdf8");
        mat.emissiveIntensity = 0.32;
      } else {
        mat.emissive.set("#000000");
        mat.emissiveIntensity = 0;
      }

      if (item.isChamber) {
        const nextOpacity = Math.max(0.55, 1 - explodeFactor * 0.45);
        mat.transparent = explodeFactor > 0.05;
        mat.opacity = nextOpacity;
      } else {
        mat.opacity = item.baseOpacities[idx] ?? 1;
      }
    });
  }
}

interface GlbSceneLoadedProps {
  url: string;
  slug: string;
}

function GlbSceneLoaded({ url, slug }: GlbSceneLoadedProps) {
  const gltf = useGLTF(url);
  const selectedMesh = useGameStore((s) => s.selectedMesh);
  const setSelectedMesh = useGameStore((s) => s.setSelectedMesh);
  const explodeFactor = useGameStore((s) => s.explodeFactor);
  const physiologyAnim = useGameStore((s) => s.physiologyAnim);
  const reproFilter = useGameStore((s) => s.reproFilter);

  const [hoveredMesh, setHoveredMesh] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.cursor = hoveredMesh ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hoveredMesh]);

  const prepared = useMemo(
    () => prepareClonedScene(gltf.scene),
    [gltf.scene]
  );

  useFrame(({ clock }) => {
    stepGlbNodes(prepared.nodes, {
      t: clock.getElapsedTime(),
      slug,
      selectedMesh,
      hoveredMesh,
      explodeFactor,
      physiologyAnim,
      reproFilter,
    });
  });

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    const found = findContractMeshName(event.object);
    if (found) {
      event.stopPropagation();
      setSelectedMesh(found);
      soundManager.playSelect();
    }
  };

  const handlePointerOver = (event: ThreeEvent<PointerEvent>) => {
    const found = findContractMeshName(event.object);
    if (found) {
      event.stopPropagation();
      setHoveredMesh(found);
    }
  };

  const handlePointerOut = (event: ThreeEvent<PointerEvent>) => {
    const found = findContractMeshName(event.object);
    if (found) {
      event.stopPropagation();
      setHoveredMesh((prev) => (prev === found ? null : prev));
    }
  };

  return (
    <group name={`glb_assembly_${slug}`}>
      <primitive
        object={prepared.root}
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      />
      {slug === "jantung" && <GlbBloodFlowParticles />}
    </group>
  );
}

export interface GlbModelAssemblyProps {
  glbUrl: string;
  slug: string;
  fallback: ReactNode;
}

export function GlbModelAssembly({
  glbUrl,
  slug,
  fallback,
}: GlbModelAssemblyProps) {
  const cdnBase = process.env.NEXT_PUBLIC_ASSET_CDN_URL?.replace(/\/$/, "");
  const resolvedUrl =
    cdnBase && cdnBase !== "" && glbUrl.startsWith("/")
      ? `${cdnBase}${glbUrl}`
      : glbUrl;

  return (
    <GlbErrorBoundary key={resolvedUrl} fallback={fallback}>
      <Suspense fallback={fallback}>
        <GlbSceneLoaded url={resolvedUrl} slug={slug} />
      </Suspense>
    </GlbErrorBoundary>
  );
}
