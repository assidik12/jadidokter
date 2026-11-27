import {
  DIGESTIVE_HOTSPOTS_MOCK,
  DIGESTIVE_MODULE_MOCK,
  DIGESTIVE_QUESTIONS_MOCK,
} from "@/lib/mock/digestiveModule";
import {
  ENDOCRINE_HOTSPOTS_MOCK,
  ENDOCRINE_MODULE_MOCK,
  ENDOCRINE_QUESTIONS_MOCK,
} from "@/lib/mock/endocrineModule";
import {
  EXCRETORY_HOTSPOTS_MOCK,
  EXCRETORY_MODULE_MOCK,
  EXCRETORY_QUESTIONS_MOCK,
} from "@/lib/mock/excretoryModule";
import {
  FULL_BODY_HOTSPOTS_MOCK,
  FULL_BODY_MODULE_MOCK,
  FULL_BODY_QUESTIONS_MOCK,
  INTEGUMENT_HOTSPOTS_MOCK,
  INTEGUMENT_MODULE_MOCK,
  INTEGUMENT_QUESTIONS_MOCK,
  LYMPHATIC_HOTSPOTS_MOCK,
  LYMPHATIC_MODULE_MOCK,
  LYMPHATIC_QUESTIONS_MOCK,
  REPRO_HOTSPOTS_MOCK,
  REPRO_MODULE_MOCK,
  REPRO_QUESTIONS_MOCK,
} from "@/lib/mock/foundationModules";
import {
  HEART_HOTSPOTS_MOCK,
  HEART_MODULE_MOCK,
  HEART_QUESTIONS_MOCK,
} from "@/lib/mock/heartModule";
import {
  MUSCLE_HOTSPOTS_MOCK,
  MUSCLE_MODULE_MOCK,
  MUSCLE_QUESTIONS_MOCK,
} from "@/lib/mock/muscleModule";
import {
  NERVOUS_HOTSPOTS_MOCK,
  NERVOUS_MODULE_MOCK,
  NERVOUS_QUESTIONS_MOCK,
} from "@/lib/mock/nervousModule";
import {
  RESPIRATORY_HOTSPOTS_MOCK,
  RESPIRATORY_MODULE_MOCK,
  RESPIRATORY_QUESTIONS_MOCK,
} from "@/lib/mock/respiratoryModule";
import {
  SKELETON_HOTSPOTS_MOCK,
  SKELETON_MODULE_MOCK,
  SKELETON_QUESTIONS_MOCK,
} from "@/lib/mock/skeletonModule";
import type {
  AnatomyModuleDTO,
  ModulePayloadResponse,
  OrganHotspotDTO,
  QuizQuestionRecord,
} from "@/types/anatomy";

export interface ModuleBundle {
  module: AnatomyModuleDTO;
  hotspots: OrganHotspotDTO[];
  questions: QuizQuestionRecord[];
  badgeName: string;
  groupLabel: string;
  shortDesc: string;
  isReady?: boolean;
  estDuration?: string;
}

export const ALL_MOCK_MODULES: ModuleBundle[] = [
  {
    module: HEART_MODULE_MOCK,
    hotspots: HEART_HOTSPOTS_MOCK,
    questions: HEART_QUESTIONS_MOCK,
    badgeName: "Penjelajah Kardiovaskular",
    groupLabel: "Kardiorespirasi",
    shortDesc: "4 ruang, 4 katup, pembuluh besar, dan sirkulasi sistemik-pulmonal.",
    isReady: true,
    estDuration: "± 20 menit",
  },
  {
    module: SKELETON_MODULE_MOCK,
    hotspots: SKELETON_HOTSPOTS_MOCK,
    questions: SKELETON_QUESTIONS_MOCK,
    badgeName: "Ahli Osteologi Pra-FK",
    groupLabel: "Gerak & Penunjang",
    shortDesc: "Tulang utama, anggota gerak, dan 3 jenis sendi (sinartrosis–diartrosis).",
    isReady: true,
    estDuration: "± 20 menit",
  },
  {
    module: MUSCLE_MODULE_MOCK,
    hotspots: MUSCLE_HOTSPOTS_MOCK,
    questions: MUSCLE_QUESTIONS_MOCK,
    badgeName: "Ahli Miologi Pra-FK",
    groupLabel: "Gerak & Penunjang",
    shortDesc: "Otot rangka, polos, jantung, serta origo-insersio & fungsi otot besar.",
    isReady: true,
    estDuration: "± 15 menit",
  },
  {
    module: RESPIRATORY_MODULE_MOCK,
    hotspots: RESPIRATORY_HOTSPOTS_MOCK,
    questions: RESPIRATORY_QUESTIONS_MOCK,
    badgeName: "Navigator Respirasi",
    groupLabel: "Kardiorespirasi",
    shortDesc: "Saluran napas atas-bawah, paru, alveolus, dan animasi ventilasi.",
    isReady: true,
    estDuration: "± 15 menit",
  },
  {
    module: DIGESTIVE_MODULE_MOCK,
    hotspots: DIGESTIVE_HOTSPOTS_MOCK,
    questions: DIGESTIVE_QUESTIONS_MOCK,
    badgeName: "Spesialis Gastroenterologi",
    groupLabel: "Metabolisme & Ekskresi",
    shortDesc: "Saluran cerna mulut–anus serta hati, pankreas, dan kantung empedu.",
    isReady: true,
    estDuration: "± 20 menit",
  },
  {
    module: NERVOUS_MODULE_MOCK,
    hotspots: NERVOUS_HOTSPOTS_MOCK,
    questions: NERVOUS_QUESTIONS_MOCK,
    badgeName: "Pakar Neuroanatomi",
    groupLabel: "Kontrol & Regulasi",
    shortDesc: "Lobus otak, serebelum, batang otak, medula spinalis, saraf kranial & tepi.",
    isReady: true,
    estDuration: "± 20 menit",
  },
  {
    module: EXCRETORY_MODULE_MOCK,
    hotspots: EXCRETORY_HOTSPOTS_MOCK,
    questions: EXCRETORY_QUESTIONS_MOCK,
    badgeName: "Ahli Nefrologi Dasar",
    groupLabel: "Metabolisme & Ekskresi",
    shortDesc: "Ginjal, unit nefron (filtrasi–augmentasi), ureter, dan kandung kemih.",
    isReady: true,
    estDuration: "± 15 menit",
  },
  {
    module: ENDOCRINE_MODULE_MOCK,
    hotspots: ENDOCRINE_HOTSPOTS_MOCK,
    questions: ENDOCRINE_QUESTIONS_MOCK,
    badgeName: "Pengendali Hormon",
    groupLabel: "Kontrol & Regulasi",
    shortDesc: "Kelenjar hipofisis, tiroid, adrenal, pankreas, serta hormon utamanya.",
    isReady: true,
    estDuration: "± 15 menit",
  },
  {
    module: REPRO_MODULE_MOCK,
    hotspots: REPRO_HOTSPOTS_MOCK,
    questions: REPRO_QUESTIONS_MOCK,
    badgeName: "Dasar Embriologi & Reproduksi",
    groupLabel: "Sistem Dasar",
    shortDesc: "Anatomi reproduksi pria, wanita, dan komparasi dalam satu workspace.",
    isReady: true,
    estDuration: "± 15 menit",
  },
  {
    module: LYMPHATIC_MODULE_MOCK,
    hotspots: LYMPHATIC_HOTSPOTS_MOCK,
    questions: LYMPHATIC_QUESTIONS_MOCK,
    badgeName: "Penjaga Imunitas",
    groupLabel: "Sistem Dasar",
    shortDesc: "Timus, limpa, nodus limfatikus, sumsum tulang, dan pembuluh limfe.",
    isReady: true,
    estDuration: "± 15 menit",
  },
  {
    module: INTEGUMENT_MODULE_MOCK,
    hotspots: INTEGUMENT_HOTSPOTS_MOCK,
    questions: INTEGUMENT_QUESTIONS_MOCK,
    badgeName: "Dasar Dermatologi",
    groupLabel: "Sistem Dasar",
    shortDesc: "Epidermis, dermis, hipodermis, serta kelenjar keringat & folikel.",
    isReady: true,
    estDuration: "± 10 menit",
  },
  {
    module: FULL_BODY_MODULE_MOCK,
    hotspots: FULL_BODY_HOTSPOTS_MOCK,
    questions: FULL_BODY_QUESTIONS_MOCK,
    badgeName: "Peta Anatomi Tubuh Utuh",
    groupLabel: "Ringkasan Tubuh",
    shortDesc: "Kepala-leher, toraks, abdomen, pelvis, serta anggota gerak atas-bawah.",
    isReady: true,
    estDuration: "± 10 menit",
  },
];

export function getBadgeNameBySlugOrId(slugOrId: string): string {
  const bundle = ALL_MOCK_MODULES.find(
    (item) => item.module.slug === slugOrId || item.module.id === slugOrId
  );
  return bundle?.badgeName ?? "Penjelajah Anatomi Pra-FK";
}

export function getMockModulePayloadBySlug(
  slug: string
): ModulePayloadResponse | null {
  const bundle = ALL_MOCK_MODULES.find((item) => item.module.slug === slug);
  if (!bundle) return null;

  return {
    module: bundle.module,
    hotspots: bundle.hotspots,
    questions: bundle.questions.map(({ id, questionText, type }) => ({
      id,
      questionText,
      type,
    })),
  };
}

export function findAnyMockHotspotByMesh(
  meshName: string
): OrganHotspotDTO | undefined {
  for (const bundle of ALL_MOCK_MODULES) {
    const match = bundle.hotspots.find((h) => h.meshName === meshName);
    if (match) return match;
  }
  return undefined;
}

export function getMockQuizBundleByModuleId(moduleId: string): {
  moduleId: string;
  questions: QuizQuestionRecord[];
  badgeName: string;
} | null {
  const bundle = ALL_MOCK_MODULES.find(
    (item) => item.module.id === moduleId || item.module.slug === moduleId
  );
  if (!bundle) return null;

  return {
    moduleId: bundle.module.id,
    questions: bundle.questions,
    badgeName: bundle.badgeName,
  };
}
