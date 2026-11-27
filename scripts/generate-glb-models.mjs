import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as THREE from "three";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, "..", "public", "models");

/**
 * Standards-compliant Binary glTF 2.0 (.glb) serializer for Three.js Scenes.
 * Supports hierarchical Groups (named `mesh_*`) containing multiple child Meshes.
 */
function exportSceneToGlbBuffer(scene) {
  scene.updateMatrixWorld(true);

  const bufferChunks = [];
  let byteOffset = 0;

  const bufferViews = [];
  const accessors = [];
  const materials = [];
  const meshes = [];
  const nodes = [];

  function appendTypedArray(typedArray, target) {
    const rawBuffer = Buffer.from(
      typedArray.buffer,
      typedArray.byteOffset,
      typedArray.byteLength
    );
    const pad = (4 - (rawBuffer.length % 4)) % 4;
    const padded =
      pad > 0 ? Buffer.concat([rawBuffer, Buffer.alloc(pad)]) : rawBuffer;

    const viewIndex = bufferViews.length;
    bufferViews.push({
      buffer: 0,
      byteOffset,
      byteLength: rawBuffer.length,
      ...(target ? { target } : {}),
    });

    bufferChunks.push(padded);
    byteOffset += padded.length;
    return viewIndex;
  }

  function hexToRgba(hex, opacity = 1) {
    const c = new THREE.Color(hex);
    return [c.r, c.g, c.b, opacity];
  }

  function serializeMesh(threeMesh) {
    const geom = threeMesh.geometry;
    const posAttr = geom.getAttribute("position");
    const normAttr = geom.getAttribute("normal");
    const indexAttr = geom.getIndex();

    const posArray = new Float32Array(posAttr.count * 3);
    const min = [Infinity, Infinity, Infinity];
    const max = [-Infinity, -Infinity, -Infinity];

    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      const z = posAttr.getZ(i);
      posArray[i * 3] = x;
      posArray[i * 3 + 1] = y;
      posArray[i * 3 + 2] = z;
      if (x < min[0]) min[0] = x;
      if (y < min[1]) min[1] = y;
      if (z < min[2]) min[2] = z;
      if (x > max[0]) max[0] = x;
      if (y > max[1]) max[1] = y;
      if (z > max[2]) max[2] = z;
    }

    const posView = appendTypedArray(posArray, 34962);
    const posAccessor = accessors.length;
    accessors.push({
      bufferView: posView,
      componentType: 5126,
      count: posAttr.count,
      type: "VEC3",
      min,
      max,
    });

    let normAccessor;
    if (normAttr) {
      const normArray = new Float32Array(normAttr.count * 3);
      for (let i = 0; i < normAttr.count; i++) {
        normArray[i * 3] = normAttr.getX(i);
        normArray[i * 3 + 1] = normAttr.getY(i);
        normArray[i * 3 + 2] = normAttr.getZ(i);
      }
      const normView = appendTypedArray(normArray, 34962);
      normAccessor = accessors.length;
      accessors.push({
        bufferView: normView,
        componentType: 5126,
        count: normAttr.count,
        type: "VEC3",
      });
    }

    let indicesAccessor;
    if (indexAttr) {
      const idxArray = new Uint32Array(indexAttr.count);
      for (let i = 0; i < indexAttr.count; i++) {
        idxArray[i] = indexAttr.getX(i);
      }
      const idxView = appendTypedArray(idxArray, 34963);
      indicesAccessor = accessors.length;
      accessors.push({
        bufferView: idxView,
        componentType: 5125,
        count: indexAttr.count,
        type: "SCALAR",
      });
    }

    const mat = threeMesh.material;
    const opacity = mat.opacity ?? 1;
    const matIndex = materials.length;
    materials.push({
      name: `${threeMesh.name || "part"}_mat_${matIndex}`,
      pbrMetallicRoughness: {
        baseColorFactor: hexToRgba(mat.color ?? "#e11d48", opacity),
        metallicFactor: mat.metalness ?? 0.08,
        roughnessFactor: mat.roughness ?? 0.36,
      },
      ...(opacity < 1 ? { alphaMode: "BLEND" } : {}),
    });

    const meshIndex = meshes.length;
    meshes.push({
      name: threeMesh.name || `subpart_${meshIndex}`,
      primitives: [
        {
          attributes: {
            POSITION: posAccessor,
            ...(normAccessor !== undefined ? { NORMAL: normAccessor } : {}),
          },
          ...(indicesAccessor !== undefined
            ? { indices: indicesAccessor }
            : {}),
          material: matIndex,
        },
      ],
    });

    return meshIndex;
  }

  function serializeNode(obj) {
    const node = {
      name: obj.name || undefined,
    };

    if (
      obj.position.x !== 0 ||
      obj.position.y !== 0 ||
      obj.position.z !== 0
    ) {
      node.translation = [obj.position.x, obj.position.y, obj.position.z];
    }

    if (
      obj.quaternion.x !== 0 ||
      obj.quaternion.y !== 0 ||
      obj.quaternion.z !== 0 ||
      obj.quaternion.w !== 1
    ) {
      node.rotation = [
        obj.quaternion.x,
        obj.quaternion.y,
        obj.quaternion.z,
        obj.quaternion.w,
      ];
    }

    if (obj.scale.x !== 1 || obj.scale.y !== 1 || obj.scale.z !== 1) {
      node.scale = [obj.scale.x, obj.scale.y, obj.scale.z];
    }

    if (obj.userData && Object.keys(obj.userData).length > 0) {
      node.extras = obj.userData;
    }

    if (obj.isMesh) {
      node.mesh = serializeMesh(obj);
    }

    const childIndices = [];
    for (const child of obj.children) {
      childIndices.push(serializeNode(child));
    }
    if (childIndices.length > 0) {
      node.children = childIndices;
    }

    const nodeIndex = nodes.length;
    nodes.push(node);
    return nodeIndex;
  }

  const rootChildren = [];
  for (const child of scene.children) {
    rootChildren.push(serializeNode(child));
  }

  const binBuffer = Buffer.concat(bufferChunks);

  const gltfJson = {
    asset: {
      version: "2.0",
      generator: "AnatomiQuest-3D-GLB-Pipeline",
    },
    scene: 0,
    scenes: [{ name: scene.name || "AnatomyScene", nodes: rootChildren }],
    nodes,
    meshes,
    materials,
    accessors,
    bufferViews,
    buffers: [{ byteLength: binBuffer.length }],
  };

  const jsonBufferRaw = Buffer.from(JSON.stringify(gltfJson), "utf8");
  const jsonPad = (4 - (jsonBufferRaw.length % 4)) % 4;
  const jsonBuffer =
    jsonPad > 0
      ? Buffer.concat([jsonBufferRaw, Buffer.alloc(jsonPad, 0x20)])
      : jsonBufferRaw;

  const totalLength = 12 + 8 + jsonBuffer.length + 8 + binBuffer.length;
  const header = Buffer.alloc(12);
  header.writeUInt32LE(0x46546c67, 0);
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(totalLength, 8);

  const jsonChunkHeader = Buffer.alloc(8);
  jsonChunkHeader.writeUInt32LE(jsonBuffer.length, 0);
  jsonChunkHeader.writeUInt32LE(0x4e4f534a, 4);

  const binChunkHeader = Buffer.alloc(8);
  binChunkHeader.writeUInt32LE(binBuffer.length, 0);
  binChunkHeader.writeUInt32LE(0x004e4942, 4);

  return Buffer.concat([
    header,
    jsonChunkHeader,
    jsonBuffer,
    binChunkHeader,
    binBuffer,
  ]);
}

function subMesh(geometry, color, options = {}) {
  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: options.roughness ?? 0.34,
    metalness: options.metalness ?? 0.08,
    opacity: options.opacity ?? 1,
    transparent: (options.opacity ?? 1) < 1,
  });
  const m = new THREE.Mesh(geometry, mat);
  if (options.position) m.position.set(...options.position);
  if (options.rotation) {
    m.rotation.set(...options.rotation);
    m.updateMatrix();
  }
  if (options.scale) m.scale.set(...options.scale);
  return m;
}

function makeGroupPart(
  meshName,
  position,
  explodeOffset,
  children,
  options = {}
) {
  const g = new THREE.Group();
  g.name = meshName;
  g.position.set(...position);
  if (options.rotation) {
    g.rotation.set(...options.rotation);
    g.updateMatrix();
  }
  if (options.scale) g.scale.set(...options.scale);
  g.userData = {
    meshName,
    explodeOffset,
    isChamber: Boolean(options.isChamber),
    category: options.category ?? null,
  };
  for (const child of children) {
    g.add(child);
  }
  return g;
}

function makePart(
  meshName,
  geometry,
  color,
  position,
  explodeOffset,
  options = {}
) {
  return makeGroupPart(
    meshName,
    position,
    explodeOffset,
    [subMesh(geometry, color, options)],
    options
  );
}

// ============================================================================
// 1. HEART (.glb) — Detailed Chambers, Branching Aorta, Bifurcated PA & Valves
// ============================================================================
function buildHeartScene() {
  const s = new THREE.Scene();
  s.name = "heart_glb";

  s.add(
    makeGroupPart(
      "mesh_heart_right_atrium",
      [-0.62, 0.34, 0.0],
      [-0.95, 0.45, 0.1],
      [
        subMesh(new THREE.SphereGeometry(0.39, 32, 32), "#1d4ed8", {
          scale: [1.0, 1.08, 0.95],
        }),
        subMesh(new THREE.SphereGeometry(0.18, 20, 20), "#1e40af", {
          position: [0.18, 0.16, 0.2],
          scale: [1.3, 0.8, 0.8],
        }),
      ],
      { isChamber: true }
    ),
    makeGroupPart(
      "mesh_heart_left_atrium",
      [0.62, 0.34, -0.04],
      [0.95, 0.45, -0.1],
      [
        subMesh(new THREE.SphereGeometry(0.38, 32, 32), "#e11d48", {
          scale: [1.04, 1.05, 0.94],
        }),
        subMesh(new THREE.SphereGeometry(0.16, 20, 20), "#be123c", {
          position: [-0.18, 0.14, 0.2],
          scale: [1.2, 0.8, 0.8],
        }),
      ],
      { isChamber: true }
    ),
    makePart(
      "mesh_heart_right_ventricle",
      new THREE.CapsuleGeometry(0.36, 0.72, 24, 32),
      "#2563eb",
      [-0.48, -0.52, 0.08],
      [-0.85, -0.65, 0.25],
      { rotation: [0, 0, 0.22], isChamber: true }
    ),
    makePart(
      "mesh_heart_left_ventricle",
      new THREE.CapsuleGeometry(0.43, 0.82, 24, 32),
      "#be123c",
      [0.48, -0.56, 0.04],
      [0.85, -0.65, 0.18],
      { rotation: [0, 0, -0.24], isChamber: true }
    ),
    makePart(
      "mesh_heart_septum",
      new THREE.BoxGeometry(0.14, 0.96, 0.36),
      "#9f1239",
      [0.0, -0.52, 0.05],
      [0.0, -0.95, -0.25]
    ),
    makeGroupPart(
      "mesh_heart_aorta",
      [0.15, 0.95, -0.05],
      [0.18, 0.95, -0.1],
      [
        subMesh(
          new THREE.TorusGeometry(0.38, 0.14, 20, 36, Math.PI * 1.15),
          "#ef4444"
        ),
        subMesh(new THREE.CylinderGeometry(0.055, 0.06, 0.34, 18), "#ef4444", {
          position: [-0.12, 0.48, 0],
        }),
        subMesh(new THREE.CylinderGeometry(0.05, 0.055, 0.34, 18), "#ef4444", {
          position: [0.04, 0.5, 0],
        }),
        subMesh(new THREE.CylinderGeometry(0.05, 0.055, 0.32, 18), "#ef4444", {
          position: [0.2, 0.46, 0],
        }),
      ],
      { rotation: [0, 0, -0.18] }
    ),
    makeGroupPart(
      "mesh_heart_pulmonary_artery",
      [-0.14, 0.68, 0.24],
      [-0.2, 0.78, 0.55],
      [
        subMesh(new THREE.CylinderGeometry(0.13, 0.14, 0.68, 24), "#38bdf8", {
          rotation: [0, 0, 0.2],
        }),
        subMesh(new THREE.CylinderGeometry(0.09, 0.1, 0.56, 20), "#38bdf8", {
          position: [0.24, 0.32, -0.04],
          rotation: [0, 0, -1.05],
        }),
        subMesh(new THREE.CylinderGeometry(0.09, 0.1, 0.52, 20), "#38bdf8", {
          position: [-0.24, 0.3, -0.05],
          rotation: [0, 0, 1.05],
        }),
      ]
    ),
    makePart(
      "mesh_heart_superior_vena_cava",
      new THREE.CylinderGeometry(0.14, 0.14, 0.78, 24),
      "#3b82f6",
      [-0.88, 1.02, -0.04],
      [-1.15, 0.85, -0.05]
    ),
    makePart(
      "mesh_heart_inferior_vena_cava",
      new THREE.CylinderGeometry(0.15, 0.15, 0.65, 24),
      "#3b82f6",
      [-0.88, -0.82, -0.18],
      [-1.15, -0.85, -0.2]
    ),
    makeGroupPart(
      "mesh_heart_pulmonary_vein",
      [1.05, 0.38, -0.12],
      [1.25, 0.5, -0.15],
      [
        subMesh(new THREE.CylinderGeometry(0.08, 0.08, 0.46, 20), "#fb7185", {
          position: [0, 0.08, 0],
          rotation: [0, 0, Math.PI / 2],
        }),
        subMesh(new THREE.CylinderGeometry(0.075, 0.075, 0.46, 20), "#fb7185", {
          position: [0, -0.09, 0.03],
          rotation: [0, 0, Math.PI / 2],
        }),
      ]
    ),
    ...[
      [
        "mesh_heart_tricuspid_valve",
        [-0.56, -0.08, 0.06],
        [-0.58, 0.0, 0.45],
        [Math.PI / 2, 0, 0],
      ],
      [
        "mesh_heart_pulmonary_valve",
        [-0.24, 0.18, 0.26],
        [-0.25, 0.28, 0.65],
        [Math.PI / 2.3, 0.15, 0],
      ],
      [
        "mesh_heart_mitral_valve",
        [0.56, -0.08, 0.02],
        [0.58, 0.0, 0.45],
        [Math.PI / 2, 0, 0],
      ],
      [
        "mesh_heart_aortic_valve",
        [0.22, 0.15, 0.05],
        [0.22, 0.26, 0.55],
        [Math.PI / 2.2, -0.15, 0],
      ],
    ].map(([name, pos, exp, rot]) =>
      makeGroupPart(
        name,
        pos,
        exp,
        [
          subMesh(new THREE.TorusGeometry(0.16, 0.045, 16, 28), "#f8fafc", {
            roughness: 0.22,
          }),
          subMesh(
            new THREE.CylinderGeometry(0.13, 0.13, 0.03, 20),
            "#e2e8f0",
            {
              rotation: [Math.PI / 2, 0, 0],
              roughness: 0.25,
            }
          ),
        ],
        { rotation: rot }
      )
    ),
    makePart(
      "mesh_heart_pulmonary_circulation",
      new THREE.TorusGeometry(0.45, 0.035, 14, 32),
      "#38bdf8",
      [-0.2, 1.35, 0.18],
      [0, 0.4, 0.3],
      { rotation: [Math.PI / 2, 0, 0] }
    ),
    makePart(
      "mesh_heart_systemic_circulation",
      new THREE.TorusGeometry(0.42, 0.035, 14, 32),
      "#f43f5e",
      [0.75, -1.15, 0.15],
      [0.3, -0.4, 0.25],
      { rotation: [Math.PI / 2, 0, 0] }
    )
  );
  return s;
}

// ============================================================================
// 2. SKELETON (.glb) — Detailed Rib Cage, Vertebrae, Bilateral Limbs & Joints
// ============================================================================
function buildSkeletonScene() {
  const s = new THREE.Scene();
  s.name = "skeleton_glb";

  s.add(
    makeGroupPart(
      "mesh_skeleton_cranium",
      [0, 1.38, 0],
      [0, 0.95, 0],
      [
        subMesh(new THREE.SphereGeometry(0.42, 28, 28), "#f8fafc", {
          scale: [0.92, 1.08, 1.02],
        }),
        subMesh(new THREE.BoxGeometry(0.36, 0.26, 0.28), "#f1f5f9", {
          position: [0, -0.18, 0.24],
        }),
      ]
    ),
    makeGroupPart(
      "mesh_skeleton_mandible",
      [0, 0.96, 0.22],
      [0, 0.45, 0.65],
      [
        subMesh(new THREE.BoxGeometry(0.36, 0.14, 0.24), "#e2e8f0"),
        subMesh(new THREE.BoxGeometry(0.07, 0.24, 0.1), "#e2e8f0", {
          position: [-0.17, 0.12, -0.06],
        }),
        subMesh(new THREE.BoxGeometry(0.07, 0.24, 0.1), "#e2e8f0", {
          position: [0.17, 0.12, -0.06],
        }),
      ]
    ),
    makeGroupPart(
      "mesh_skeleton_cervical_vertebrae",
      [0, 0.64, -0.14],
      [0, 0.35, -0.55],
      [0.18, 0.09, 0, -0.09, -0.18].map((y) =>
        subMesh(new THREE.CylinderGeometry(0.11, 0.11, 0.065, 18), "#cbd5e1", {
          position: [0, y, 0],
        })
      )
    ),
    makeGroupPart(
      "mesh_skeleton_clavicle",
      [0, 0.38, 0.22],
      [0, 0.45, 0.72],
      [
        subMesh(new THREE.CapsuleGeometry(0.045, 0.56, 10, 18), "#f1f5f9", {
          position: [-0.36, 0, 0],
          rotation: [0, 0, Math.PI / 2 - 0.12],
        }),
        subMesh(new THREE.CapsuleGeometry(0.045, 0.56, 10, 18), "#f1f5f9", {
          position: [0.36, 0, 0],
          rotation: [0, 0, -Math.PI / 2 + 0.12],
        }),
      ]
    ),
    makeGroupPart(
      "mesh_skeleton_scapula",
      [0, 0.08, -0.38],
      [0, 0.2, -0.95],
      [
        subMesh(new THREE.BoxGeometry(0.38, 0.52, 0.06), "#e2e8f0", {
          position: [-0.48, 0, 0],
          rotation: [0.1, 0.2, 0.15],
        }),
        subMesh(new THREE.BoxGeometry(0.38, 0.52, 0.06), "#e2e8f0", {
          position: [0.48, 0, 0],
          rotation: [0.1, -0.2, -0.15],
        }),
      ]
    ),
    makeGroupPart(
      "mesh_skeleton_sternum",
      [0, -0.14, 0.42],
      [0, -0.05, 0.95],
      [
        subMesh(new THREE.BoxGeometry(0.2, 0.16, 0.06), "#f8fafc", {
          position: [0, 0.24, 0],
        }),
        subMesh(new THREE.BoxGeometry(0.12, 0.42, 0.05), "#f8fafc", {
          position: [0, -0.04, 0],
        }),
        subMesh(new THREE.ConeGeometry(0.05, 0.14, 14), "#f8fafc", {
          position: [0, -0.32, 0],
        }),
      ]
    ),
    makeGroupPart(
      "mesh_skeleton_rib_cage",
      [0, -0.22, 0.02],
      [0, -0.18, 0.12],
      [0.32, 0.16, 0.0, -0.16, -0.32].map((y, idx) => {
        const radius = 0.48 + Math.sin(((idx + 1) / 6) * Math.PI) * 0.18;
        return subMesh(
          new THREE.TorusGeometry(radius, 0.034, 12, 32),
          "#f1f5f9",
          {
            position: [0, y, 0],
            rotation: [Math.PI / 2, 0, 0],
            scale: [1.15, 0.72, 1],
          }
        );
      })
    ),
    makeGroupPart(
      "mesh_skeleton_thoracic_vertebrae",
      [0, -0.26, -0.34],
      [0, -0.32, -0.95],
      [0.35, 0.21, 0.07, -0.07, -0.21, -0.35].map((y) =>
        subMesh(new THREE.CylinderGeometry(0.13, 0.13, 0.09, 18), "#cbd5e1", {
          position: [0, y, 0],
        })
      )
    ),
    makeGroupPart(
      "mesh_skeleton_upper_limb",
      [-0.95, -0.15, 0.05],
      [-0.75, 0.0, 0.15],
      [
        subMesh(new THREE.CapsuleGeometry(0.06, 0.48, 10, 18), "#f8fafc", {
          position: [0, 0.16, 0],
          rotation: [0, 0, 0.12],
        }),
        subMesh(new THREE.CapsuleGeometry(0.04, 0.42, 10, 16), "#f8fafc", {
          position: [-0.08, -0.38, 0.04],
          rotation: [0, 0, 0.06],
        }),
        subMesh(new THREE.CapsuleGeometry(0.04, 0.42, 10, 16), "#f8fafc", {
          position: [0.02, -0.38, -0.02],
          rotation: [0, 0, 0.06],
        }),
      ]
    ),
    makeGroupPart(
      "mesh_skeleton_lower_limb",
      [0, -1.05, 0.0],
      [0, -0.65, 0.1],
      [
        subMesh(new THREE.TorusGeometry(0.32, 0.085, 14, 28), "#f1f5f9", {
          position: [0, 0.28, 0],
          rotation: [Math.PI / 2, 0, 0],
          scale: [1.35, 0.7, 1],
        }),
        subMesh(new THREE.CapsuleGeometry(0.07, 0.56, 10, 18), "#f1f5f9", {
          position: [-0.28, -0.24, 0],
          rotation: [0, 0, -0.06],
        }),
        subMesh(new THREE.CapsuleGeometry(0.07, 0.56, 10, 18), "#f1f5f9", {
          position: [0.28, -0.24, 0],
          rotation: [0, 0, 0.06],
        }),
        subMesh(new THREE.CapsuleGeometry(0.05, 0.45, 10, 16), "#f1f5f9", {
          position: [-0.26, -0.82, 0.02],
        }),
        subMesh(new THREE.CapsuleGeometry(0.05, 0.45, 10, 16), "#f1f5f9", {
          position: [0.26, -0.82, 0.02],
        }),
      ]
    ),
    makePart(
      "mesh_skeleton_joint_synarthrosis",
      new THREE.OctahedronGeometry(0.11, 1),
      "#f59e0b",
      [0, 1.62, 0.05],
      [0, 1.15, 0.1]
    ),
    makePart(
      "mesh_skeleton_joint_amphiarthrosis",
      new THREE.OctahedronGeometry(0.11, 1),
      "#f59e0b",
      [0, -0.62, -0.18],
      [0, -0.35, -0.65]
    ),
    makePart(
      "mesh_skeleton_joint_ball_socket",
      new THREE.OctahedronGeometry(0.11, 1),
      "#38bdf8",
      [-0.78, 0.25, 0.05],
      [-0.7, 0.2, 0.2]
    ),
    makePart(
      "mesh_skeleton_joint_hinge",
      new THREE.OctahedronGeometry(0.11, 1),
      "#38bdf8",
      [-0.96, -0.28, 0.05],
      [-0.85, -0.1, 0.25]
    ),
    makePart(
      "mesh_skeleton_joint_pivot_saddle",
      new THREE.OctahedronGeometry(0.11, 1),
      "#38bdf8",
      [0, 0.78, -0.12],
      [0, 0.45, -0.45]
    )
  );
  return s;
}

// ============================================================================
// 3. MUSCLE (.glb) — Tissue Plaques & Segmented Major Muscles
// ============================================================================
function buildMuscleScene() {
  const s = new THREE.Scene();
  s.name = "muscle_glb";
  s.add(
    makeGroupPart(
      "mesh_muscle_type_skeletal",
      [-1.15, 1.25, 0],
      [-0.35, 0.35, 0],
      [
        subMesh(new THREE.CylinderGeometry(0.18, 0.18, 0.48, 24), "#dc2626"),
        ...[-0.14, 0, 0.14].map((y) =>
          subMesh(new THREE.TorusGeometry(0.185, 0.016, 10, 24), "#fecaca", {
            position: [0, y, 0],
            rotation: [Math.PI / 2, 0, 0],
          })
        ),
      ]
    ),
    makePart(
      "mesh_muscle_type_smooth",
      new THREE.SphereGeometry(0.16, 24, 24),
      "#fb7185",
      [0, 1.25, 0],
      [0, 0.4, 0],
      { rotation: [0, 0, Math.PI / 2], scale: [1, 2.2, 1] }
    ),
    makeGroupPart(
      "mesh_muscle_type_cardiac",
      [1.15, 1.25, 0],
      [0.35, 0.35, 0],
      [
        subMesh(new THREE.CapsuleGeometry(0.11, 0.34, 12, 20), "#b91c1c", {
          rotation: [0, 0, 0.3],
        }),
        subMesh(new THREE.CapsuleGeometry(0.09, 0.28, 12, 20), "#b91c1c", {
          position: [0.1, 0.05, 0],
          rotation: [0, 0, -0.5],
        }),
      ]
    ),
    makeGroupPart(
      "mesh_muscle_pectoralis_major",
      [0, 0.4, 0.2],
      [0, 0.15, 0.55],
      [
        subMesh(new THREE.SphereGeometry(0.28, 24, 24), "#dc2626", {
          position: [-0.28, 0, 0],
          scale: [1.2, 0.85, 0.45],
        }),
        subMesh(new THREE.SphereGeometry(0.28, 24, 24), "#dc2626", {
          position: [0.28, 0, 0],
          scale: [1.2, 0.85, 0.45],
        }),
      ]
    ),
    makePart(
      "mesh_muscle_biceps_brachii",
      new THREE.CapsuleGeometry(0.13, 0.42, 14, 20),
      "#ef4444",
      [-0.86, 0.12, 0.12],
      [-0.65, 0.1, 0.35],
      { rotation: [0, 0, 0.14] }
    ),
    makePart(
      "mesh_muscle_triceps_brachii",
      new THREE.CapsuleGeometry(0.13, 0.44, 14, 20),
      "#b91c1c",
      [0.86, 0.12, -0.14],
      [0.65, 0.1, -0.35],
      { rotation: [0, 0, -0.14] }
    ),
    makePart(
      "mesh_muscle_diaphragm",
      new THREE.SphereGeometry(0.45, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2),
      "#991b1b",
      [0, 0.04, -0.02],
      [0, 0.05, -0.45],
      { scale: [1.25, 0.4, 0.7] }
    ),
    makeGroupPart(
      "mesh_muscle_rectus_abdominis",
      [0, -0.28, 0.18],
      [0, -0.05, 0.55],
      [-0.14, 0.02, 0.18].flatMap((y) => [
        subMesh(new THREE.BoxGeometry(0.19, 0.13, 0.09), "#dc2626", {
          position: [-0.12, y, 0],
        }),
        subMesh(new THREE.BoxGeometry(0.19, 0.13, 0.09), "#dc2626", {
          position: [0.12, y, 0],
        }),
      ])
    ),
    makePart(
      "mesh_muscle_quadriceps_femoris",
      new THREE.CapsuleGeometry(0.17, 0.56, 14, 22),
      "#ef4444",
      [-0.34, -0.92, 0.1],
      [-0.45, -0.35, 0.3]
    ),
    makeGroupPart(
      "mesh_muscle_gastrocnemius",
      [0.34, -1.25, -0.12],
      [0.45, -0.5, -0.3],
      [
        subMesh(new THREE.CapsuleGeometry(0.14, 0.42, 14, 20), "#b91c1c"),
        subMesh(new THREE.CylinderGeometry(0.045, 0.045, 0.25, 14), "#f8fafc", {
          position: [0, -0.32, 0],
        }),
      ]
    )
  );
  return s;
}

// ============================================================================
// 4. RESPIRATORY (.glb) — Ringed Trachea, 3-Lobe Right Lung, 2-Lobe Left Lung
// ============================================================================
function buildRespiratoryScene() {
  const s = new THREE.Scene();
  s.name = "respiratory_glb";
  s.add(
    makePart(
      "mesh_resp_nasal_cavity",
      new THREE.BoxGeometry(0.26, 0.22, 0.34),
      "#f472b6",
      [0, 1.48, 0.2],
      [0, 0.55, 0.45]
    ),
    makePart(
      "mesh_resp_pharynx",
      new THREE.CylinderGeometry(0.13, 0.12, 0.32, 20),
      "#fb7185",
      [0, 1.22, -0.04],
      [0, 0.4, -0.35]
    ),
    makePart(
      "mesh_resp_larynx",
      new THREE.CylinderGeometry(0.16, 0.13, 0.22, 20),
      "#e2e8f0",
      [0, 0.92, 0.04],
      [0, 0.25, 0.35]
    ),
    makeGroupPart(
      "mesh_resp_trachea",
      [0, 0.55, 0.0],
      [0, 0.15, 0.25],
      [
        subMesh(new THREE.CylinderGeometry(0.11, 0.11, 0.52, 22), "#cbd5e1"),
        ...[-0.18, -0.09, 0, 0.09, 0.18].map((y) =>
          subMesh(new THREE.TorusGeometry(0.115, 0.018, 10, 24), "#f8fafc", {
            position: [0, y, 0],
            rotation: [Math.PI / 2, 0, 0],
          })
        ),
      ]
    ),
    makeGroupPart(
      "mesh_resp_bronchus",
      [0, 0.22, 0.0],
      [0, 0.05, 0.35],
      [
        subMesh(new THREE.CylinderGeometry(0.075, 0.085, 0.52, 18), "#94a3b8", {
          position: [-0.22, -0.06, 0],
          rotation: [0, 0, 0.92],
        }),
        subMesh(new THREE.CylinderGeometry(0.07, 0.08, 0.56, 18), "#94a3b8", {
          position: [0.24, -0.08, 0],
          rotation: [0, 0, -0.98],
        }),
      ]
    ),
    makeGroupPart(
      "mesh_resp_right_lung",
      [-0.68, 0.02, 0.0],
      [-0.75, 0.05, 0.1],
      [
        subMesh(new THREE.SphereGeometry(0.38, 24, 24), "#fb7185", {
          position: [0, 0.34, 0],
          opacity: 0.88,
        }),
        subMesh(new THREE.SphereGeometry(0.42, 24, 24), "#f43f5e", {
          position: [-0.04, 0.0, 0.02],
          opacity: 0.88,
        }),
        subMesh(new THREE.SphereGeometry(0.44, 24, 24), "#e11d48", {
          position: [-0.06, -0.34, 0],
          opacity: 0.88,
        }),
      ]
    ),
    makeGroupPart(
      "mesh_resp_left_lung",
      [0.68, 0.02, 0.0],
      [0.75, 0.05, 0.1],
      [
        subMesh(new THREE.SphereGeometry(0.41, 24, 24), "#fb7185", {
          position: [0, 0.25, 0],
          opacity: 0.88,
        }),
        subMesh(new THREE.SphereGeometry(0.43, 24, 24), "#e11d48", {
          position: [0.06, -0.25, 0],
          opacity: 0.88,
        }),
      ]
    ),
    makeGroupPart(
      "mesh_resp_alveolus",
      [0.58, -0.18, 0.34],
      [0.85, -0.15, 0.65],
      [
        [0, 0, 0],
        [0.11, 0.07, 0.04],
        [-0.1, 0.08, 0.03],
        [0.06, -0.1, 0.05],
        [-0.08, -0.09, 0.02],
      ].map(([x, y, z]) =>
        subMesh(new THREE.SphereGeometry(0.09, 18, 18), "#fda4af", {
          position: [x, y, z],
        })
      )
    ),
    makePart(
      "mesh_resp_diaphragm",
      new THREE.SphereGeometry(0.92, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2),
      "#b91c1c",
      [0, -0.72, 0],
      [0, -0.65, 0],
      { scale: [1.35, 0.45, 0.82] }
    )
  );
  return s;
}

// ============================================================================
// 5. DIGESTIVE (.glb) — Complete GI Tract & Accessory Organs
// ============================================================================
function buildDigestiveScene() {
  const s = new THREE.Scene();
  s.name = "digestive_glb";
  s.add(
    makeGroupPart(
      "mesh_gi_mouth",
      [0, 1.55, 0.12],
      [0, 0.55, 0.4],
      [
        subMesh(new THREE.BoxGeometry(0.38, 0.22, 0.28), "#fb7185"),
        subMesh(new THREE.SphereGeometry(0.08, 14, 14), "#fda4af", {
          position: [-0.24, -0.02, -0.05],
        }),
        subMesh(new THREE.SphereGeometry(0.08, 14, 14), "#fda4af", {
          position: [0.24, -0.02, -0.05],
        }),
      ]
    ),
    makePart(
      "mesh_gi_esophagus",
      new THREE.CylinderGeometry(0.09, 0.09, 0.85, 20),
      "#f43f5e",
      [0, 1.0, 0],
      [0, 0.25, -0.3]
    ),
    makePart(
      "mesh_gi_liver",
      new THREE.SphereGeometry(0.36, 24, 24),
      "#9f1239",
      [-0.42, 0.42, 0.08],
      [-0.75, 0.25, 0.3],
      { rotation: [0, 0, -0.25], scale: [1.45, 0.85, 0.9] }
    ),
    makePart(
      "mesh_gi_gallbladder",
      new THREE.CapsuleGeometry(0.08, 0.16, 12, 18),
      "#16a34a",
      [-0.35, 0.12, 0.25],
      [-0.75, 0.0, 0.65],
      { rotation: [0.4, 0, -0.2] }
    ),
    makePart(
      "mesh_gi_stomach",
      new THREE.CapsuleGeometry(0.24, 0.34, 16, 24),
      "#e11d48",
      [0.35, 0.3, 0.08],
      [0.75, 0.18, 0.3],
      { rotation: [0, 0, -0.55], scale: [1.15, 1.35, 0.9] }
    ),
    makePart(
      "mesh_gi_pancreas",
      new THREE.CapsuleGeometry(0.1, 0.46, 12, 20),
      "#eab308",
      [0.15, 0.02, -0.06],
      [0.45, -0.05, -0.45],
      { rotation: [0, 0, 1.35] }
    ),
    makeGroupPart(
      "mesh_gi_small_intestine",
      [0, -0.52, 0.1],
      [0, -0.25, 0.65],
      [-0.14, 0, 0.14].map((y, idx) =>
        subMesh(
          new THREE.TorusGeometry(0.24 - idx * 0.02, 0.075, 14, 28),
          "#fda4af",
          {
            position: [0, y, (idx % 2) * 0.06],
            rotation: [Math.PI / 2, 0, 0],
          }
        )
      )
    ),
    makeGroupPart(
      "mesh_gi_large_intestine",
      [0, -0.48, 0.0],
      [0, -0.35, -0.2],
      [
        subMesh(new THREE.CapsuleGeometry(0.11, 0.65, 12, 20), "#be185d", {
          position: [-0.5, 0, 0],
        }),
        subMesh(new THREE.CapsuleGeometry(0.11, 0.92, 12, 20), "#be185d", {
          position: [0, 0.34, 0.04],
          rotation: [0, 0, Math.PI / 2],
        }),
        subMesh(new THREE.CapsuleGeometry(0.11, 0.65, 12, 20), "#be185d", {
          position: [0.5, 0, 0],
        }),
      ]
    ),
    makePart(
      "mesh_gi_rectum_anus",
      new THREE.CylinderGeometry(0.11, 0.08, 0.42, 20),
      "#9d174d",
      [0, -1.15, 0],
      [0, -0.75, 0]
    )
  );
  return s;
}

// ============================================================================
// 6. NERVOUS (.glb) — Brain Lobes, Cerebellum, Spinal Cord & Nerves
// ============================================================================
function buildNervousScene() {
  const s = new THREE.Scene();
  s.name = "nervous_glb";
  s.add(
    makePart(
      "mesh_nerve_frontal_lobe",
      new THREE.SphereGeometry(0.36, 24, 24),
      "#f59e0b",
      [0, 1.15, 0.3],
      [0, 0.35, 0.65],
      { scale: [1.1, 0.88, 0.9] }
    ),
    makePart(
      "mesh_nerve_parietal_lobe",
      new THREE.SphereGeometry(0.36, 24, 24),
      "#38bdf8",
      [0, 1.38, -0.08],
      [0, 0.72, -0.1],
      { scale: [1.15, 0.78, 0.95] }
    ),
    makeGroupPart(
      "mesh_nerve_temporal_lobe",
      [0.42, 1.0, 0.02],
      [0.68, 0.1, 0.1],
      [
        subMesh(new THREE.CapsuleGeometry(0.16, 0.34, 14, 20), "#34d399"),
        subMesh(new THREE.CapsuleGeometry(0.16, 0.34, 14, 20), "#34d399", {
          position: [-0.84, 0, 0],
        }),
      ]
    ),
    makePart(
      "mesh_nerve_occipital_lobe",
      new THREE.SphereGeometry(0.32, 24, 24),
      "#a855f7",
      [0, 1.08, -0.4],
      [0, 0.2, -0.65],
      { scale: [1.0, 0.8, 0.75] }
    ),
    makePart(
      "mesh_nerve_cerebellum",
      new THREE.SphereGeometry(0.26, 24, 24),
      "#f43f5e",
      [0, 0.68, -0.32],
      [0, -0.1, -0.65],
      { scale: [1.3, 0.75, 0.85] }
    ),
    makePart(
      "mesh_nerve_brainstem",
      new THREE.CylinderGeometry(0.12, 0.08, 0.44, 20),
      "#fde047",
      [0, 0.62, -0.02],
      [0, -0.05, 0.35],
      { rotation: [0.2, 0, 0] }
    ),
    makePart(
      "mesh_nerve_spinal_cord",
      new THREE.CylinderGeometry(0.065, 0.045, 1.55, 20),
      "#fef08a",
      [0, -0.38, -0.1],
      [0, -0.35, -0.25]
    ),
    makeGroupPart(
      "mesh_nerve_cranial_nerves",
      [-0.25, 0.78, 0.14],
      [-0.55, 0.15, 0.45],
      [-0.1, 0, 0.1].map((y) =>
        subMesh(new THREE.CylinderGeometry(0.018, 0.018, 0.42, 12), "#fbbf24", {
          position: [0, y, 0],
          rotation: [0, 0, 1.2],
        })
      )
    ),
    makeGroupPart(
      "mesh_nerve_peripheral_nerves",
      [0, -0.35, -0.05],
      [0, -0.25, 0.35],
      [-0.65, -0.25, 0.15, 0.45].flatMap((y) => [
        subMesh(new THREE.CylinderGeometry(0.016, 0.012, 0.78, 12), "#facc15", {
          position: [-0.38, y - 0.08, 0],
          rotation: [0, 0, 1.25],
        }),
        subMesh(new THREE.CylinderGeometry(0.016, 0.012, 0.78, 12), "#facc15", {
          position: [0.38, y - 0.08, 0],
          rotation: [0, 0, -1.25],
        }),
      ])
    )
  );
  return s;
}

// ============================================================================
// 7. EXCRETORY (.glb) — Bilateral Kidneys, Enlarged Nephron, Ureters & Bladder
// ============================================================================
function buildExcretoryScene() {
  const s = new THREE.Scene();
  s.name = "excretory_glb";
  s.add(
    makeGroupPart(
      "mesh_excretory_kidney_left",
      [0.62, 0.55, 0],
      [0.55, 0.25, 0],
      [
        subMesh(new THREE.CapsuleGeometry(0.24, 0.28, 16, 24), "#9f1239", {
          scale: [0.85, 1.25, 0.65],
        }),
        subMesh(new THREE.CapsuleGeometry(0.24, 0.28, 16, 24), "#9f1239", {
          position: [-1.24, -0.08, 0],
          scale: [0.85, 1.25, 0.65],
        }),
      ]
    ),
    makePart(
      "mesh_excretory_renal_pelvis",
      new THREE.ConeGeometry(0.14, 0.26, 18),
      "#fde047",
      [-0.45, 0.47, 0.12],
      [-0.45, 0.2, 0.45],
      { rotation: [0, 0, -Math.PI / 2] }
    ),
    makeGroupPart(
      "mesh_excretory_glomerulus",
      [-1.35, 0.65, 0.2],
      [-0.65, 0.35, 0.4],
      [
        subMesh(new THREE.SphereGeometry(0.16, 20, 20), "#ef4444"),
        subMesh(
          new THREE.SphereGeometry(0.24, 20, 20, 0, Math.PI * 1.4),
          "#fef08a",
          {
            rotation: [0, 0, Math.PI / 2],
            opacity: 0.55,
          }
        ),
      ]
    ),
    makeGroupPart(
      "mesh_excretory_nephron_tubule",
      [-1.35, 0.1, 0.2],
      [-0.65, -0.15, 0.4],
      [
        subMesh(new THREE.CylinderGeometry(0.045, 0.045, 0.65, 16), "#f59e0b", {
          position: [-0.08, 0.15, 0],
        }),
        subMesh(new THREE.CylinderGeometry(0.045, 0.045, 0.65, 16), "#f59e0b", {
          position: [0.08, 0.15, 0],
        }),
        subMesh(
          new THREE.TorusGeometry(0.08, 0.042, 12, 22, Math.PI),
          "#fbbf24",
          {
            position: [0, -0.18, 0],
            rotation: [0, 0, Math.PI],
          }
        ),
      ]
    ),
    makeGroupPart(
      "mesh_excretory_ureter",
      [0, -0.15, 0],
      [0, -0.1, 0.35],
      [
        subMesh(new THREE.CylinderGeometry(0.038, 0.038, 1.15, 16), "#fde047", {
          position: [-0.36, 0, 0],
          rotation: [0, 0, 0.22],
        }),
        subMesh(new THREE.CylinderGeometry(0.038, 0.038, 1.15, 16), "#fde047", {
          position: [0.36, 0, 0],
          rotation: [0, 0, -0.22],
        }),
      ]
    ),
    makePart(
      "mesh_excretory_bladder",
      new THREE.SphereGeometry(0.32, 24, 24),
      "#fb7185",
      [0, -0.88, 0.06],
      [0, -0.45, 0.35],
      { scale: [1.1, 0.95, 0.85] }
    ),
    makePart(
      "mesh_excretory_urethra",
      new THREE.CylinderGeometry(0.045, 0.04, 0.3, 16),
      "#f43f5e",
      [0, -1.28, 0.06],
      [0, -0.75, 0.35]
    )
  );
  return s;
}

// ============================================================================
// 8. ENDOCRINE (.glb) — Reference Silhouette & Glands
// ============================================================================
function buildEndocrineScene() {
  const s = new THREE.Scene();
  s.name = "endocrine_glb";
  s.add(
    subMesh(new THREE.CapsuleGeometry(0.68, 1.55, 12, 24), "#64748b", {
      position: [0, 0.1, -0.08],
      opacity: 0.14,
    }),
    subMesh(new THREE.SphereGeometry(0.36, 20, 20), "#64748b", {
      position: [0, 1.48, -0.05],
      opacity: 0.16,
    }),
    makePart(
      "mesh_endocrine_pituitary",
      new THREE.SphereGeometry(0.1, 20, 20),
      "#f43f5e",
      [0, 1.44, 0.08],
      [0, 0.4, 0.5]
    ),
    makePart(
      "mesh_endocrine_pineal",
      new THREE.SphereGeometry(0.075, 18, 18),
      "#a855f7",
      [0, 1.54, -0.14],
      [0, 0.45, -0.5]
    ),
    makeGroupPart(
      "mesh_endocrine_thyroid",
      [0, 0.92, 0.12],
      [0, 0.15, 0.55],
      [
        subMesh(new THREE.SphereGeometry(0.12, 18, 18), "#fb7185", {
          position: [-0.14, 0, 0],
          scale: [0.9, 1.4, 0.6],
        }),
        subMesh(new THREE.SphereGeometry(0.12, 18, 18), "#fb7185", {
          position: [0.14, 0, 0],
          scale: [0.9, 1.4, 0.6],
        }),
        subMesh(new THREE.BoxGeometry(0.16, 0.08, 0.08), "#fb7185"),
      ]
    ),
    makeGroupPart(
      "mesh_endocrine_parathyroid",
      [0, 0.92, -0.06],
      [0, 0.15, -0.45],
      [
        [-0.14, 0.08, 0],
        [0.14, 0.08, 0],
        [-0.14, -0.08, 0],
        [0.14, -0.08, 0],
      ].map(([x, y, z]) =>
        subMesh(new THREE.SphereGeometry(0.045, 14, 14), "#facc15", {
          position: [x, y, z],
        })
      )
    ),
    makeGroupPart(
      "mesh_endocrine_adrenal",
      [0, 0.18, 0.02],
      [0, 0.1, 0.5],
      [
        subMesh(new THREE.ConeGeometry(0.14, 0.2, 18), "#f59e0b", {
          position: [-0.42, 0, 0],
        }),
        subMesh(new THREE.ConeGeometry(0.14, 0.2, 18), "#f59e0b", {
          position: [0.42, 0, 0],
        }),
      ]
    ),
    makePart(
      "mesh_endocrine_pancreas",
      new THREE.CapsuleGeometry(0.09, 0.42, 12, 18),
      "#eab308",
      [0.16, -0.1, 0.12],
      [0.45, -0.1, 0.45],
      { rotation: [0, 0, 1.35] }
    ),
    makeGroupPart(
      "mesh_endocrine_gonads",
      [0, -0.88, 0.08],
      [0, -0.45, 0.35],
      [
        subMesh(new THREE.SphereGeometry(0.12, 18, 18), "#38bdf8", {
          position: [-0.22, 0, 0],
        }),
        subMesh(new THREE.SphereGeometry(0.12, 18, 18), "#ec4899", {
          position: [0.22, 0, 0],
        }),
      ]
    )
  );
  return s;
}

// ============================================================================
// 9. REPRODUCTIVE (.glb) — Male & Female Bilateral Organs
// ============================================================================
function buildReproScene() {
  const s = new THREE.Scene();
  s.name = "repro_glb";
  s.add(
    makeGroupPart(
      "mesh_repro_testis",
      [-0.75, -0.52, 0],
      [-0.35, -0.35, 0.25],
      [
        subMesh(new THREE.SphereGeometry(0.14, 20, 20), "#38bdf8", {
          position: [-0.14, 0, 0],
        }),
        subMesh(new THREE.SphereGeometry(0.14, 20, 20), "#38bdf8", {
          position: [0.14, 0, 0],
        }),
      ],
      { category: "REPRO_MALE" }
    ),
    makeGroupPart(
      "mesh_repro_vas_deferens",
      [-0.75, 0.15, 0],
      [-0.35, 0.25, 0.25],
      [
        subMesh(new THREE.SphereGeometry(0.16, 20, 20), "#0ea5e9", {
          position: [0, 0.16, 0],
        }),
        subMesh(new THREE.CylinderGeometry(0.035, 0.035, 0.68, 14), "#7dd3fc", {
          position: [-0.14, -0.18, 0],
        }),
        subMesh(new THREE.CylinderGeometry(0.035, 0.035, 0.68, 14), "#7dd3fc", {
          position: [0.14, -0.18, 0],
        }),
      ],
      { category: "REPRO_MALE" }
    ),
    makePart(
      "mesh_repro_uterus",
      new THREE.ConeGeometry(0.26, 0.56, 22),
      "#ec4899",
      [0.75, -0.2, 0],
      [0.35, -0.25, 0.25],
      { scale: [1.1, 1.35, 0.75], category: "REPRO_FEMALE" }
    ),
    makeGroupPart(
      "mesh_repro_fallopian",
      [0.75, 0.28, 0],
      [0.35, 0.35, 0.25],
      [
        subMesh(new THREE.CapsuleGeometry(0.045, 0.42, 12, 18), "#f472b6", {
          position: [-0.28, 0, 0],
          rotation: [0, 0, 1.3],
        }),
        subMesh(new THREE.CapsuleGeometry(0.045, 0.42, 12, 18), "#f472b6", {
          position: [0.28, 0, 0],
          rotation: [0, 0, -1.3],
        }),
      ],
      { category: "REPRO_FEMALE" }
    ),
    makeGroupPart(
      "mesh_repro_ovary",
      [0.75, 0.08, 0],
      [0.55, 0.1, 0.3],
      [
        subMesh(new THREE.SphereGeometry(0.12, 18, 18), "#fbbf24", {
          position: [-0.46, 0, 0],
        }),
        subMesh(new THREE.SphereGeometry(0.12, 18, 18), "#fbbf24", {
          position: [0.46, 0, 0],
        }),
      ],
      { category: "REPRO_FEMALE" }
    )
  );
  return s;
}

// ============================================================================
// 10. LYMPHATIC (.glb)
// ============================================================================
function buildLymphaticScene() {
  const s = new THREE.Scene();
  s.name = "lymph_glb";
  s.add(
    makeGroupPart(
      "mesh_lymph_vessels",
      [0, 0.05, -0.05],
      [0, 0, -0.4],
      [
        subMesh(new THREE.CylinderGeometry(0.04, 0.04, 1.9, 16), "#22c55e"),
        subMesh(new THREE.CylinderGeometry(0.03, 0.03, 1.2, 14), "#22c55e", {
          position: [0, 0.4, 0],
          rotation: [0, 0, Math.PI / 2],
        }),
      ]
    ),
    makeGroupPart(
      "mesh_lymph_nodes",
      [-0.35, 0.72, 0.08],
      [-0.45, 0.25, 0.35],
      [
        [0, 0, 0],
        [0.7, 0, 0],
        [0.12, -0.15, 0],
        [0.58, -0.15, 0],
      ].map(([x, y, z]) =>
        subMesh(new THREE.SphereGeometry(0.085, 18, 18), "#4ade80", {
          position: [x, y, z],
        })
      )
    ),
    makePart(
      "mesh_lymph_thymus",
      new THREE.SphereGeometry(0.2, 20, 20),
      "#a3e635",
      [0, 0.55, 0.14],
      [0, 0.2, 0.55],
      { scale: [1.1, 1.2, 0.65] }
    ),
    makePart(
      "mesh_lymph_spleen",
      new THREE.CapsuleGeometry(0.2, 0.22, 14, 20),
      "#9f1239",
      [0.6, 0.15, 0.04],
      [0.65, 0.1, 0.35],
      { rotation: [0, 0, 0.3], scale: [0.9, 1.35, 0.7] }
    ),
    makeGroupPart(
      "mesh_lymph_bone_marrow",
      [-0.5, -0.65, 0.04],
      [-0.65, -0.35, 0.25],
      [
        subMesh(new THREE.CapsuleGeometry(0.14, 0.72, 12, 18), "#f1f5f9", {
          opacity: 0.55,
        }),
        subMesh(new THREE.CapsuleGeometry(0.075, 0.62, 12, 18), "#dc2626"),
      ]
    )
  );
  return s;
}

// ============================================================================
// 11. INTEGUMENT (.glb)
// ============================================================================
function buildIntegumentScene() {
  const s = new THREE.Scene();
  s.name = "integument_glb";
  s.add(
    makePart(
      "mesh_skin_epidermis",
      new THREE.BoxGeometry(2.1, 0.24, 1.4),
      "#f3c6a5",
      [0, 0.52, 0],
      [0, 0.6, 0],
      { roughness: 0.55 }
    ),
    makePart(
      "mesh_skin_dermis",
      new THREE.BoxGeometry(2.1, 0.68, 1.4),
      "#fb7185",
      [0, 0.02, 0],
      [0, 0, 0],
      { roughness: 0.45 }
    ),
    makePart(
      "mesh_skin_hypodermis",
      new THREE.BoxGeometry(2.1, 0.44, 1.4),
      "#facc15",
      [0, -0.58, 0],
      [0, -0.6, 0],
      { roughness: 0.4 }
    ),
    makeGroupPart(
      "mesh_skin_sweat_gland",
      [-0.35, 0.25, 0.22],
      [-0.3, 0.25, 0.65],
      [
        subMesh(new THREE.CylinderGeometry(0.035, 0.045, 0.95, 14), "#451a03", {
          position: [0, 0.35, 0],
          rotation: [0, 0, 0.12],
        }),
        subMesh(new THREE.TorusGeometry(0.1, 0.035, 12, 22), "#38bdf8", {
          position: [0.45, -0.25, 0.15],
        }),
      ]
    )
  );
  return s;
}

// ============================================================================
// 12. FULL BODY (.glb)
// ============================================================================
function buildFullBodyScene() {
  const s = new THREE.Scene();
  s.name = "fullbody_glb";
  s.add(
    makeGroupPart(
      "mesh_body_head_neck",
      [0, 1.45, 0],
      [0, 0.65, 0],
      [
        subMesh(new THREE.SphereGeometry(0.3, 24, 24), "#f59e0b", {
          position: [0, 0.12, 0],
        }),
        subMesh(new THREE.CylinderGeometry(0.13, 0.15, 0.24, 18), "#fbbf24", {
          position: [0, -0.22, 0],
        }),
      ]
    ),
    makePart(
      "mesh_body_thorax",
      new THREE.BoxGeometry(0.88, 0.68, 0.55),
      "#e11d48",
      [0, 0.58, 0],
      [0, 0.25, 0.35],
      { scale: [1.15, 1.0, 0.72] }
    ),
    makePart(
      "mesh_body_abdomen",
      new THREE.BoxGeometry(0.82, 0.52, 0.52),
      "#10b981",
      [0, -0.05, 0],
      [0, 0, 0.35],
      { scale: [1.05, 1.0, 0.7] }
    ),
    makePart(
      "mesh_body_pelvis",
      new THREE.BoxGeometry(0.82, 0.38, 0.52),
      "#8b5cf6",
      [0, -0.55, 0],
      [0, -0.25, 0.35],
      { scale: [1.12, 0.85, 0.72] }
    ),
    makeGroupPart(
      "mesh_body_upper_limbs",
      [0, 0.22, 0],
      [0, 0.15, -0.35],
      [
        subMesh(new THREE.CapsuleGeometry(0.12, 0.95, 12, 20), "#38bdf8", {
          position: [-0.72, 0, 0],
          rotation: [0, 0, 0.1],
        }),
        subMesh(new THREE.CapsuleGeometry(0.12, 0.95, 12, 20), "#38bdf8", {
          position: [0.72, 0, 0],
          rotation: [0, 0, -0.1],
        }),
      ]
    ),
    makeGroupPart(
      "mesh_body_lower_limbs",
      [0, -1.32, 0],
      [0, -0.55, 0],
      [
        subMesh(new THREE.CapsuleGeometry(0.15, 1.05, 12, 20), "#64748b", {
          position: [-0.25, 0, 0],
        }),
        subMesh(new THREE.CapsuleGeometry(0.15, 1.05, 12, 20), "#64748b", {
          position: [0.25, 0, 0],
        }),
      ]
    )
  );
  return s;
}

const TARGETS = [
  ["heart-placeholder.glb", buildHeartScene],
  ["skeleton-placeholder.glb", buildSkeletonScene],
  ["muscle-placeholder.glb", buildMuscleScene],
  ["respiratory-placeholder.glb", buildRespiratoryScene],
  ["digestive-placeholder.glb", buildDigestiveScene],
  ["nervous-placeholder.glb", buildNervousScene],
  ["excretory-placeholder.glb", buildExcretoryScene],
  ["endocrine-placeholder.glb", buildEndocrineScene],
  ["repro-placeholder.glb", buildReproScene],
  ["lymph-placeholder.glb", buildLymphaticScene],
  ["integument-placeholder.glb", buildIntegumentScene],
  ["fullbody-placeholder.glb", buildFullBodyScene],
];

fs.mkdirSync(outDir, { recursive: true });

for (const [filename, builder] of TARGETS) {
  const scene = builder();
  const glbBuffer = exportSceneToGlbBuffer(scene);
  const fullPath = path.join(outDir, filename);
  fs.writeFileSync(fullPath, glbBuffer);
  const sizeKb = (glbBuffer.length / 1024).toFixed(1);
  console.log(`Generated ${filename} (${sizeKb} KB)`);
}
