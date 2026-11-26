import type {
  AnatomyModuleDTO,
  OrganHotspotDTO,
  QuizQuestionRecord,
} from "@/types/anatomy";

export const HEART_MODULE_MOCK: AnatomyModuleDTO = {
  id: "mod_heart_01",
  slug: "jantung",
  titleId: "Sistem Kardiovaskular: Jantung Manusia",
  glbUrl: "/models/heart-placeholder.glb",
  difficulty: "DASAR",
  orderIndex: 1,
};

export const HEART_HOTSPOTS_MOCK: OrganHotspotDTO[] = [
  // --- A. 4 RUANG JANTUNG ---
  {
    id: "hs_heart_ra",
    meshName: "mesh_heart_right_atrium",
    abbreviation: "AKa",
    category: "CHAMBER",
    bloodType: "DEOXYGENATED",
    nameId: "Atrium Kanan (Serambi Kanan)",
    nameLatin: "Atrium dextrum",
    summarySmp:
      "Serambi kanan menampung darah kotor kaya karbon dioksida dari seluruh tubuh melalui vena kava sebelum dialirkan ke bilik kanan.",
    summarySma:
      "Ruang penerima darah terdeoksigenasi dari vena kava superior, vena kava inferior, dan sinus koronarius. Pada dindingnya terdapat nodus sinoatrial (SA node) sebagai pacemaker alami jantung sebelum darah melewati katup trikuspid.",
    cameraPosJson: {
      position: [-2.1, 0.7, 2.7],
      target: [-0.62, 0.32, 0.0],
    },
  },
  {
    id: "hs_heart_la",
    meshName: "mesh_heart_left_atrium",
    abbreviation: "AKi",
    category: "CHAMBER",
    bloodType: "OXYGENATED",
    nameId: "Atrium Kiri (Serambi Kiri)",
    nameLatin: "Atrium sinistrum",
    summarySmp:
      "Serambi kiri menerima darah bersih kaya oksigen yang baru datang dari paru-paru lewat vena pulmonalis.",
    summarySma:
      "Ruang penerima di sisi posterior-kiri jantung yang menampung darah teroksigenasi dari empat vena pulmonalis, lalu mengalirkannya melewati katup mitral (bikuspid) menuju ventrikel kiri saat fase diastol.",
    cameraPosJson: {
      position: [2.1, 0.7, 2.7],
      target: [0.62, 0.32, -0.05],
    },
  },
  {
    id: "hs_heart_rv",
    meshName: "mesh_heart_right_ventricle",
    abbreviation: "VKa",
    category: "CHAMBER",
    bloodType: "DEOXYGENATED",
    nameId: "Ventrikel Kanan (Bilik Kanan)",
    nameLatin: "Ventriculus dexter",
    summarySmp:
      "Bilik kanan memompa darah kaya karbon dioksida melewati katup pulmonalis menuju paru-paru untuk dibersihkan.",
    summarySma:
      "Ruang pemompa anterior dengan dinding otot lebih tipis daripada ventrikel kiri (~3–5 mm) karena memompa darah bertekanan lebih rendah melewati katup pulmonalis ke arteri pulmonalis (sirkulasi pulmonal).",
    cameraPosJson: {
      position: [-1.8, -0.45, 2.8],
      target: [-0.52, -0.52, 0.08],
    },
  },
  {
    id: "hs_heart_lv",
    meshName: "mesh_heart_left_ventricle",
    abbreviation: "VKi",
    category: "CHAMBER",
    bloodType: "OXYGENATED",
    nameId: "Ventrikel Kiri (Bilik Kiri)",
    nameLatin: "Ventriculus sinister",
    summarySmp:
      "Bilik kiri memiliki dinding otot paling tebal karena memompa darah kaya oksigen ke seluruh tubuh melalui aorta.",
    summarySma:
      "Ruang pemompa dengan miokardium paling tebal (~12–15 mm) yang membentuk apeks jantung dan menghasilkan tekanan sistolik tinggi (~120 mmHg) untuk mendorong darah teroksigenasi melewati katup aorta ke sirkulasi sistemik.",
    cameraPosJson: {
      position: [1.9, -0.45, 2.8],
      target: [0.54, -0.54, 0.05],
    },
  },

  // --- B. 5 PEMBULUH DARAH UTAMA ---
  {
    id: "hs_heart_aorta",
    meshName: "mesh_heart_aorta",
    abbreviation: "Ao",
    category: "VESSEL",
    bloodType: "OXYGENATED",
    nameId: "Aorta",
    nameLatin: "Aorta",
    summarySmp:
      "Pembuluh arteri terbesar di tubuh yang menyalurkan darah bersih kaya oksigen dari bilik kiri ke kepala, lengan, dan seluruh tubuh.",
    summarySma:
      "Arteri elastik terbesar yang keluar dari ventrikel kiri (aorta asendens, arkus aorta dengan 3 cabang utama, dan aorta desendens) untuk mendistribusikan darah beroksigen ke sirkulasi koroner serta sistemik.",
    cameraPosJson: {
      position: [0.4, 1.85, 3.1],
      target: [0.15, 1.15, -0.05],
    },
  },
  {
    id: "hs_heart_pa",
    meshName: "mesh_heart_pulmonary_artery",
    abbreviation: "AP",
    category: "VESSEL",
    bloodType: "DEOXYGENATED",
    nameId: "Arteri Pulmonalis",
    nameLatin: "Truncus pulmonalis",
    summarySmp:
      "Pembuluh darah yang membawa darah kaya karbon dioksida dari bilik kanan menuju paru-paru kanan dan kiri.",
    summarySma:
      "Satu-satunya arteri pada sirkulasi pasca-lahir yang membawa darah terdeoksigenasi; keluar dari ventrikel kanan lalu bercabang menjadi arteri pulmonalis dekstra dan sinistra menuju kapiler alveoli paru.",
    cameraPosJson: {
      position: [-0.35, 1.4, 3.1],
      target: [-0.1, 0.85, 0.25],
    },
  },
  {
    id: "hs_heart_svc",
    meshName: "mesh_heart_superior_vena_cava",
    abbreviation: "VCS",
    category: "VESSEL",
    bloodType: "DEOXYGENATED",
    nameId: "Vena Kava Superior",
    nameLatin: "Vena cava superior",
    summarySmp:
      "Pembuluh balik besar bagian atas yang mengalirkan darah kotor dari kepala, leher, dan kedua lengan masuk ke serambi kanan.",
    summarySma:
      "Vena besar tanpa katup yang mengembalikan darah vena terdeoksigenasi dari tubuh bagian atas (kepala, leher, ekstremitas atas, dan toraks) langsung ke aspek superior atrium kanan.",
    cameraPosJson: {
      position: [-1.7, 1.5, 2.7],
      target: [-0.88, 1.08, -0.05],
    },
  },
  {
    id: "hs_heart_ivc",
    meshName: "mesh_heart_inferior_vena_cava",
    abbreviation: "VCI",
    category: "VESSEL",
    bloodType: "DEOXYGENATED",
    nameId: "Vena Kava Inferior",
    nameLatin: "Vena cava inferior",
    summarySmp:
      "Pembuluh balik besar bagian bawah yang membawa darah kotor dari perut dan kedua kaki naik ke serambi kanan jantung.",
    summarySma:
      "Vena berdiameter terbesar yang mengumpulkan darah vena dari abdomen, pelvis, dan ekstremitas bawah untuk bermuara ke aspek inferior-posterior atrium kanan.",
    cameraPosJson: {
      position: [-1.8, -0.9, 2.8],
      target: [-0.88, -0.85, -0.15],
    },
  },
  {
    id: "hs_heart_pv",
    meshName: "mesh_heart_pulmonary_vein",
    abbreviation: "VP",
    category: "VESSEL",
    bloodType: "OXYGENATED",
    nameId: "Vena Pulmonalis",
    nameLatin: "Venae pulmonales",
    summarySmp:
      "Pembuluh balik yang membawa darah segar kaya oksigen dari paru-paru masuk ke serambi kiri jantung.",
    summarySma:
      "Satu-satunya vena pada sirkulasi sistemik-pulmonal dewasa yang mengangkut darah teroksigenasi (empat vena: dua dari paru kanan dan dua dari paru kiri) menuju atrium kiri.",
    cameraPosJson: {
      position: [2.2, 0.8, 2.5],
      target: [1.05, 0.42, -0.15],
    },
  },

  // --- C. 4 KATUP JANTUNG ---
  {
    id: "hs_heart_tricuspid",
    meshName: "mesh_heart_tricuspid_valve",
    abbreviation: "KT",
    category: "VALVE",
    bloodType: "STRUCTURAL",
    nameId: "Katup Trikuspid",
    nameLatin: "Valva tricuspidalis",
    summarySmp:
      "Pintu satu arah dengan 3 daun katup antara serambi kanan dan bilik kanan agar darah tidak mengalir balik ke serambi.",
    summarySma:
      "Katup atrioventrikular kanan yang memiliki tiga kuspis (anterior, septal, posterior) dan ditambat oleh korda tendinea ke otot papilaris untuk mencegah regurgitasi darah ke atrium kanan saat sistol ventrikel.",
    cameraPosJson: {
      position: [-1.45, 0.05, 2.3],
      target: [-0.56, -0.08, 0.05],
    },
  },
  {
    id: "hs_heart_pulmonary_valve",
    meshName: "mesh_heart_pulmonary_valve",
    abbreviation: "KP",
    category: "VALVE",
    bloodType: "STRUCTURAL",
    nameId: "Katup Pulmonalis",
    nameLatin: "Valva trunci pulmonalis",
    summarySmp:
      "Katup pengatur antara bilik kanan dan arteri pulmonalis yang membuka saat darah dipompa ke paru-paru.",
    summarySma:
      "Katup semilunaris kanan dengan tiga daun berbentuk bulan sabit yang membuka saat tekanan ventrikel kanan melampaui tekanan arteri pulmonalis dan menutup saat diastol untuk mencegah aliran balik.",
    cameraPosJson: {
      position: [-0.9, 0.4, 2.3],
      target: [-0.26, 0.2, 0.26],
    },
  },
  {
    id: "hs_heart_mitral",
    meshName: "mesh_heart_mitral_valve",
    abbreviation: "KM",
    category: "VALVE",
    bloodType: "STRUCTURAL",
    nameId: "Katup Mitral (Bikuspid)",
    nameLatin: "Valva mitralis",
    summarySmp:
      "Pintu satu arah dengan 2 daun katup antara serambi kiri dan bilik kiri yang menjaga darah bersih tidak kembali ke serambi.",
    summarySma:
      "Katup atrioventrikular kiri (bikuspid) berdaun dua yang menahan tekanan tinggi ventrikel kiri; penutupannya bersama katup trikuspid menghasilkan bunyi jantung pertama (S1 / 'lub').",
    cameraPosJson: {
      position: [1.45, 0.05, 2.3],
      target: [0.56, -0.08, 0.02],
    },
  },
  {
    id: "hs_heart_aortic_valve",
    meshName: "mesh_heart_aortic_valve",
    abbreviation: "KA",
    category: "VALVE",
    bloodType: "STRUCTURAL",
    nameId: "Katup Aorta",
    nameLatin: "Valva aortae",
    summarySmp:
      "Katup satu arah di pangkal aorta yang terbuka saat bilik kiri memompa darah bersih ke seluruh tubuh.",
    summarySma:
      "Katup semilunaris kiri berdaun tiga di muara ventrikel kiri menuju aorta; penutupannya bersama katup pulmonalis saat awal diastol menghasilkan bunyi jantung kedua (S2 / 'dub').",
    cameraPosJson: {
      position: [0.8, 0.35, 2.35],
      target: [0.22, 0.16, 0.05],
    },
  },

  // --- D. SEKAT JANTUNG ---
  {
    id: "hs_heart_septum",
    meshName: "mesh_heart_septum",
    abbreviation: "SP",
    category: "SEPTUM",
    bloodType: "STRUCTURAL",
    nameId: "Septum Interventrikularis",
    nameLatin: "Septum interventriculare",
    summarySmp:
      "Dinding otot pemisah di tengah jantung yang mencegah darah bersih (kiri) dan darah kotor (kanan) bercampur.",
    summarySma:
      "Sekat muskular dan membranosa yang memisahkan ventrikel kiri dan kanan serta menjadi jalur lintasan berkas His (serabut konduksi listrik jantung) ke apeks.",
    cameraPosJson: {
      position: [0.0, -0.35, 2.5],
      target: [0.0, -0.45, 0.05],
    },
  },

  // --- E. JALUR SIRKULASI DARAH ---
  {
    id: "hs_heart_pulmonary_circ",
    meshName: "mesh_heart_pulmonary_circulation",
    abbreviation: "SPu",
    category: "CIRCULATION",
    bloodType: "DEOXYGENATED",
    physiologicalTag: "Jalur Paru (Kecil)",
    nameId: "Sirkulasi Pulmonal (Peredaran Kecil)",
    nameLatin: "Circulatio pulmonalis",
    summarySmp:
      "Perjalanan darah kotor dari bilik kanan menuju paru-paru lewat arteri pulmonalis untuk mengambil oksigen, lalu kembali ke serambi kiri.",
    summarySma:
      "Jalur tekanan rendah: Ventrikel kanan → Katup pulmonalis → Arteri pulmonalis → Kapiler alveoli paru (pertukaran O₂/CO₂) → 4 Vena pulmonalis → Atrium kiri.",
    cameraPosJson: {
      position: [-1.4, 0.85, 3.2],
      target: [-0.25, 0.35, 0.1],
    },
  },
  {
    id: "hs_heart_systemic_circ",
    meshName: "mesh_heart_systemic_circulation",
    abbreviation: "SSi",
    category: "CIRCULATION",
    bloodType: "OXYGENATED",
    physiologicalTag: "Jalur Tubuh (Besar)",
    nameId: "Sirkulasi Sistemik (Peredaran Besar)",
    nameLatin: "Circulatio systemica",
    summarySmp:
      "Perjalanan darah bersih kaya oksigen dari bilik kiri melewati aorta ke seluruh jaringan tubuh, lalu kembali ke serambi kanan lewat vena kava.",
    summarySma:
      "Jalur tekanan tinggi: Ventrikel kiri → Katup aorta → Aorta → Arteriol & kapiler sistemik (perfusi jaringan) → Vena kava superior/inferior → Atrium kanan.",
    cameraPosJson: {
      position: [1.5, 0.55, 3.3],
      target: [0.25, 0.25, 0.0],
    },
  },
];

export const HEART_QUESTIONS_MOCK: QuizQuestionRecord[] = [
  {
    id: "q_heart_01",
    questionText:
      "Klik ruang jantung berdinding paling tebal yang memompa darah kaya oksigen (O2) ke seluruh tubuh.",
    type: "PIN_3D",
    targetMeshName: "mesh_heart_left_ventricle",
    explanationId:
      "Tepat! Ventrikel Kiri (Ventriculus sinister) memiliki miokardium paling tebal untuk menghasilkan tekanan tinggi memompa darah ke sirkulasi sistemik.",
  },
  {
    id: "q_heart_02",
    questionText:
      "Tunjukkan pembuluh arteri yang justru membawa darah kaya karbon dioksida (CO2) dari ventrikel kanan menuju paru-paru.",
    type: "PIN_3D",
    targetMeshName: "mesh_heart_pulmonary_artery",
    explanationId:
      "Benar! Arteri Pulmonalis (Truncus pulmonalis) adalah satu-satunya arteri pasca-lahir yang mengangkut darah kaya CO2 menuju paru-paru.",
  },
  {
    id: "q_heart_03",
    questionText:
      "Aktifkan Mode Pisah bila perlu, lalu klik katup berdaun dua (bikuspid) yang mencegah aliran balik dari ventrikel kiri ke atrium kiri.",
    type: "PIN_3D",
    targetMeshName: "mesh_heart_mitral_valve",
    explanationId:
      "Tepat! Katup Mitral (Valva mitralis) berada di antara atrium kiri dan ventrikel kiri serta menutup rapat saat sistol ventrikel.",
  },
  {
    id: "q_heart_04",
    questionText:
      "Klik katup tiga daun yang terletak di antara atrium kanan dan ventrikel kanan.",
    type: "PIN_3D",
    targetMeshName: "mesh_heart_tricuspid_valve",
    explanationId:
      "Benar! Katup Trikuspid (Valva tricuspidalis) menjaga darah terdeoksigenasi mengalir satu arah dari atrium kanan ke ventrikel kanan.",
  },
  {
    id: "q_heart_05",
    questionText:
      "Tunjukkan pembuluh balik yang mengangkut darah kaya oksigen (O2) dari paru-paru kembali ke atrium kiri.",
    type: "PIN_3D",
    targetMeshName: "mesh_heart_pulmonary_vein",
    explanationId:
      "Tepat sekali! Vena Pulmonalis (Venae pulmonales) membawa darah segar beroksigen dari paru-paru menuju atrium kiri.",
  },
  {
    id: "q_heart_06",
    questionText:
      "Klik dinding pemisah di bagian tengah yang menjaga darah kaya O2 di sisi kiri tidak bercampur dengan darah kaya CO2 di sisi kanan.",
    type: "PIN_3D",
    targetMeshName: "mesh_heart_septum",
    explanationId:
      "Benar! Septum Interventrikularis memisahkan kedua ventrikel sekaligus dilewati jalur konduksi listrik jantung.",
  },
  {
    id: "q_heart_07",
    questionText:
      "Tunjukkan pembuluh arteri terbesar yang menjadi jalur utama keluarnya darah dari ventrikel kiri melewati katup aorta.",
    type: "PIN_3D",
    targetMeshName: "mesh_heart_aorta",
    explanationId:
      "Tepat! Aorta menyalurkan darah teroksigenasi dari ventrikel kiri ke seluruh cabang sirkulasi sistemik.",
  },
];

export function findMockHotspotByMesh(
  meshName: string
): OrganHotspotDTO | undefined {
  return HEART_HOTSPOTS_MOCK.find((item) => item.meshName === meshName);
}
