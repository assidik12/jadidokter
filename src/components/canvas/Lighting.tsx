"use client";

export function Lighting() {
  return (
    <>
      <ambientLight intensity={0.65} color="#f8fafc" />
      <hemisphereLight args={["#e0f2fe", "#1e293b", 0.6]} />
      <directionalLight
        position={[4, 6, 5]}
        intensity={1.35}
        color="#ffffff"
        castShadow
      />
      <directionalLight
        position={[-4, -2, -3]}
        intensity={0.45}
        color="#93c5fd"
      />
    </>
  );
}
