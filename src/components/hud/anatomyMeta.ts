import type { BloodFlowType, HotspotCategory, OrganHotspotDTO } from "@/types/anatomy";

export const CATEGORY_ORDER: { key: HotspotCategory; label: string }[] = [
  { key: "CHAMBER", label: "Ruang Jantung" },
  { key: "VESSEL", label: "Pembuluh Darah Utama" },
  { key: "VALVE", label: "Katup Jantung" },
  { key: "SEPTUM", label: "Sekat Jantung" },
  { key: "CIRCULATION", label: "Jalur Sirkulasi Darah" },
  { key: "SKULL", label: "Tengkorak" },
  { key: "THORAX", label: "Rangka Toraks" },
  { key: "SPINE", label: "Tulang Belakang" },
  { key: "LIMB", label: "Tulang Anggota Gerak & Pelvis" },
  { key: "JOINT", label: "Sendi & Jenis Sendi" },
  { key: "MUSCLE_TYPE", label: "Jenis Jaringan Otot" },
  { key: "MUSCLE_MAJOR", label: "Otot Besar (Origo-Insersio)" },
  { key: "UPPER_AIRWAY", label: "Saluran Napas Atas" },
  { key: "LOWER_AIRWAY", label: "Saluran Napas Bawah" },
  { key: "LUNG_ALVEOLI", label: "Paru & Alveolus" },
  { key: "VENTILATION", label: "Mekanisme Ventilasi" },
  { key: "GI_UPPER", label: "Saluran Cerna Atas" },
  { key: "GI_LOWER", label: "Saluran Cerna Bawah" },
  { key: "GI_ACCESSORY", label: "Organ Pencernaan Aksesori" },
  { key: "BRAIN", label: "Otak & Lobus Serebral" },
  { key: "SPINAL_CNS", label: "Medula Spinalis" },
  { key: "PNS_CRANIAL", label: "Saraf Kranial & Tepi" },
  { key: "RENAL", label: "Struktur Ginjal" },
  { key: "NEPHRON", label: "Unit Nefron" },
  { key: "URINARY_TRACT", label: "Saluran Kemih" },
  { key: "ENDOCRINE_HEAD", label: "Kelenjar Kepala" },
  { key: "ENDOCRINE_NECK", label: "Kelenjar Leher & Toraks" },
  { key: "ENDOCRINE_ABDOMEN", label: "Kelenjar Abdomen" },
  { key: "REPRO_MALE", label: "Sistem Reproduksi Pria" },
  { key: "REPRO_FEMALE", label: "Sistem Reproduksi Wanita" },
  { key: "LYMPHATIC", label: "Organ Imun & Limfatik" },
  { key: "SKIN_LAYER", label: "Lapisan Kulit (Integumen)" },
  { key: "BODY_REGION", label: "Regio Tubuh Manusia (Full Body)" },
];

/** Removes parenthetical aliases, e.g. "Atrium Kanan (Serambi Kanan)" -> "Atrium Kanan". */
export function shortName(nameId: string): string {
  return nameId.replace(/\s*\([^)]*\)\s*/g, " ").trim();
}

export interface StructureBadge {
  label: string;
  dotClass: string;
  pillClass: string;
}

const CATEGORY_BADGE_LABELS: Partial<Record<HotspotCategory, string>> = {
  VALVE: "Katup jantung",
  SEPTUM: "Sekat jantung",
  CIRCULATION: "Jalur sirkulasi",
  SKULL: "Rangka kepala",
  THORAX: "Rangka toraks",
  SPINE: "Tulang belakang",
  LIMB: "Anggota gerak",
  JOINT: "Sendi & artikulasi",
  MUSCLE_TYPE: "Jaringan otot",
  MUSCLE_MAJOR: "Otot rangka utama",
  UPPER_AIRWAY: "Saluran napas atas",
  LOWER_AIRWAY: "Saluran napas bawah",
  LUNG_ALVEOLI: "Pertukaran gas",
  VENTILATION: "Mekanisme ventilasi",
  GI_UPPER: "Saluran cerna atas",
  GI_LOWER: "Saluran cerna bawah",
  GI_ACCESSORY: "Kelenjar pencernaan",
  BRAIN: "Sistem saraf pusat",
  SPINAL_CNS: "Medula spinalis",
  PNS_CRANIAL: "Saraf kranial & tepi",
  RENAL: "Organ ginjal",
  NEPHRON: "Unit filtrasi nefron",
  URINARY_TRACT: "Saluran kemih",
  ENDOCRINE_HEAD: "Kelenjar endokrin",
  ENDOCRINE_NECK: "Kelenjar endokrin",
  ENDOCRINE_ABDOMEN: "Kelenjar endokrin",
  REPRO_MALE: "Reproduksi pria",
  REPRO_FEMALE: "Reproduksi wanita",
  LYMPHATIC: "Imun & limfatik",
  SKIN_LAYER: "Lapisan integumen",
  BODY_REGION: "Regio tubuh utama",
};

export function getStructureBadge(hotspot: OrganHotspotDTO): StructureBadge {
  if (hotspot.physiologicalTag) {
    return {
      label: hotspot.physiologicalTag,
      dotClass: "bg-crimson",
      pillClass: "bg-rose-soft text-crimson-dark",
    };
  }

  const blood: BloodFlowType | undefined = hotspot.bloodType;

  if (blood === "OXYGENATED") {
    return {
      label: "Darah kaya O₂",
      dotClass: "bg-crimson",
      pillClass: "bg-rose-soft text-crimson-dark",
    };
  }
  if (blood === "DEOXYGENATED") {
    return {
      label: "Darah kaya CO₂",
      dotClass: "bg-[#2B8CAE]",
      pillClass: "bg-[#E1F0F5] text-teal",
    };
  }

  const label =
    (hotspot.category && CATEGORY_BADGE_LABELS[hotspot.category]) ||
    "Struktur anatomi";

  return {
    label,
    dotClass: "bg-muted",
    pillClass: "bg-sand text-muted",
  };
}
