"use client";

import {
  ArrowLeft,
  Box,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  Upload,
} from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { type ChangeEvent, useEffect, useMemo, useRef, useState } from "react";
import { SceneCanvas } from "@/components/canvas/SceneCanvas";
import { AITutorPanel } from "@/components/hud/AITutorPanel";
import { QuizOverlay } from "@/components/hud/QuizOverlay";
import { StructureSidebar } from "@/components/hud/StructureSidebar";
import { ViewerHud } from "@/components/hud/ViewerHud";
import { ALL_MOCK_MODULES } from "@/lib/mock/modulesRegistry";
import { useGameStore } from "@/stores/useGameStore";
import type { ModulePayloadResponse, ReproViewFilter } from "@/types/anatomy";

export function PlayWorkspaceSkeleton() {
  return (
    <main className="grid min-h-[calc(100dvh-44px)] gap-4 bg-cream p-4 lg:grid-cols-[280px_minmax(0,1fr)_420px] lg:grid-rows-[64px_1fr]">
      <div className="flex h-16 items-center justify-between rounded-2xl border border-line bg-white px-6 lg:col-span-3">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 animate-pulse rounded-xl bg-sand" />
          <div className="flex flex-col gap-1">
            <span className="font-serif text-lg font-semibold">Modul Anatomi</span>
            <span className="text-xs text-muted">Memuat data modul anatomi dan model 3D...</span>
          </div>
        </div>
        <div className="h-8 w-28 animate-pulse rounded-full bg-sand" />
      </div>
      <div className="hidden animate-pulse rounded-2xl bg-white lg:block" />
      <div className="relative flex min-h-[420px] flex-col items-center justify-center rounded-3xl bg-stage p-6 text-center text-white">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-700 border-t-rose-500" />
        <p className="mt-4 font-serif text-lg font-medium text-slate-200">
          Mempersiapkan Kanvas 3D
        </p>
        <p className="mt-1 max-w-sm text-xs text-slate-400">
          Memuat struktur anatomi dan sistem navigasi interaktif. Mohon tunggu sejenak...
        </p>
      </div>
      <div className="hidden animate-pulse rounded-2xl bg-white lg:block" />
    </main>
  );
}

function titleParts(titleId: string, difficulty: string) {
  const [system, name] = titleId.includes(":")
    ? titleId.split(":").map((s) => s.trim())
    : ["Modul anatomi", titleId];
  const level = difficulty.charAt(0) + difficulty.slice(1).toLowerCase();
  return { title: name, subtitle: `${system} · ${level}` };
}

export function PlayWorkspace() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const slug = params?.slug ?? "jantung";

  const xp = useGameStore((s) => s.xp);
  const selectedMesh = useGameStore((s) => s.selectedMesh);
  const exploredMeshes = useGameStore((s) => s.exploredMeshes);
  const setSelectedMesh = useGameStore((s) => s.setSelectedMesh);
  const resetExplored = useGameStore((s) => s.resetExplored);
  const gameMode = useGameStore((s) => s.gameMode);
  const reproFilter = useGameStore((s) => s.reproFilter);
  const setReproFilter = useGameStore((s) => s.setReproFilter);

  const [data, setData] = useState<ModulePayloadResponse | null>(null);
  const [loadedSlug, setLoadedSlug] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showLeft, setShowLeft] = useState(true);
  const [showRight, setShowRight] = useState(true);
  const [customGlbUrl, setCustomGlbUrl] = useState<string | null>(null);
  const [customGlbName, setCustomGlbName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadCustomGlb = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setCustomGlbUrl(objectUrl);
    setCustomGlbName(file.name);
  };

  const loading = loadedSlug !== slug;

  useEffect(() => {
    let active = true;

    fetch(`/api/modules/${encodeURIComponent(slug)}`)
      .then(async (res) => {
        if (!res.ok) {
          const payload = (await res.json().catch(() => null)) as {
            error?: string;
          } | null;
          throw new Error(payload?.error ?? "Gagal memuat data modul anatomi.");
        }
        return (await res.json()) as ModulePayloadResponse;
      })
      .then((payload) => {
        if (active) {
          setSelectedMesh(null);
          resetExplored();
          setCustomGlbUrl(null);
          setCustomGlbName(null);
          setErrorMsg(null);
          setData(payload);
          setLoadedSlug(slug);
        }
      })
      .catch((err) => {
        if (active) {
          setErrorMsg(
            err instanceof Error
              ? err.message
              : "Terjadi kendala jaringan saat memuat modul 3D."
          );
          setLoadedSlug(slug);
        }
      });

    return () => {
      active = false;
    };
  }, [slug, setSelectedMesh, resetExplored]);

  const exploredCount = useMemo(() => {
    if (!data) return 0;
    return data.hotspots.filter((h) => exploredMeshes.includes(h.meshName))
      .length;
  }, [data, exploredMeshes]);

  if (loading) {
    return <PlayWorkspaceSkeleton />;
  }

  if (errorMsg || !data) {
    return (
      <main className="mx-auto flex min-h-[calc(100dvh-44px)] max-w-2xl flex-col items-center justify-center p-6 text-center">
        <div className="rounded-full bg-rose-100 p-4 text-crimson">
          <ArrowLeft className="h-8 w-8" />
        </div>
        <h1 className="mt-4 font-serif text-3xl font-semibold">Modul belum dapat dimuat</h1>
        <p className="mt-2 text-[15px] text-muted">
          {errorMsg ?? "Data modul tidak ditemukan atau sedang dalam persiapan."}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setLoadedSlug(null);
              setErrorMsg(null);
            }}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-crimson px-5 text-sm font-semibold text-white hover:bg-crimson-dark"
          >
            Coba Muat Ulang
          </button>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line bg-white px-5 text-sm font-semibold text-ink hover:bg-sand"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </main>
    );
  }

  const total = data.hotspots.length;
  const progress = total > 0 ? Math.round((exploredCount / total) * 100) : 0;
  const { title, subtitle } = titleParts(
    data.module.titleId,
    data.module.difficulty
  );

  const gridColsClass =
    showLeft && showRight
      ? "lg:grid-cols-[256px_minmax(0,1fr)_370px]"
      : showLeft
        ? "lg:grid-cols-[256px_minmax(0,1fr)]"
        : showRight
          ? "lg:grid-cols-[minmax(0,1fr)_370px]"
          : "lg:grid-cols-[minmax(0,1fr)]";

  const canvasColStart = showLeft ? "lg:col-start-2" : "lg:col-start-1";
  const rightColStart = showLeft ? "lg:col-start-3" : "lg:col-start-2";

  return (
    <main
      className={`grid bg-cream lg:h-[calc(100dvh-44px)] lg:grid-rows-[56px_minmax(0,1fr)] ${gridColsClass}`}
    >
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-white px-3 py-2 lg:col-span-full lg:px-5 lg:py-0">
        <div className="flex items-center gap-2.5 sm:gap-4">
          <Link
            href="/"
            aria-label="Kembali ke beranda"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-white text-ink transition hover:bg-sand sm:h-11 sm:w-11"
          >
            <ArrowLeft className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
          </Link>
          <div>
            <h1 className="font-serif text-base font-semibold leading-tight sm:text-xl">
              {title}
            </h1>
            <p className="text-[11px] text-muted sm:text-[13px]">{subtitle}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-sm font-semibold sm:gap-4">
          {data.module.slug === "reproduksi" && (
            <label className="flex items-center gap-2 text-xs font-semibold text-muted">
              Tampilan:
              <select
                value={reproFilter}
                onChange={(e) => {
                  setReproFilter(e.target.value as ReproViewFilter);
                  setSelectedMesh(null);
                }}
                aria-label="Filter tampilan reproduksi"
                className="min-h-9 rounded-xl border border-line bg-cream px-2.5 py-1 text-xs font-semibold text-ink outline-none focus:border-crimson"
              >
                <option value="ALL">Komparasi Keduanya</option>
                <option value="MALE">Reproduksi Pria</option>
                <option value="FEMALE">Reproduksi Wanita</option>
              </select>
            </label>
          )}

          <select
            value={data.module.slug}
            onChange={(e) => router.push(`/play/${e.target.value}`)}
            aria-label="Ganti modul anatomi"
            className="min-h-9 rounded-xl border border-line bg-cream px-2.5 py-1 text-xs font-semibold text-ink outline-none focus:border-crimson"
          >
            {ALL_MOCK_MODULES.map((item) => (
              <option key={item.module.slug} value={item.module.slug}>
                {item.module.titleId.split(":")[0].trim()}
                {item.isReady ? "" : " (Segera)"}
              </option>
            ))}
          </select>

          <input
            ref={fileInputRef}
            type="file"
            accept=".glb,.gltf"
            onChange={handleUploadCustomGlb}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title="Muat model 3D kustom dari perangkat"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-line bg-cream px-2.5 py-1 text-xs font-semibold text-ink transition hover:border-crimson"
          >
            <Box className="h-3.5 w-3.5 text-crimson" />
            <span className="hidden md:inline">
              {customGlbName ? `Model: ${customGlbName}` : "Ganti Model 3D"}
            </span>
            <Upload className="h-3 w-3 text-muted" />
          </button>

          <span className="text-muted">
            {exploredCount} dari {total} struktur
          </span>
          <span
            role="progressbar"
            aria-label="Progres struktur yang dipelajari"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            className="hidden h-2 w-40 rounded-full bg-sand sm:block"
          >
            <span
              className="block h-2 rounded-full bg-crimson transition-all"
              style={{ width: `${progress}%` }}
            />
          </span>
          <span className="rounded-full bg-rose-soft px-3 py-1.5 text-crimson-dark">
            {xp} XP
          </span>

          <div className="hidden items-center gap-1.5 lg:flex">
            <button
              type="button"
              onClick={() => setShowLeft((prev) => !prev)}
              aria-pressed={showLeft}
              title={showLeft ? "Sembunyikan daftar struktur" : "Tampilkan daftar struktur"}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-cream text-ink transition hover:bg-sand"
            >
              {showLeft ? (
                <PanelLeftClose className="h-4 w-4" />
              ) : (
                <PanelLeftOpen className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setShowRight((prev) => !prev)}
              aria-pressed={showRight}
              title={showRight ? "Sembunyikan AI Tutor" : "Tampilkan AI Tutor"}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-cream text-ink transition hover:bg-sand"
            >
              {showRight ? (
                <PanelRightClose className="h-4 w-4" />
              ) : (
                <PanelRightOpen className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      <section
        aria-label="Model 3D interaktif"
        className={`relative m-1.5 h-[62dvh] min-h-[380px] overflow-hidden rounded-2xl lg:row-start-2 lg:m-2 lg:h-auto lg:min-h-0 ${canvasColStart}`}
      >
        <div className="absolute inset-0">
          <SceneCanvas
            moduleSlug={data.module.slug}
            glbUrl={customGlbUrl ?? data.module.glbUrl}
            hotspots={data.hotspots}
            moduleTitle={data.module.titleId}
          />
        </div>
        <ViewerHud
          moduleSlug={data.module.slug}
          hotspots={data.hotspots}
          hasQuiz={data.questions.length > 0}
        />
        <QuizOverlay
          key={gameMode}
          moduleId={data.module.id}
          questions={data.questions}
          hotspots={data.hotspots}
        />
      </section>

      {showLeft && (
        <div className="lg:col-start-1 lg:row-start-2 lg:flex lg:h-full lg:min-h-0 lg:flex-col lg:overflow-hidden">
          <StructureSidebar
            hotspots={data.hotspots}
            moduleSlug={data.module.slug}
          />
        </div>
      )}

      {showRight && (
        <div
          className={`m-2 lg:row-start-2 lg:m-2 lg:ml-0 lg:flex lg:min-h-0 lg:flex-col lg:overflow-hidden ${rightColStart}`}
        >
          <AITutorPanel
            key={selectedMesh ?? "none"}
            hotspots={data.hotspots}
          />
        </div>
      )}
    </main>
  );
}
