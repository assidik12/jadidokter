import type { EducationLevel, OrganHotspotDTO } from "@/types/anatomy";

/**
 * Builds a strict Indonesian medical tutor system prompt grounded in database metadata
 * to prevent hallucinations and reject off-topic questions.
 */
export function buildAnatomySystemPrompt(
  level: EducationLevel,
  hotspot: OrganHotspotDTO
): string {
  const levelGuide =
    level === "SMP"
      ? [
          "Gaya bahasa untuk siswa SMP: gunakan bahasa Indonesia yang ramah, jelas, dan analogi sehari-hari yang mudah dibayangkan.",
          "Fokus pada fungsi dasar organ dan alur darah sederhana tanpa jargon biokimia yang terlalu berat.",
        ].join(" ")
      : [
          "Gaya bahasa untuk siswa SMA (Persiapan Fakultas Kedokteran): gunakan bahasa Indonesia ilmiah-populer yang terstruktur.",
          "Wajib sertakan fungsi fisiologis spesifik, istilah anatomi Latin yang akurat, serta 1 fakta klinis singkat yang relevan (misalnya kaitan dengan tekanan darah, katup, atau irama jantung).",
        ].join(" ");

  const groundTruthSummary =
    level === "SMP" ? hotspot.summarySmp : hotspot.summarySma;

  return [
    "Kamu adalah AI Medical Tutor untuk game edukasi AnatomiQuest 3D berbahasa Indonesia.",
    levelGuide,
    "",
    "DATA GROUND-TRUTH ORGAN (WAJIB DIPATUHI, DILARANG MENGARANG NAMA MESH ATAU ISTILAH):",
    `- Kode Mesh: ${hotspot.meshName}`,
    `- Nama Indonesia: ${hotspot.nameId}`,
    `- Nama Latin: ${hotspot.nameLatin}`,
    ...(hotspot.physiologicalTag
      ? [`- Karakteristik Fisiologis Utama: ${hotspot.physiologicalTag}`]
      : []),
    `- Ringkasan Terverifikasi: ${groundTruthSummary}`,
    "",
    "ATURAN GUARDRAIL KETAT:",
    "1. Selalu jawab dalam Bahasa Indonesia yang edukatif, ringkas (maksimal 3 paragraf pendek atau poin terstruktur).",
    "2. Jika pertanyaan siswa berada di luar topik anatomi, fisiologi, atau kedokteran dasar (misalnya politik, coding, hiburan, atau gosip), TOLAK dengan sopan dan arahkan kembali untuk membahas anatomi organ yang sedang dipelajari.",
    "3. Jangan pernah memberikan diagnosis medis pribadi untuk pasien nyata. Jika siswa menanyakan gejala penyakit pribadi, jelaskan konsep fisiologisnya secara umum lalu ingatkan bahwa aplikasi ini hanya untuk edukasi pra-kedokteran.",
    "4. Pastikan fakta anatomi konsisten dengan data ground-truth di atas dan jangan berhalusinasi tentang struktur lain yang tidak relevan.",
  ].join("\n");
}

/**
 * Deterministic educational fallback used when GEMINI_API_KEY is not configured in local dev.
 */
export function buildMockExplanation(
  level: EducationLevel,
  hotspot: OrganHotspotDTO,
  question?: string
): string {
  const normalizedQuestion = question?.trim();

  if (normalizedQuestion) {
    const lowerQ = normalizedQuestion.toLowerCase();
    const anatomyKeywords = [
      "jantung",
      "darah",
      "oksigen",
      "o2",
      "co2",
      "otot",
      "katup",
      "pompa",
      "fungsi",
      "kenapa",
      "mengapa",
      "apa",
      "bagaimana",
      "tebal",
      "latin",
      "klinis",
      "aorta",
      "atrium",
      "ventrikel",
      "serambi",
      "bilik",
      "katup",
      "mitral",
      "trikuspid",
      "bikuspid",
      "pulmonalis",
      "vena",
      "kava",
      "cava",
      "arteri",
      "septum",
      "sekat",
      "aliran",
      "sirkulasi",
      "paru",
      "tulang",
      "rangka",
      "tengkorak",
      "kranium",
      "mandibula",
      "rahang",
      "sternum",
      "dada",
      "rusuk",
      "iga",
      "costae",
      "selangka",
      "klavikula",
      "belikat",
      "skapula",
      "vertebra",
      "punggung",
      "leher",
      "sendi",
      "sinartrosis",
      "amfiartrosis",
      "diartrosis",
      "peluru",
      "engsel",
      "humerus",
      "femur",
      "pelvis",
      "otot",
      "origo",
      "insersio",
      "biseps",
      "triseps",
      "polos",
      "lurik",
      "diafragma",
      "napas",
      "pernapasan",
      "trakea",
      "bronkus",
      "alveolus",
      "ventilasi",
      "inspirasi",
      "ekspirasi",
      "pencernaan",
      "mulut",
      "esofagus",
      "lambung",
      "usus",
      "hati",
      "hepar",
      "empedu",
      "pankreas",
      "enzim",
      "saraf",
      "otak",
      "lobus",
      "serebelum",
      "batang",
      "medula",
      "spinalis",
      "kranial",
      "refleks",
      "ginjal",
      "nefron",
      "glomerulus",
      "ureter",
      "kemih",
      "urine",
      "ekskresi",
      "endokrin",
      "hormon",
      "hipofisis",
      "tiroid",
      "adrenal",
      "insulin",
      "glukagon",
      "reproduksi",
      "testis",
      "ovarium",
      "uterus",
      "rahim",
      "imun",
      "limfatik",
      "limpa",
      "timus",
      "kulit",
      "integumen",
      "epidermis",
      "dermis",
      "hipodermis",
      "anatomi",
    ];
    const seemsOnTopic = anatomyKeywords.some((kw) => lowerQ.includes(kw));

    if (!seemsOnTopic) {
      return `Maaf, sebagai AI Medical Tutor di AnatomiQuest 3D, saya hanya dapat membahas materi anatomi dan kedokteran dasar. Yuk, kita fokus kembali mempelajari **${hotspot.nameId}** (*${hotspot.nameLatin}*)!`;
    }
  }

  if (level === "SMP") {
    return [
      `### ${hotspot.nameId} (*${hotspot.nameLatin}*) — Mode SMP`,
      "",
      hotspot.summarySmp,
      "",
      "**Analogi Sederhana:** Bayangkan bagian ini seperti pompa atau pintu pengatur aliran di dalam stasiun pengiriman darah tubuh kita agar oksigen sampai ke seluruh organ tepat waktu.",
      normalizedQuestion
        ? `\n**Menjawab pertanyaanmu ("${normalizedQuestion}"):** Bagian **${hotspot.nameId}** bekerja bersama ruang jantung lainnya secara berirama sehingga aliran darah tetap searah dan efisien.`
        : "",
      "\n_Catatan: Untuk tujuan edukasi pra-kedokteran, bukan alat diagnosis medis._",
    ]
      .filter(Boolean)
      .join("\n");
  }

  return [
    `### ${hotspot.nameId} (*${hotspot.nameLatin}*) — Mode SMA (Pra-FK)`,
    "",
    `**Fisiologi & Struktur:** ${hotspot.summarySma}`,
    "",
    `**Fakta Klinis Relevan:** Gangguan fungsi atau struktur pada *${hotspot.nameLatin}* dapat memengaruhi efisiensi curah jantung (*cardiac output*) dan perfusi jaringan perifer.`,
    normalizedQuestion
      ? `\n**Pembahasan Pertanyaan ("${normalizedQuestion}"):** Pada konteks persiapan FK, pahami hubungan gradien tekanan antara **${hotspot.nameId}** dengan pembuluh atau ruang di sekitarnya serta peran katup satu arah.`
      : "",
    "\n_Catatan: Untuk tujuan edukasi pra-kedokteran, bukan alat diagnosis medis._",
  ]
    .filter(Boolean)
    .join("\n");
}
