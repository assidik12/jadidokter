"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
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
      <div className="h-16 animate-pulse rounded-2xl bg-sand lg:col-span-3" />
      <div className="hidden animate-pulse rounded-2xl bg-sand lg:block" />
      <div className="min-h-[420px] animate-pulse rounded-3xl bg-sand" />
      <div className="min-h-[420px] animate-pulse rounded-3xl bg-sand" />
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
        <h1 className="font-serif text-3xl font-semibold">Modul tidak tersedia</h1>
        <p className="mt-2 text-[15px] text-muted">
          {errorMsg ?? "Data modul tidak ditemukan."}
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-crimson px-5 text-sm font-semibold text-white hover:bg-crimson-dark"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke beranda
        </Link>
      </main>
    );
  }

  const total = data.hotspots.length;
  const progress = total > 0 ? Math.round((exploredCount / total) * 100) : 0;
  const { title, subtitle } = titleParts(
    data.module.titleId,
    data.module.difficulty
  );

  return (
    <main className="grid bg-cream lg:h-[calc(100dvh-44px)] lg:grid-cols-[280px_minmax(0,1fr)_420px] lg:grid-rows-[64px_minmax(0,1fr)]">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-white px-6 py-2 lg:col-span-3 lg:py-0">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            aria-label="Kembali ke beranda"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-white text-ink transition hover:bg-sand"
          >
            <ArrowLeft className="h-[18px] w-[18px]" />
          </Link>
          <div>
            <h1 className="font-serif text-xl font-semibold leading-tight">
              {title}
            </h1>
            <p className="text-[13px] text-muted">{subtitle}</p>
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
              </option>
            ))}
          </select>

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
          <span className="rounded-full bg-rose-soft px-3.5 py-2 text-crimson-dark">
            {xp} XP
          </span>
        </div>
      </header>

      <section
        aria-label="Model 3D interaktif"
        className="relative m-4 min-h-[460px] overflow-hidden rounded-3xl lg:col-start-2 lg:row-start-2 lg:min-h-0"
      >
        <div className="absolute inset-0">
          <SceneCanvas
            moduleSlug={data.module.slug}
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

      <div className="lg:col-start-1 lg:row-start-2 lg:min-h-0 lg:overflow-hidden">
        <StructureSidebar
          hotspots={data.hotspots}
          moduleSlug={data.module.slug}
        />
      </div>

      <div className="m-4 lg:col-start-3 lg:row-start-2 lg:m-4 lg:ml-0 lg:min-h-0">
        <AITutorPanel
          key={selectedMesh ?? "none"}
          hotspots={data.hotspots}
        />
      </div>
    </main>
  );
}
