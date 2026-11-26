import type {
  AnatomyModuleDTO,
  OrganHotspotDTO,
  QuizQuestionRecord,
} from "@/types/anatomy";

export const MUSCLE_MODULE_MOCK: AnatomyModuleDTO = {
  id: "mod_muscle_01",
  slug: "otot",
  titleId: "Sistem Otot: Jaringan & Otot Besar Manusia",
  glbUrl: "/models/muscle-placeholder.glb",
  difficulty: "DASAR",
  orderIndex: 3,
};

export const MUSCLE_HOTSPOTS_MOCK: OrganHotspotDTO[] = [
  {
    id: "hs_muscle_skeletal_type",
    meshName: "mesh_muscle_type_skeletal",
    nameId: "Jaringan Otot Rangka (Lurik)",
    nameLatin: "Textus muscularis striatus skeleti",
    summarySmp:
      "Otot yang menempel pada tulang dan bekerja di bawah kesadaran kita (volunter) untuk menggerakkan tubuh.",
    summarySma:
      "Serat otot silindris panjang berinti banyak di tepi dengan pola lurik aktin-miosin teratur. Dikendalikan sistem saraf somatik secara volunter dan cepat berkontraksi.",
    cameraPosJson: { position: [-2.1, 1.15, 2.7], target: [-1.15, 0.85, 0] },
    category: "MUSCLE_TYPE",
    physiologicalTag: "Volunter · Lurik",
  },
  {
    id: "hs_muscle_smooth_type",
    meshName: "mesh_muscle_type_smooth",
    nameId: "Jaringan Otot Polos",
    nameLatin: "Textus muscularis nonstriatus",
    summarySmp:
      "Otot yang bekerja otomatis tanpa kita sadari di dinding organ dalam seperti lambung, usus, dan pembuluh darah.",
    summarySma:
      "Sel berbentuk gelendong (spindle) berinti satu di tengah tanpa sarkomer lurik. Dikendalikan sistem saraf otonom secara involunter dengan kontraksi lambat namun tahan lelah.",
    cameraPosJson: { position: [0.0, 1.2, 2.8], target: [0.0, 0.95, 0.1] },
    category: "MUSCLE_TYPE",
    physiologicalTag: "Involunter · Viseral",
  },
  {
    id: "hs_muscle_cardiac_type",
    meshName: "mesh_muscle_type_cardiac",
    nameId: "Jaringan Otot Jantung",
    nameLatin: "Textus muscularis cardiacus",
    summarySmp:
      "Otot khusus penyusun dinding jantung yang berdetak terus-menerus seumur hidup tanpa kita perintah.",
    summarySma:
      "Serat otot bercabang, berlurik, berinti satu/dua di tengah, dan dihubungkan oleh diskus interkalaris (gap junction) agar impuls listrik menyebar sinkron sebagai sinsitium fungsional.",
    cameraPosJson: { position: [2.1, 1.15, 2.7], target: [1.15, 0.85, 0] },
    category: "MUSCLE_TYPE",
    physiologicalTag: "Involunter · Diskus Interkalaris",
  },
  {
    id: "hs_muscle_pectoralis",
    meshName: "mesh_muscle_pectoralis_major",
    nameId: "Otot Dada Besar",
    nameLatin: "Musculus pectoralis major",
    summarySmp:
      "Otot tebal berbentuk kipas di dada bagian depan yang membantu menggerakkan lengan ke depan dan ke arah tubuh.",
    summarySma:
      "Origo: klavikula, sternum, dan kartilago kosta 1–6. Insersio: sulkus intertuberkularis humerus. Fungsi utama: adduksi, fleksi, dan rotasi medial sendi bahu.",
    cameraPosJson: { position: [0.0, 0.65, 2.9], target: [0.0, 0.35, 0.25] },
    category: "MUSCLE_MAJOR",
    physiologicalTag: "Origo: Sternum → Humerus",
  },
  {
    id: "hs_muscle_biceps",
    meshName: "mesh_muscle_biceps_brachii",
    nameId: "Otot Biseps Lengan",
    nameLatin: "Musculus biceps brachii",
    summarySmp:
      "Otot di lengan atas bagian depan yang berkontraksi dan menonjol saat kita menekuk siku.",
    summarySma:
      "Origo: prosesus korakoideus & tuberkulum supraglenoidalis skapula. Insersio: tuberositas radii. Fungsi: fleksi siku dan supinasi lengan bawah (antagonis triseps).",
    cameraPosJson: { position: [-2.1, 0.35, 2.6], target: [-0.92, 0.12, 0.12] },
    category: "MUSCLE_MAJOR",
    physiologicalTag: "Fleksi Siku & Supinasi",
  },
  {
    id: "hs_muscle_triceps",
    meshName: "mesh_muscle_triceps_brachii",
    nameId: "Otot Triseps Lengan",
    nameLatin: "Musculus triceps brachii",
    summarySmp:
      "Otot di lengan atas bagian belakang yang bertugas meluruskan sendi siku.",
    summarySma:
      "Origo: tuberkulum infraglenoidalis skapula & posterior humerus. Insersio: olekranon ulna. Fungsi utama: ekstensi siku, bekerja antagonis terhadap M. biceps brachii.",
    cameraPosJson: { position: [2.1, 0.35, -2.5], target: [0.92, 0.12, -0.14] },
    category: "MUSCLE_MAJOR",
    physiologicalTag: "Ekstensi Siku",
  },
  {
    id: "hs_muscle_rectus_abdominis",
    meshName: "mesh_muscle_rectus_abdominis",
    nameId: "Otot Perut Lurus",
    nameLatin: "Musculus rectus abdominis",
    summarySmp:
      "Otot memanjang di perut bagian depan yang melindungi organ dalam dan membantu membungkukkan badan.",
    summarySma:
      "Origo: krista & simfisis pubis. Insersio: prosesus xifoideus & kartilago kosta 5–7. Fungsi: fleksi kolumna vertebralis lumbal dan meningkatkan tekanan intraabdomen.",
    cameraPosJson: { position: [0.0, -0.1, 2.8], target: [0.0, -0.2, 0.22] },
    category: "MUSCLE_MAJOR",
    physiologicalTag: "Fleksi Batang Tubuh",
  },
  {
    id: "hs_muscle_diaphragm",
    meshName: "mesh_muscle_diaphragm",
    nameId: "Otot Diafragma",
    nameLatin: "Diaphragma",
    summarySmp:
      "Otot berbentuk kubah di bawah paru-paru yang bergerak turun saat kita menarik napas.",
    summarySma:
      "Origo: prosesus xifoideus, 6 kosta terbawah, dan vertebra L1–L3. Insersio: sentrum tendineum. Dipersarafi nervus frenikus (C3–C5); otot utama inspirasi.",
    cameraPosJson: { position: [0.2, 0.1, 2.6], target: [0.0, 0.02, 0.0] },
    category: "MUSCLE_MAJOR",
    physiologicalTag: "Otot Utama Inspirasi",
  },
  {
    id: "hs_muscle_quadriceps",
    meshName: "mesh_muscle_quadriceps_femoris",
    nameId: "Otot Kuadrisep Paha",
    nameLatin: "Musculus quadriceps femoris",
    summarySmp:
      "Empat kelompok otot besar di paha depan yang membuat kita bisa meluruskan lutut saat berjalan atau menendang.",
    summarySma:
      "Terdiri dari rektus femoris dan 3 vastus. Origo: spina iliaka anterior inferior & femur. Insersio: tuberositas tibia via ligamen patela. Fungsi: ekstensi lutut.",
    cameraPosJson: { position: [-1.4, -0.95, 2.8], target: [-0.36, -0.92, 0.12] },
    category: "MUSCLE_MAJOR",
    physiologicalTag: "Ekstensi Lutut",
  },
  {
    id: "hs_muscle_gastrocnemius",
    meshName: "mesh_muscle_gastrocnemius",
    nameId: "Otot Betis (Gastroknemius)",
    nameLatin: "Musculus gastrocnemius",
    summarySmp:
      "Otot besar di bagian belakang betis yang menarik tumit ke atas saat kita berjinjit atau berlari.",
    summarySma:
      "Origo: kondilus medial & lateral femur. Insersio: tuberositas kalkaneus melalui tendon Achilles. Fungsi: plantar fleksi pergelangan kaki dan membantu fleksi lutut.",
    cameraPosJson: { position: [1.5, -1.35, -2.5], target: [0.36, -1.25, -0.14] },
    category: "MUSCLE_MAJOR",
    physiologicalTag: "Tendon Achilles · Plantar Fleksi",
  },
];

export const MUSCLE_QUESTIONS_MOCK: QuizQuestionRecord[] = [
  {
    id: "q_muscle_1",
    questionText:
      "Klik otot pada lengan atas anterior yang berinsersio di tuberositas radii dan berfungsi untuk fleksi siku serta supinasi!",
    type: "PIN_3D",
    targetMeshName: "mesh_muscle_biceps_brachii",
    explanationId:
      "Musculus biceps brachii berada di kompartemen anterior lengan atas, berinsersio di tuberositas radii untuk fleksi siku dan supinasi.",
  },
  {
    id: "q_muscle_2",
    questionText:
      "Manakah jaringan otot yang memiliki diskus interkalaris agar kontraksi berlangsung sinkron dan bersifat involunter?",
    type: "CASE_MCQ",
    targetMeshName: "mesh_muscle_type_cardiac",
    explanationId:
      "Otot jantung (Textus muscularis cardiacus) memiliki diskus interkalaris dengan gap junction untuk menghantarkan potensial aksi secara sinkron.",
  },
  {
    id: "q_muscle_3",
    questionText:
      "Klik kelompok otot paha depan yang berinsersio pada tuberositas tibia melalui patela untuk melakukan ekstensi lutut!",
    type: "PIN_3D",
    targetMeshName: "mesh_muscle_quadriceps_femoris",
    explanationId:
      "Musculus quadriceps femoris adalah ekstensor utama sendi lutut yang menyalurkan gaya melalui tendon patela.",
  },
  {
    id: "q_muscle_4",
    questionText:
      "Otot betis manakah yang menyalurkan tarikan ke tulang kalkaneus lewat tendon Achilles untuk gerakan berjinjit (plantar fleksi)?",
    type: "CASE_MCQ",
    targetMeshName: "mesh_muscle_gastrocnemius",
    explanationId:
      "Musculus gastrocnemius bersama soleus membentuk tendon kalkaneus (Achilles) untuk plantar fleksi pergelangan kaki.",
  },
];
