import type {
  AnatomyModuleDTO,
  OrganHotspotDTO,
  QuizQuestionRecord,
} from "@/types/anatomy";

export const SKELETON_MODULE_MOCK: AnatomyModuleDTO = {
  id: "mod_skeleton_02",
  slug: "rangka",
  titleId: "Sistem Rangka: Tengkorak & Toraks",
  glbUrl: "/models/skeleton-placeholder.glb",
  difficulty: "MENENGAH",
  orderIndex: 2,
};

export const SKELETON_HOTSPOTS_MOCK: OrganHotspotDTO[] = [
  // --- A. TENGKORAK (SKULL) ---
  {
    id: "hs_skel_cranium",
    meshName: "mesh_skeleton_cranium",
    abbreviation: "CR",
    category: "SKULL",
    bloodType: "STRUCTURAL",
    nameId: "Kranium (Tempurung Kepala)",
    nameLatin: "Cranium",
    summarySmp:
      "Tulang tempurung kepala yang keras dan tersusun dari beberapa lempeng tulang menyatu untuk melindungi otak dari benturan.",
    summarySma:
      "Struktur tulang tengkorak yang terdiri atas neurokranium (frontal, parietal, oksipital, temporal, sfenoid, etmoid) yang dihubungkan oleh sutura fibrosa guna melindungi ensefalon dan organ indra khusus.",
    cameraPosJson: {
      position: [0.0, 1.55, 3.0],
      target: [0.0, 1.35, 0.0],
    },
  },
  {
    id: "hs_skel_mandible",
    meshName: "mesh_skeleton_mandible",
    abbreviation: "MD",
    category: "SKULL",
    bloodType: "STRUCTURAL",
    nameId: "Mandibula (Rahang Bawah)",
    nameLatin: "Mandibula",
    summarySmp:
      "Satu-satunya tulang di bagian kepala yang dapat digerakkan secara bebas untuk mengunyah makanan dan berbicara.",
    summarySma:
      "Tulang wajah terbesar, terkuat, dan satu-satunya yang bersendi secara sinovial (sendi temporomandibular / TMJ) pada tengkorak, tempat menempelnya otot pengunyahan (maseter dan temporalis).",
    cameraPosJson: {
      position: [0.9, 0.85, 2.5],
      target: [0.0, 0.88, 0.22],
    },
  },

  // --- B. RANGKA TORAKS (THORAX) ---
  {
    id: "hs_skel_clavicle",
    meshName: "mesh_skeleton_clavicle",
    abbreviation: "CL",
    category: "THORAX",
    bloodType: "STRUCTURAL",
    nameId: "Klavikula (Tulang Selangka)",
    nameLatin: "Clavicula",
    summarySmp:
      "Tulang berbentuk huruf S di bagian atas dada yang menghubungkan tulang dada dengan bahu agar lengan dapat bergerak bebas.",
    summarySma:
      "Tulang panjang berbentuk huruf S yang menjadi penyangga (strut) antara manubrium sterni (sendi sternoklavikular) dan akromion skapula (sendi akromioklavikular); merupakan salah satu tulang yang paling sering mengalami fraktur akibat jatuh bertumpu pada bahu.",
    cameraPosJson: {
      position: [0.0, 0.75, 2.9],
      target: [0.0, 0.35, 0.22],
    },
  },
  {
    id: "hs_skel_scapula",
    meshName: "mesh_skeleton_scapula",
    abbreviation: "SC",
    category: "THORAX",
    bloodType: "STRUCTURAL",
    nameId: "Skapula (Tulang Belikat)",
    nameLatin: "Scapula",
    summarySmp:
      "Tulang pipih berbentuk segitiga di punggung atas yang menjadi tempat menempelnya otot bahu dan pangkal lengan atas.",
    summarySma:
      "Tulang pipih triangular pada aspek posterior toraks yang memiliki kavitas glenoidalis untuk bersendi dengan kaput humeri (sendi bahu / glenohumeral) serta spina skapula yang berlanjut menjadi akromion.",
    cameraPosJson: {
      position: [0.0, 0.3, -3.2],
      target: [0.0, 0.05, -0.35],
    },
  },
  {
    id: "hs_skel_sternum",
    meshName: "mesh_skeleton_sternum",
    abbreviation: "ST",
    category: "THORAX",
    bloodType: "STRUCTURAL",
    nameId: "Sternum (Tulang Dada)",
    nameLatin: "Sternum",
    summarySmp:
      "Tulang pipih di bagian tengah depan dada yang menyatukan tulang-tulang rusuk dan melindungi jantung di belakangnya.",
    summarySma:
      "Tulang pipih di garis tengah anterior toraks yang terbagi menjadi manubrium sterni, korpus sterni, dan prosesus xifoideus; tempat bertemunya tulang rawan kosta (iga sejati) dan lokasi landmark kompresi dada saat RJP.",
    cameraPosJson: {
      position: [0.35, -0.05, 2.75],
      target: [0.0, -0.15, 0.38],
    },
  },
  {
    id: "hs_skel_ribs",
    meshName: "mesh_skeleton_rib_cage",
    abbreviation: "CO",
    category: "THORAX",
    bloodType: "STRUCTURAL",
    nameId: "Tulang Rusuk / Iga",
    nameLatin: "Costae",
    summarySmp:
      "Rangkaian 12 pasang tulang melengkung yang membentuk sangkar pelindung bagi organ vital seperti jantung dan paru-paru.",
    summarySma:
      "Dua belas pasang tulang pipih melengkung yang terdiri atas 7 pasang iga sejati (costae verae), 3 pasang iga palsu (costae spuriae), dan 2 pasang iga melayang (costae fluctuantes); berperan aktif dalam mekanisme ventilasi pernapasan.",
    cameraPosJson: {
      position: [1.9, -0.1, 2.9],
      target: [0.0, -0.22, 0.0],
    },
  },

  // --- C. TULANG BELAKANG (SPINE) ---
  {
    id: "hs_skel_cervical",
    meshName: "mesh_skeleton_cervical_vertebrae",
    abbreviation: "VCv",
    category: "SPINE",
    bloodType: "STRUCTURAL",
    nameId: "Vertebra Servikalis (Tulang Leher)",
    nameLatin: "Vertebrae cervicales",
    summarySmp:
      "Tujuh ruas tulang belakang di bagian leher yang menopang berat kepala dan memungkinkan kepala mengangguk serta menoleh.",
    summarySma:
      "Tujuh ruas vertebra leher (C1–C7), termasuk Atlas (C1) untuk gerakan mengangguk dan Axis (C2) dengan prosesus odontoid untuk gerakan rotasi kepala; memiliki foramen transversarium yang dilalui arteri vertebralis.",
    cameraPosJson: {
      position: [1.4, 0.72, 2.3],
      target: [0.0, 0.62, -0.12],
    },
  },
  {
    id: "hs_skel_thoracic",
    meshName: "mesh_skeleton_thoracic_vertebrae",
    abbreviation: "VTh",
    category: "SPINE",
    bloodType: "STRUCTURAL",
    nameId: "Vertebra Torakalis (Tulang Punggung)",
    nameLatin: "Vertebrae thoracicae",
    summarySmp:
      "Dua belas ruas tulang belakang di bagian punggung tempat menempelnya pangkal tulang rusuk dan melindungi sumsum tulang belakang.",
    summarySma:
      "Dua belas ruas vertebra torakal (T1–T12) yang memiliki faset artikular khusus (fovea costalis) pada korpus dan prosesus transversus sebagai tempat persendian kepala dan tuberkulum tulang rusuk.",
    cameraPosJson: {
      position: [-1.6, -0.25, -2.8],
      target: [0.0, -0.28, -0.35],
    },
  },

  // --- D. TULANG ANGGOTA GERAK & PELVIS ---
  {
    id: "hs_skel_humerus_arm",
    meshName: "mesh_skeleton_upper_limb",
    abbreviation: "ExS",
    category: "LIMB",
    bloodType: "STRUCTURAL",
    physiologicalTag: "Humerus, Radius & Ulna",
    nameId: "Tulang Anggota Gerak Atas",
    nameLatin: "Ossa membri superioris",
    summarySmp:
      "Terdiri atas tulang lengan atas (humerus) serta dua tulang lengan bawah yaitu pengumpil (radius) dan hasta (ulna).",
    summarySma:
      "Ekstremitas superior mencakup humerus (bersendi dengan glenoid skapula), radius (sisi lateral/ibu jari, berperan dalam pronasi-supinasi), ulna (olekranon pembentuk siku), serta karpal-metakarpal-falang.",
    cameraPosJson: {
      position: [-2.1, 0.15, 2.7],
      target: [-0.95, -0.1, 0.05],
    },
  },
  {
    id: "hs_skel_pelvis_femur",
    meshName: "mesh_skeleton_lower_limb",
    abbreviation: "ExI",
    category: "LIMB",
    bloodType: "STRUCTURAL",
    physiologicalTag: "Pelvis, Femur, Tibia & Fibula",
    nameId: "Tulang Panggul & Anggota Gerak Bawah",
    nameLatin: "Cingulum pelvicum & Ossa membri inferioris",
    summarySmp:
      "Meliputi gelang panggul (pelvis), tulang paha (femur) yang paling panjang dan kuat, serta tulang kering (tibia) dan betis (fibula).",
    summarySma:
      "Gelang panggul (ilium, iskium, pubis) menyalurkan beban tubuh ke femur (tulang terkuat), patela, tibia (penumpu beban utama tungkai bawah), dan fibula.",
    cameraPosJson: {
      position: [1.6, -0.95, 3.0],
      target: [0.3, -1.0, 0.0],
    },
  },

  // --- E. SENDI & JENIS SENDI ---
  {
    id: "hs_skel_synarthrosis",
    meshName: "mesh_skeleton_joint_synarthrosis",
    abbreviation: "SnM",
    category: "JOINT",
    bloodType: "STRUCTURAL",
    physiologicalTag: "Sendi Mati (Sutura)",
    nameId: "Sendi Sinartrosis (Sendi Mati)",
    nameLatin: "Synarthrosis (Sutura cranii)",
    summarySmp:
      "Hubungan antartulang yang tidak dapat digerakkan sama sekali, contohnya sambungan sutura pada tulang tengkorak.",
    summarySma:
      "Artikulasi fibrosa tanpa rongga sendi (sinostosis/sutura) yang mengunci lempeng tulang kranium demi proteksi maksimal otak.",
    cameraPosJson: {
      position: [0.9, 1.85, 2.0],
      target: [0.0, 1.55, 0.05],
    },
  },
  {
    id: "hs_skel_amphiarthrosis",
    meshName: "mesh_skeleton_joint_amphiarthrosis",
    abbreviation: "SnK",
    category: "JOINT",
    bloodType: "STRUCTURAL",
    physiologicalTag: "Sendi Kaku (Diskus)",
    nameId: "Sendi Amfiartrosis (Sendi Kaku)",
    nameLatin: "Amphiarthrosis (Symphysis)",
    summarySmp:
      "Hubungan antartulang yang hanya memungkinkan gerakan sangat terbatas, seperti antar-ruas tulang belakang dan simfisis pubis.",
    summarySma:
      "Sendi kartilaginosa yang dihubungkan oleh fibrokartilago (diskus intervertebralis & simfisis pubis) sehingga mampu meredam guncangan dengan mobilitas terbatas.",
    cameraPosJson: {
      position: [1.3, -0.55, 2.4],
      target: [0.0, -0.62, -0.15],
    },
  },
  {
    id: "hs_skel_diarthrosis_ball",
    meshName: "mesh_skeleton_joint_ball_socket",
    abbreviation: "SPl",
    category: "JOINT",
    bloodType: "STRUCTURAL",
    physiologicalTag: "Diartrosis · Sendi Peluru",
    nameId: "Sendi Peluru (Diartrosis)",
    nameLatin: "Articulatio spheroidea",
    summarySmp:
      "Sendi gerak bebas ke segala arah karena kepala tulang berbentuk bulat masuk ke mangkuk sendi, contohnya sendi bahu dan panggul.",
    summarySma:
      "Sendi sinovial multiaksial dengan kapsul sendi dan cairan sinovial yang memungkinkan fleksi-ekstensi, abduksi-adduksi, dan sirkumduksi (glenohumeral & koksa).",
    cameraPosJson: {
      position: [-1.7, 0.45, 2.3],
      target: [-0.72, 0.25, 0.05],
    },
  },
  {
    id: "hs_skel_diarthrosis_hinge",
    meshName: "mesh_skeleton_joint_hinge",
    abbreviation: "SEg",
    category: "JOINT",
    bloodType: "STRUCTURAL",
    physiologicalTag: "Diartrosis · Sendi Engsel",
    nameId: "Sendi Engsel (Diartrosis)",
    nameLatin: "Ginglymus",
    summarySmp:
      "Sendi gerak satu arah seperti engsel pintu (menekuk dan meluruskan), misalnya pada sendi siku dan lutut.",
    summarySma:
      "Sendi sinovial uniaksial yang hanya bergerak pada satu bidang (fleksi dan ekstensi), ditemukan pada artikulasi humeroulnaris (siku) dan tibiofemoralis (lutut).",
    cameraPosJson: {
      position: [-1.8, -0.25, 2.3],
      target: [-0.95, -0.28, 0.05],
    },
  },
  {
    id: "hs_skel_diarthrosis_other",
    meshName: "mesh_skeleton_joint_pivot_saddle",
    abbreviation: "SPt",
    category: "JOINT",
    bloodType: "STRUCTURAL",
    physiologicalTag: "Putar, Pelana & Geser",
    nameId: "Sendi Putar, Pelana & Geser",
    nameLatin: "Articulatio trochoidea, sellaris & plana",
    summarySmp:
      "Sendi putar (leher atlas-aksis untuk menggeleng), sendi pelana (ibu jari dua arah), dan sendi geser (pergelangan tangan).",
    summarySma:
      "Variasi diartrosis sinovial: sendi putar (rotasi C1–C2 & radioulnar proksimal), sendi pelana biaksial (karpometakarpal I ibu jari), dan sendi geser/luncur (interkarpal).",
    cameraPosJson: {
      position: [1.3, 0.8, 2.2],
      target: [0.0, 0.72, -0.1],
    },
  },
];

export const SKELETON_QUESTIONS_MOCK: QuizQuestionRecord[] = [
  {
    id: "q_skel_01",
    questionText:
      "Klik tulang pipih di bagian tengah depan dada yang menjadi tempat bertemunya tulang rawan rusuk sekaligus melindungi jantung.",
    type: "PIN_3D",
    targetMeshName: "mesh_skeleton_sternum",
    explanationId:
      "Tepat! Sternum (tulang dada) terdiri dari manubrium, korpus, dan prosesus xifoideus yang melindungi jantung serta pembuluh besar di mediastinum.",
  },
  {
    id: "q_skel_02",
    questionText:
      "Tunjukkan satu-satunya tulang pada kepala yang dapat bergerak bebas melalui sendi temporomandibular (TMJ).",
    type: "PIN_3D",
    targetMeshName: "mesh_skeleton_mandible",
    explanationId:
      "Benar! Mandibula (rahang bawah) adalah satu-satunya tulang kraniofasial yang bersendi secara sinovial sehingga memungkinkan aktivitas mengunyah dan berbicara.",
  },
  {
    id: "q_skel_03",
    questionText:
      "Klik tulang berbentuk huruf S di bagian atas dada yang menghubungkan sternum dengan bahu (akromion skapula).",
    type: "PIN_3D",
    targetMeshName: "mesh_skeleton_clavicle",
    explanationId:
      "Tepat sekali! Klavikula (tulang selangka) menyangga gelang bahu dan menjaga lengan tetap berada di posisi lateral terhadap rongga dada.",
  },
  {
    id: "q_skel_04",
    questionText:
      "Putar model ke sisi belakang atau aktifkan Mode Pisah, lalu klik tulang pipih segitiga di punggung atas tempat persendian bahu.",
    type: "PIN_3D",
    targetMeshName: "mesh_skeleton_scapula",
    explanationId:
      "Benar! Skapula (tulang belikat) memiliki kavitas glenoidalis yang membentuk sendi bahu bersama tulang lengan atas (humerus).",
  },
  {
    id: "q_skel_05",
    questionText:
      "Klik rangkaian tulang melengkung yang membentuk sangkar pelindung paru-paru dan membantu mekanisme pernapasan.",
    type: "PIN_3D",
    targetMeshName: "mesh_skeleton_rib_cage",
    explanationId:
      "Tepat! Tulang rusuk (Costae) berjumlah 12 pasang dan bergerak naik-turun oleh otot interkostalis saat inspirasi dan ekspirasi.",
  },
  {
    id: "q_skel_06",
    questionText:
      "Klik penanda sendi gerak bebas segala arah (Sendi Peluru / Diartrosis) yang menghubungkan gelang bahu dengan humerus!",
    type: "PIN_3D",
    targetMeshName: "mesh_skeleton_joint_ball_socket",
    explanationId:
      "Benar! Sendi peluru (articulatio spheroidea) pada bahu dan panggul memungkinkan gerakan multiaksial termasuk sirkumduksi.",
  },
  {
    id: "q_skel_07",
    questionText:
      "Klik penanda sendi mati (Sinartrosis) pada kranium yang tidak memungkinkan pergerakan antartulang!",
    type: "PIN_3D",
    targetMeshName: "mesh_skeleton_joint_synarthrosis",
    explanationId:
      "Tepat! Sutura kranium adalah contoh klasik sinartrosis fibrosa yang mengunci tulang tengkorak demi melindungi otak.",
  },
];
