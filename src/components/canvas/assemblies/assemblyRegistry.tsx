"use client";

import { DigestiveAssembly } from "@/components/canvas/assemblies/DigestiveAssembly";
import { EndocrineAssembly } from "@/components/canvas/assemblies/EndocrineAssembly";
import { ExcretoryAssembly } from "@/components/canvas/assemblies/ExcretoryAssembly";
import {
  FullBodyAssembly,
  IntegumentAssembly,
  LymphaticAssembly,
  ReproductiveAssembly,
} from "@/components/canvas/assemblies/FoundationAssemblies";
import { GlbModelAssembly } from "@/components/canvas/assemblies/GlbModelAssembly";
import { HeartAssembly } from "@/components/canvas/assemblies/HeartAssembly";
import { MuscleAssembly } from "@/components/canvas/assemblies/MuscleAssembly";
import { NervousAssembly } from "@/components/canvas/assemblies/NervousAssembly";
import { RespiratoryAssembly } from "@/components/canvas/assemblies/RespiratoryAssembly";
import { SkeletonAssembly } from "@/components/canvas/SkeletonAssembly";

export interface LegendItem {
  label: string;
  dotClass: string;
}

export const MODULE_LEGENDS: Record<string, LegendItem[]> = {
  jantung: [
    { label: "Darah kaya O₂ (Sistemik)", dotClass: "bg-rose-500" },
    { label: "Darah kaya CO₂ (Pulmonal)", dotClass: "bg-blue-500" },
    { label: "Katup Jantung", dotClass: "bg-slate-100" },
  ],
  rangka: [
    { label: "Tulang Utama & Gerak", dotClass: "bg-slate-100" },
    { label: "Sendi Mati/Kaku", dotClass: "bg-amber-400" },
    { label: "Sendi Gerak (Diartrosis)", dotClass: "bg-sky-400" },
  ],
  otot: [
    { label: "Otot Rangka & Besar", dotClass: "bg-red-500" },
    { label: "Otot Polos", dotClass: "bg-rose-400" },
    { label: "Otot Jantung", dotClass: "bg-red-800" },
  ],
  pernapasan: [
    { label: "Saluran Napas", dotClass: "bg-slate-300" },
    { label: "Paru & Alveolus", dotClass: "bg-rose-400" },
    { label: "Diafragma (Ventilasi)", dotClass: "bg-red-700" },
  ],
  pencernaan: [
    { label: "Saluran Cerna", dotClass: "bg-rose-500" },
    { label: "Hati & Empedu", dotClass: "bg-emerald-500" },
    { label: "Pankreas", dotClass: "bg-yellow-500" },
  ],
  saraf: [
    { label: "Lobus Otak", dotClass: "bg-sky-400" },
    { label: "Serebelum & Batang", dotClass: "bg-rose-500" },
    { label: "Medula & Saraf", dotClass: "bg-yellow-300" },
  ],
  ekskresi: [
    { label: "Ginjal", dotClass: "bg-rose-800" },
    { label: "Unit Nefron", dotClass: "bg-amber-400" },
    { label: "Ureter & Kemih", dotClass: "bg-yellow-300" },
  ],
  endokrin: [
    { label: "Kelenjar Kepala", dotClass: "bg-rose-500" },
    { label: "Tiroid & Paratiroid", dotClass: "bg-yellow-400" },
    { label: "Adrenal & Pankreas", dotClass: "bg-amber-500" },
  ],
  reproduksi: [
    { label: "Reproduksi Pria", dotClass: "bg-sky-400" },
    { label: "Reproduksi Wanita", dotClass: "bg-pink-500" },
  ],
  "imun-limfatik": [
    { label: "Nodus & Limfe", dotClass: "bg-emerald-400" },
    { label: "Timus", dotClass: "bg-lime-400" },
    { label: "Limpa & Sumsum", dotClass: "bg-rose-700" },
  ],
  integumen: [
    { label: "Epidermis", dotClass: "bg-amber-200" },
    { label: "Dermis", dotClass: "bg-rose-400" },
    { label: "Hipodermis", dotClass: "bg-yellow-400" },
  ],
  "tubuh-utuh": [
    { label: "Kepala & Toraks", dotClass: "bg-rose-500" },
    { label: "Abdomen & Pelvis", dotClass: "bg-emerald-500" },
    { label: "Anggota Gerak", dotClass: "bg-sky-400" },
  ],
};

function renderProceduralFallback(slug: string) {
  switch (slug) {
    case "rangka":
      return <SkeletonAssembly />;
    case "otot":
      return <MuscleAssembly />;
    case "pernapasan":
      return <RespiratoryAssembly />;
    case "pencernaan":
      return <DigestiveAssembly />;
    case "saraf":
      return <NervousAssembly />;
    case "ekskresi":
      return <ExcretoryAssembly />;
    case "endokrin":
      return <EndocrineAssembly />;
    case "reproduksi":
      return <ReproductiveAssembly />;
    case "imun-limfatik":
      return <LymphaticAssembly />;
    case "integumen":
      return <IntegumentAssembly />;
    case "tubuh-utuh":
      return <FullBodyAssembly />;
    case "jantung":
    default:
      return <HeartAssembly />;
  }
}

export function AnatomySceneAssembly({
  slug,
  glbUrl,
}: {
  slug: string;
  glbUrl?: string;
}) {
  const fallback = renderProceduralFallback(slug);

  if (!glbUrl) {
    return fallback;
  }

  return (
    <GlbModelAssembly glbUrl={glbUrl} slug={slug} fallback={fallback} />
  );
}
