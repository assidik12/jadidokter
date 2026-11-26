import type {
  AnatomyModuleDTO,
  OrganHotspotDTO,
  QuizQuestionRecord,
} from "@/types/anatomy";

export const EXCRETORY_MODULE_MOCK: AnatomyModuleDTO = {
  id: "mod_excretory_01",
  slug: "ekskresi",
  titleId: "Sistem Ekskresi: Ginjal, Nefron & Saluran Kemih",
  glbUrl: "/models/excretory-placeholder.glb",
  difficulty: "MENENGAH",
  orderIndex: 7,
};

export const EXCRETORY_HOTSPOTS_MOCK: OrganHotspotDTO[] = [
  {
    id: "hs_renal_kidney_left",
    meshName: "mesh_excretory_kidney_left",
    nameId: "Ginjal (Korteks & Medula)",
    nameLatin: "Ren (Cortex & Medulla renalis)",
    summarySmp:
      "Sepasang organ berbentuk kacang merah yang menyaring darah untuk membuang racun urea dan kelebihan air sebagai urine.",
    summarySma:
      "Organ retroperitoneal setinggi T12–L3 yang memiliki lapisan luar korteks renalis (lokasi korpuskel ginjal) dan medula renalis (piramida ginjal & lengkung Henle).",
    cameraPosJson: { position: [1.6, 0.75, 2.5], target: [0.65, 0.55, 0.0] },
    category: "RENAL",
    physiologicalTag: "Korteks & Medula",
  },
  {
    id: "hs_renal_pelvis",
    meshName: "mesh_excretory_renal_pelvis",
    nameId: "Pelvis Renalis (Rongga Ginjal)",
    nameLatin: "Pelvis renalis",
    summarySmp:
      "Bagian tengah ginjal berbentuk corong yang mengumpulkan urine dari saluran-saluran ginjal sebelum dialirkan ke ureter.",
    summarySma:
      "Ruang pengumpul berbentuk corong yang menerima urine dari kaliks minor dan kaliks mayor lalu meneruskannya ke ureter.",
    cameraPosJson: { position: [-1.4, 0.65, 2.3], target: [-0.55, 0.55, 0.05] },
    category: "RENAL",
    physiologicalTag: "Penampung Urine Ginjal",
  },
  {
    id: "hs_nephron_glomerulus",
    meshName: "mesh_excretory_glomerulus",
    nameId: "Glomerulus & Kapsul Bowman",
    nameLatin: "Glomerulus & Capsula glomeruli",
    summarySmp:
      "Saringan pertama di dalam nefron ginjal yang menyaring darah sehingga menghasilkan urine primer (filtrat).",
    summarySma:
      "Anyaman kapiler fenestrata bertekanan tinggi yang melakukan filtrasi darah ke ruang Bowman, menyaring air, glukosa, asam amino, dan urea namun menahan sel darah serta protein besar.",
    cameraPosJson: { position: [-2.2, 0.95, 2.0], target: [-1.35, 0.65, 0.2] },
    category: "NEPHRON",
    physiologicalTag: "Tahap 1: Filtrasi",
  },
  {
    id: "hs_nephron_tubules",
    meshName: "mesh_excretory_nephron_tubule",
    nameId: "Tubulus Kontortus & Lengkung Henle",
    nameLatin: "Tubulus renalis & Ansa nephroni",
    summarySmp:
      "Saluran berkelok di nefron yang menyerap kembali zat berguna seperti glukosa dan air (reabsorpsi) lalu membuang sisa tambahan (augmentasi).",
    summarySma:
      "Tubulus proksimal mereabsorpsi 100% glukosa-asam amino dan ~65% air/Na⁺; Lengkung Henle membentuk gradien osmotik medula; Tubulus distal melakukan sekresi (augmentasi) H⁺ dan K⁺.",
    cameraPosJson: { position: [-2.1, 0.25, 2.1], target: [-1.35, 0.15, 0.2] },
    category: "NEPHRON",
    physiologicalTag: "Tahap 2-3: Reabsorpsi & Augmentasi",
  },
  {
    id: "hs_renal_ureter",
    meshName: "mesh_excretory_ureter",
    nameId: "Ureter",
    nameLatin: "Ureter",
    summarySmp:
      "Dua saluran ramping berotot yang mengalirkan urine dari ginjal kanan dan kiri menuju kandung kemih.",
    summarySma:
      "Saluran retroperitoneal sepanjang ~25–30 cm dengan otot polos yang mendorong urine secara peristaltik ke vesika urinaria.",
    cameraPosJson: { position: [0.4, -0.1, 2.7], target: [0.0, -0.12, 0.0] },
    category: "URINARY_TRACT",
    physiologicalTag: "Peristaltik Urine",
  },
  {
    id: "hs_renal_bladder",
    meshName: "mesh_excretory_bladder",
    nameId: "Kandung Kemih",
    nameLatin: "Vesica urinaria",
    summarySmp:
      "Kantung otot elastis di rongga panggul yang menampung urine sementara sebelum dikeluarkan dari tubuh.",
    summarySma:
      "Dinding otot detrusor dan epitel transisional (urotelium) yang mampu meregang hingga menampung ~300–500 mL urine sebelum memicu refleks mikturisi.",
    cameraPosJson: { position: [0.0, -0.85, 2.5], target: [0.0, -0.88, 0.08] },
    category: "URINARY_TRACT",
    physiologicalTag: "Otot Detrusor · Urotelium",
  },
  {
    id: "hs_renal_urethra",
    meshName: "mesh_excretory_urethra",
    nameId: "Uretra",
    nameLatin: "Urethra",
    summarySmp:
      "Saluran paling akhir yang mengeluarkan urine dari kandung kemih keluar dari tubuh.",
    summarySma:
      "Saluran keluarnya urine yang dikontrol oleh sfingter uretra internus (otot polos involunter) dan eksternus (otot rangka volunter).",
    cameraPosJson: { position: [0.0, -1.25, 2.3], target: [0.0, -1.28, 0.08] },
    category: "URINARY_TRACT",
    physiologicalTag: "Ekskresi Urine Akhir",
  },
];

export const EXCRETORY_QUESTIONS_MOCK: QuizQuestionRecord[] = [
  {
    id: "q_excretory_1",
    questionText:
      "Klik bagian pada model nefron yang melakukan proses filtrasi darah pertama kali untuk membentuk urine primer!",
    type: "PIN_3D",
    targetMeshName: "mesh_excretory_glomerulus",
    explanationId:
      "Glomerulus dan Kapsul Bowman menyaring plasma darah berdasarkan ukuran dan muatan, menghasilkan filtrat glomerulus (urine primer).",
  },
  {
    id: "q_excretory_2",
    questionText:
      "Pada bagian nefron manakah glukosa dan asam amino diserap kembali 100% ke kapiler peritubular selama tahap reabsorpsi?",
    type: "CASE_MCQ",
    targetMeshName: "mesh_excretory_nephron_tubule",
    explanationId:
      "Tubulus kontortus proksimal mereabsorpsi seluruh glukosa dan asam amino secara transpor aktif sekunder agar tidak terbuang dalam urine.",
  },
  {
    id: "q_excretory_3",
    questionText:
      "Klik saluran berotot polos yang menghubungkan pelvis renalis dengan kandung kemih menggunakan gerakan peristaltik!",
    type: "PIN_3D",
    targetMeshName: "mesh_excretory_ureter",
    explanationId:
      "Ureter menyalurkan urine secara satu arah dari ginjal ke kandung kemih melalui kontraksi peristaltik dinding otot polosnya.",
  },
  {
    id: "q_excretory_4",
    questionText:
      "Klik organ berotot detrusor dan epitel transisional yang berfungsi menampung urine sebelum mikturisi!",
    type: "PIN_3D",
    targetMeshName: "mesh_excretory_bladder",
    explanationId:
      "Kandung kemih (Vesica urinaria) memiliki urotelium yang dapat meregang dan otot detrusor untuk menampung serta mengeluarkan urine.",
  },
];
