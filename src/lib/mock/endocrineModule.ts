import type {
  AnatomyModuleDTO,
  OrganHotspotDTO,
  QuizQuestionRecord,
} from "@/types/anatomy";

export const ENDOCRINE_MODULE_MOCK: AnatomyModuleDTO = {
  id: "mod_endocrine_01",
  slug: "endokrin",
  titleId: "Sistem Endokrin: Kelenjar & Regulasi Hormon",
  glbUrl: "/models/endocrine-placeholder.glb",
  difficulty: "MENENGAH",
  orderIndex: 8,
};

export const ENDOCRINE_HOTSPOTS_MOCK: OrganHotspotDTO[] = [
  {
    id: "hs_endo_pituitary",
    meshName: "mesh_endocrine_pituitary",
    nameId: "Kelenjar Hipofisis (Pituitari)",
    nameLatin: "Glandula pituitaria (Hypophysis)",
    summarySmp:
      "Kelenjar kecil di dasar otak yang dijuluki 'master gland' karena mengatur kerja kelenjar hormon lainnya.",
    summarySma:
      "Berada di sela tursika di bawah hipotalamus. Lobus anterior menyekresikan GH, TSH, ACTH, FSH, LH, dan prolaktin; lobus posterior menyimpan serta melepaskan ADH (vasopresin) dan oksitosin.",
    cameraPosJson: { position: [0.6, 1.65, 2.0], target: [0.0, 1.48, 0.05] },
    category: "ENDOCRINE_HEAD",
    physiologicalTag: "GH, TSH, ACTH, ADH",
  },
  {
    id: "hs_endo_pineal",
    meshName: "mesh_endocrine_pineal",
    nameId: "Kelenjar Pineal",
    nameLatin: "Glandula pinealis",
    summarySmp:
      "Kelenjar kecil di otak yang menghasilkan hormon melatonin untuk mengatur siklus tidur dan bangun.",
    summarySma:
      "Menyekresikan hormon melatonin berdasarkan sinyal gelap-terang dari nukleus suprakiasmatikus untuk menyinkronkan ritme sirkadian tubuh.",
    cameraPosJson: { position: [-0.8, 1.7, -1.8], target: [0.0, 1.54, -0.12] },
    category: "ENDOCRINE_HEAD",
    physiologicalTag: "Melatonin · Sirkadian",
  },
  {
    id: "hs_endo_thyroid",
    meshName: "mesh_endocrine_thyroid",
    nameId: "Kelenjar Tiroid (Gondok)",
    nameLatin: "Glandula thyroidea",
    summarySmp:
      "Kelenjar berbentuk kupu-kupu di leher yang menghasilkan hormon tiroksin untuk mengatur kecepatan metabolisme tubuh.",
    summarySma:
      "Menyekresikan hormon tiroksin (T4) dan triiodotironin (T3) yang membutuhkan iodium untuk meningkatkan laju metabolisme basal, serta kalsitonin untuk menurunkan kadar Ca²⁺ darah.",
    cameraPosJson: { position: [0.0, 1.05, 2.2], target: [0.0, 0.92, 0.1] },
    category: "ENDOCRINE_NECK",
    physiologicalTag: "T3, T4 & Kalsitonin",
  },
  {
    id: "hs_endo_parathyroid",
    meshName: "mesh_endocrine_parathyroid",
    nameId: "Kelenjar Paratiroid",
    nameLatin: "Glandulae parathyroideae",
    summarySmp:
      "Empat kelenjar mungil di belakang tiroid yang menjaga kadar kalsium darah tetap seimbang.",
    summarySma:
      "Menyekresikan hormon paratiroid (PTH) yang meningkatkan kadar Ca²⁺ darah dengan merangsang osteoklas tulang, reabsorpsi Ca²⁺ di ginjal, dan aktivasi vitamin D.",
    cameraPosJson: { position: [1.1, 1.05, -2.0], target: [0.0, 0.92, -0.05] },
    category: "ENDOCRINE_NECK",
    physiologicalTag: "PTH · Homeostasis Ca²⁺",
  },
  {
    id: "hs_endo_adrenal",
    meshName: "mesh_endocrine_adrenal",
    nameId: "Kelenjar Adrenal (Suprarenal)",
    nameLatin: "Glandula suprarenalis",
    summarySmp:
      "Kelenjar di atas kedua ginjal yang menghasilkan hormon adrenalin saat kita gugup atau terancam.",
    summarySma:
      "Korteks adrenal menghasilkan aldosteron (mineralokortikoid) dan kortisol (glukokortikoid); medula adrenal melepaskan epinefrin (adrenalin) dan norepinefrin untuk respons stres akut.",
    cameraPosJson: { position: [-1.4, 0.35, 2.3], target: [-0.45, 0.18, 0.0] },
    category: "ENDOCRINE_ABDOMEN",
    physiologicalTag: "Adrenalin & Kortisol",
  },
  {
    id: "hs_endo_pancreas",
    meshName: "mesh_endocrine_pancreas",
    nameId: "Pankreas Endokrin (Pulau Langerhans)",
    nameLatin: "Insulae pancreaticae",
    summarySmp:
      "Bagian pankreas yang menghasilkan insulin untuk menurunkan gula darah dan glukagon untuk menaikkannya.",
    summarySma:
      "Sel beta menyekresikan insulin (memicu ambilan glukosa oleh sel & glikogenesis), sedangkan sel alfa menyekresikan glukagon (memicu glikogenolisis di hati) untuk menjaga normoglikemia.",
    cameraPosJson: { position: [1.1, 0.0, 2.3], target: [0.18, -0.08, 0.05] },
    category: "ENDOCRINE_ABDOMEN",
    physiologicalTag: "Insulin & Glukagon",
  },
  {
    id: "hs_endo_gonads",
    meshName: "mesh_endocrine_gonads",
    nameId: "Kelenjar Gonad (Ovarium / Testis)",
    nameLatin: "Gonades (Ovarium / Testis)",
    summarySmp:
      "Kelenjar reproduksi yang juga menghasilkan hormon seks: estrogen-progesteron pada wanita dan testosteron pada pria.",
    summarySma:
      "Dikontrol FSH dan LH dari hipofisis anterior. Testis (sel Leydig) menghasilkan testosteron; folikel ovarium & korpus luteum menghasilkan estrogen dan progesteron.",
    cameraPosJson: { position: [0.0, -0.8, 2.4], target: [0.0, -0.88, 0.05] },
    category: "ENDOCRINE_ABDOMEN",
    physiologicalTag: "Estrogen, Progesteron, Testosteron",
  },
];

export const ENDOCRINE_QUESTIONS_MOCK: QuizQuestionRecord[] = [
  {
    id: "q_endo_1",
    questionText:
      "Klik kelenjar di dasar otak yang berperan sebagai master gland dan menghasilkan hormon GH, TSH, serta ADH!",
    type: "PIN_3D",
    targetMeshName: "mesh_endocrine_pituitary",
    explanationId:
      "Kelenjar hipofisis (pituitari) mengatur berbagai kelenjar target di tubuh melalui hormon tropiknya sekaligus melepaskan ADH dan oksitosin.",
  },
  {
    id: "q_endo_2",
    questionText:
      "Kelenjar manakah yang berbentuk seperti kupu-kupu di leher dan memerlukan iodium untuk membentuk hormon pengatur laju metabolisme?",
    type: "PIN_3D",
    targetMeshName: "mesh_endocrine_thyroid",
    explanationId:
      "Kelenjar tiroid menyintesis hormon T3 dan T4 (tiroksin) yang membutuhkan iodium untuk mengendalikan metabolisme basal.",
  },
  {
    id: "q_endo_3",
    questionText:
      "Klik organ endokrin yang memiliki Pulau Langerhans (sel alfa dan sel beta) untuk menjaga keseimbangan kadar glukosa darah!",
    type: "PIN_3D",
    targetMeshName: "mesh_endocrine_pancreas",
    explanationId:
      "Pankreas endokrin mengeluarkan insulin dari sel beta untuk menurunkan glukosa darah dan glukagon dari sel alfa untuk menaikkannya.",
  },
  {
    id: "q_endo_4",
    questionText:
      "Hormon adrenalin (epinefrin) dan kortisol saat menghadapi stres akut disekresikan oleh kelenjar yang berada di atas ginjal. Klik kelenjar tersebut!",
    type: "CASE_MCQ",
    targetMeshName: "mesh_endocrine_adrenal",
    explanationId:
      "Kelenjar adrenal (suprarenalis) terletak tepat di kutub atas kedua ginjal dan memproduksi kortisol serta katekolamin (adrenalin).",
  },
];
