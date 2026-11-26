"use client";

import { Canvas } from "@react-three/fiber";
import { AlertTriangle, RotateCcw } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  AnatomySceneAssembly,
  MODULE_LEGENDS,
} from "@/components/canvas/assemblies/assemblyRegistry";
import { CameraRig } from "@/components/canvas/CameraRig";
import { Lighting } from "@/components/canvas/Lighting";
import { useGameStore } from "@/stores/useGameStore";
import type { OrganHotspotDTO } from "@/types/anatomy";

interface SceneCanvasProps {
  moduleSlug: string;
  glbUrl?: string;
  hotspots: OrganHotspotDTO[];
  moduleTitle: string;
}

function checkWebGLAvailability(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

function subscribeNoop() {
  return () => { };
}

export function SceneCanvas({
  moduleSlug,
  glbUrl,
  hotspots,
  moduleTitle,
}: SceneCanvasProps) {
  const selectedMesh = useGameStore((s) => s.selectedMesh);
  const setSelectedMesh = useGameStore((s) => s.setSelectedMesh);
  const viewResetToken = useGameStore((s) => s.viewResetToken);
  const webglSupported = useSyncExternalStore(
    subscribeNoop,
    checkWebGLAvailability,
    () => true
  );
  const [contextLost, setContextLost] = useState(false);
  const [canvasKey, setCanvasKey] = useState(0);
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      cleanupRef.current?.();
    };
  }, []);

  const handleReloadScene = () => {
    setContextLost(false);
    setCanvasKey((prev) => prev + 1);
  };

  if (!webglSupported) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center rounded-3xl bg-stage p-8 text-center text-cream">
        <AlertTriangle className="mb-3 h-10 w-10 text-amber-400" />
        <h3 className="text-lg font-semibold">
          Mode 3D Memerlukan Dukungan WebGL
        </h3>
        <p className="mt-2 max-w-md text-sm text-slate-300">
          Browser atau GPU perangkat kamu belum mengaktifkan akselerasi WebGL
          untuk menampilkan model 3D {moduleTitle}. Kamu tetap bisa membaca
          ringkasan anatomi dan berdiskusi dengan AI Tutor melalui daftar bagian
          di panel samping.
        </p>
      </div>
    );
  }

  const legendItems = MODULE_LEGENDS[moduleSlug] ?? MODULE_LEGENDS.jantung;

  return (
    <div className="relative h-full w-full overflow-hidden rounded-3xl bg-stage bg-[radial-gradient(circle_at_50%_45%,#2A2F3B,#15181F_70%)]">
      {/* Legenda Visual */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 z-10 flex max-w-[calc(100%-6.75rem)] flex-wrap items-center gap-x-2.5 gap-y-1 rounded-xl border border-slate-800/80 bg-slate-950/80 px-2.5 py-1 text-[10px] text-slate-200 backdrop-blur sm:left-3 sm:top-3 sm:max-w-none sm:gap-3 sm:px-3 sm:py-1.5 sm:text-[11px]">
        {legendItems.map((item) => (
          <span key={item.label} className="inline-flex items-center gap-1.5">
            <span className={`h-2.5 w-2.5 rounded-full ${item.dotClass}`} />
            {item.label}
          </span>
        ))}
      </div>

      {contextLost && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-950/90 p-6 text-center backdrop-blur-sm">
          <AlertTriangle className="mb-3 h-10 w-10 text-amber-400" />
          <h3 className="text-lg font-semibold text-white">
            Tampilan 3D Terhenti Sementara
          </h3>
          <p className="mt-1.5 max-w-sm text-sm text-slate-300">
            Koneksi grafis WebGL terputus. Progress kuis dan skor kamu tetap
            aman.
          </p>
          <button
            type="button"
            onClick={handleReloadScene}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            <RotateCcw className="h-4 w-4" />
            Muat Ulang Scene 3D
          </button>
        </div>
      )}

      <Canvas
        key={canvasKey}
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0.35, 4.6], fov: 45 }}
        onPointerMissed={() => setSelectedMesh(null)}
        onCreated={({ gl }) => {
          cleanupRef.current?.();
          const canvasElement = gl.domElement;

          const onLost = (event: Event) => {
            event.preventDefault();
            setContextLost(true);
          };

          const onRestored = () => {
            setContextLost(false);
          };

          canvasElement.addEventListener("webglcontextlost", onLost);
          canvasElement.addEventListener("webglcontextrestored", onRestored);

          cleanupRef.current = () => {
            canvasElement.removeEventListener("webglcontextlost", onLost);
            canvasElement.removeEventListener(
              "webglcontextrestored",
              onRestored
            );
          };
        }}
      >
        <Lighting />
        <AnatomySceneAssembly slug={moduleSlug} glbUrl={glbUrl} />
        <CameraRig
          selectedMesh={selectedMesh}
          hotspots={hotspots}
          resetToken={viewResetToken}
        />
      </Canvas>
    </div>
  );
}
