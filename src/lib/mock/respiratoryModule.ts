import type {
  AnatomyModuleDTO,
  OrganHotspotDTO,
  QuizQuestionRecord,
} from "@/types/anatomy";

export const RESPIRATORY_MODULE_MOCK: AnatomyModuleDTO = {
  id: "mod_resp_01",
  slug: "pernapasan",
  titleId: "Sistem Pernapasan: Saluran Napas & Ventilasi",
  glbUrl: "/models/respiratory-placeholder.glb",
  difficulty: "DASAR",
  orderIndex: 4,
};

export const RESPIRATORY_HOTSPOTS_MOCK: OrganHotspotDTO[] = [
  {
    id: "hs_resp_nasal",
    meshName: "mesh_resp_nasal_cavity",
    nameId: "Rongga Hidung",
    nameLatin: "Cavum nasi",
    summarySmp:
      "Pintu masuk utama udara yang menyaring debu dengan rambut hidung, menghangatkan, dan melembapkan udara.",
    summarySma:
      "Dilapisi epitel kolumnar bertingkat semu bersilia dengan sel goblet dan konka nasalis yang menciptakan turbulensi untuk filtrasi, humidifikasi, dan termoregulasi udara inspirasi.",
    cameraPosJson: { position: [0.6, 1.75, 2.4], target: [0.0, 1.48, 0.2] },
    category: "UPPER_AIRWAY",
    physiologicalTag: "Filtrasi & Humidifikasi",
  },
  {
    id: "hs_resp_pharynx",
    meshName: "mesh_resp_pharynx",
    nameId: "Faring (Tekak)",
    nameLatin: "Pharynx",
    summarySmp:
      "Persimpangan saluran napas dan saluran makanan di belakang rongga hidung dan mulut.",
    summarySma:
      "Saluran fibromuskular sepanjang ~13 cm yang terbagi menjadi nasofaring, orofaring, dan laringofaring sebagai jalur bersama udara dan bolus makanan.",
    cameraPosJson: { position: [1.1, 1.45, 2.3], target: [0.0, 1.22, -0.05] },
    category: "UPPER_AIRWAY",
    physiologicalTag: "Persimpangan Napas-Cerna",
  },
  {
    id: "hs_resp_larynx",
    meshName: "mesh_resp_larynx",
    nameId: "Laring (Kotak Suara)",
    nameLatin: "Larynx",
    summarySmp:
      "Saluran di leher yang berisi pita suara serta katup epiglotis agar makanan tidak masuk ke paru-paru.",
    summarySma:
      "Struktur kartilago (tiroid, krikoid, epiglotis) yang melindungi jalan napas bawah saat menelan dan menghasilkan fonasi melalui getaran plika vokalis.",
    cameraPosJson: { position: [-1.1, 1.1, 2.4], target: [0.0, 0.92, 0.05] },
    category: "UPPER_AIRWAY",
    physiologicalTag: "Fonasi & Epiglotis",
  },
  {
    id: "hs_resp_trachea",
    meshName: "mesh_resp_trachea",
    nameId: "Trakea (Batang Tenggorok)",
    nameLatin: "Trachea",
    summarySmp:
      "Pipa udara berangka cincin tulang rawan huruf C agar saluran napas selalu terbuka menuju paru-paru.",
    summarySma:
      "Saluran sepanjang ~10–12 cm dengan 16–20 cincin kartilago hialin berbentuk C dan epitel bersilia (eskalator mukosiliar) yang bercabang di karina.",
    cameraPosJson: { position: [0.5, 0.72, 2.6], target: [0.0, 0.55, 0.02] },
    category: "LOWER_AIRWAY",
    physiologicalTag: "Cincin Kartilago C",
  },
  {
    id: "hs_resp_bronchus",
    meshName: "mesh_resp_bronchus",
    nameId: "Bronkus Primer",
    nameLatin: "Bronchus principalis",
    summarySmp:
      "Dua cabang utama dari trakea yang mengalirkan udara masuk ke paru-paru kanan dan kiri.",
    summarySma:
      "Percabangan karina menjadi bronkus utama kanan (lebih pendek, lebar, dan vertikal) dan kiri sebelum bercabang menjadi bronkus lobaris serta segmental.",
    cameraPosJson: { position: [0.0, 0.35, 2.6], target: [0.0, 0.2, 0.0] },
    category: "LOWER_AIRWAY",
    physiologicalTag: "Percabangan Karina",
  },
  {
    id: "hs_resp_right_lung",
    meshName: "mesh_resp_right_lung",
    nameId: "Paru-paru Kanan (3 Lobus)",
    nameLatin: "Pulmo dexter",
    summarySmp:
      "Paru-paru sisi kanan yang memiliki tiga bagian (lobus) dan ukurannya sedikit lebih besar.",
    summarySma:
      "Terdiri atas lobus superior, medius, dan inferior yang dipisahkan fisura horizontal dan oblik; dibungkus pleura viseralis dan parietalis berisi cairan pleura.",
    cameraPosJson: { position: [-1.9, 0.25, 2.9], target: [-0.68, 0.05, 0.0] },
    category: "LUNG_ALVEOLI",
    physiologicalTag: "3 Lobus · Pleura",
  },
  {
    id: "hs_resp_left_lung",
    meshName: "mesh_resp_left_lung",
    nameId: "Paru-paru Kiri (2 Lobus)",
    nameLatin: "Pulmo sinister",
    summarySmp:
      "Paru-paru sisi kiri yang memiliki dua lobus dan lekukan kecil untuk memberi ruang bagi jantung.",
    summarySma:
      "Memiliki dua lobus (superior dan inferior) serta insisura kardiaka tempat jantung bersandar di mediastinum medial.",
    cameraPosJson: { position: [1.9, 0.25, 2.9], target: [0.68, 0.05, 0.0] },
    category: "LUNG_ALVEOLI",
    physiologicalTag: "2 Lobus · Insisura Kardiaka",
  },
  {
    id: "hs_resp_alveolus",
    meshName: "mesh_resp_alveolus",
    nameId: "Alveolus (Kantung Udara)",
    nameLatin: "Alveoli pulmonis",
    summarySmp:
      "Gelembung-gelembung udara sangat kecil tempat pertukaran oksigen masuk ke darah dan karbon dioksida keluar.",
    summarySma:
      "Unit fungsional pertukaran gas dengan epitel skuamosa selapis (pneumosit tipe I), penghasil surfaktan (pneumosit tipe II), dan membran respirasi tipis untuk difusi O₂/CO₂.",
    cameraPosJson: { position: [1.5, -0.15, 2.2], target: [0.55, -0.18, 0.25] },
    category: "LUNG_ALVEOLI",
    bloodType: "OXYGENATED",
    physiologicalTag: "Difusi O₂ ↔ CO₂",
  },
  {
    id: "hs_resp_diaphragm",
    meshName: "mesh_resp_diaphragm",
    nameId: "Diafragma (Mekanisme Ventilasi)",
    nameLatin: "Diaphragma",
    summarySmp:
      "Otot pemisah rongga dada dan perut. Saat berkontraksi mendatar, rongga dada membesar dan udara masuk (inspirasi).",
    summarySma:
      "Menggerakkan 75% volume tidal saat bernapas tenang. Kontraksi diafragma menurunkan tekanan intrapulmoner di bawah tekanan atmosfer (Hukum Boyle) sehingga udara mengalir masuk.",
    cameraPosJson: { position: [0.0, -0.55, 2.9], target: [0.0, -0.68, 0.0] },
    category: "VENTILATION",
    physiologicalTag: "Inspirasi ↔ Ekspirasi",
  },
];

export const RESPIRATORY_QUESTIONS_MOCK: QuizQuestionRecord[] = [
  {
    id: "q_resp_1",
    questionText:
      "Klik struktur gelembung mikroskopis di paru-paru tempat berlangsungnya difusi oksigen ke kapiler darah dan pelepasan CO₂!",
    type: "PIN_3D",
    targetMeshName: "mesh_resp_alveolus",
    explanationId:
      "Alveolus memiliki dinding epitel skuamosa selapis yang berdekatan langsung dengan kapiler paru sehingga pertukaran gas O₂ dan CO₂ terjadi secara difusi.",
  },
  {
    id: "q_resp_2",
    questionText:
      "Klik otot kubah utama yang berkontraksi dan mendatar untuk menurunkan tekanan rongga dada selama fase inspirasi!",
    type: "PIN_3D",
    targetMeshName: "mesh_resp_diaphragm",
    explanationId:
      "Saat diafragma berkontraksi, volumenya memperbesar rongga toraks dan menurunkan tekanan intrapulmoner sesuai Hukum Boyle sehingga udara terhisap masuk.",
  },
  {
    id: "q_resp_3",
    questionText:
      "Struktur saluran napas atas manakah yang memiliki katup epiglotis untuk mencegah aspirasi makanan saat menelan?",
    type: "CASE_MCQ",
    targetMeshName: "mesh_resp_larynx",
    explanationId:
      "Laring memiliki kartilago epiglotis yang menutup aditus laring saat proses menelan agar bolus makanan masuk ke esofagus.",
  },
  {
    id: "q_resp_4",
    questionText:
      "Klik paru-paru yang hanya memiliki 2 lobus karena adanya lekukan jantung (insisura kardiaka)!",
    type: "PIN_3D",
    targetMeshName: "mesh_resp_left_lung",
    explanationId:
      "Paru-paru kiri (Pulmo sinister) memiliki 2 lobus (superior dan inferior) untuk memberi ruang bagi posisi apeks jantung.",
  },
];
