import type {
  AnatomyModuleDTO,
  OrganHotspotDTO,
  QuizQuestionRecord,
} from "@/types/anatomy";

export const NERVOUS_MODULE_MOCK: AnatomyModuleDTO = {
  id: "mod_nerve_01",
  slug: "saraf",
  titleId: "Sistem Saraf: Otak, Medula Spinalis & Saraf Tepi",
  glbUrl: "/models/nervous-placeholder.glb",
  difficulty: "MENENGAH",
  orderIndex: 6,
};

export const NERVOUS_HOTSPOTS_MOCK: OrganHotspotDTO[] = [
  {
    id: "hs_nerve_frontal",
    meshName: "mesh_nerve_frontal_lobe",
    nameId: "Lobus Frontal Otak",
    nameLatin: "Lobus frontalis",
    summarySmp:
      "Bagian depan otak besar yang mengatur pikiran, perencanaan, pengambilan keputusan, dan gerakan otot sadar.",
    summarySma:
      "Mengandung korteks motorik primer (girus presentralis) untuk gerakan volunter, area Broca untuk produksi bicara, dan korteks prefrontal untuk fungsi eksekutif.",
    cameraPosJson: { position: [-1.1, 1.3, 2.2], target: [0.0, 1.15, 0.35] },
    category: "BRAIN",
    physiologicalTag: "Motorik & Eksekutif",
  },
  {
    id: "hs_nerve_parietal",
    meshName: "mesh_nerve_parietal_lobe",
    nameId: "Lobus Parietal Otak",
    nameLatin: "Lobus parietalis",
    summarySmp:
      "Bagian atas-tengah otak besar yang memproses rasa sentuhan, suhu, nyeri, dan posisi tubuh.",
    summarySma:
      "Berisi korteks somatosensorik primer (girus postsentralis) yang menerima informasi taktil, proprioseptif, dan integrasi orientasi spasial.",
    cameraPosJson: { position: [0.6, 1.9, 1.9], target: [0.0, 1.38, -0.05] },
    category: "BRAIN",
    physiologicalTag: "Somatosensorik",
  },
  {
    id: "hs_nerve_temporal",
    meshName: "mesh_nerve_temporal_lobe",
    nameId: "Lobus Temporal Otak",
    nameLatin: "Lobus temporalis",
    summarySmp:
      "Bagian samping otak besar di dekat telinga yang berperan dalam pendengaran, pemahaman bahasa, dan memori.",
    summarySma:
      "Menempatkan korteks auditorik primer, area Wernicke untuk pemahaman bahasa, serta struktur limbik seperti hipokampus untuk konsolidasi memori.",
    cameraPosJson: { position: [2.1, 1.1, 1.4], target: [0.5, 1.02, 0.0] },
    category: "BRAIN",
    physiologicalTag: "Pendengaran & Memori",
  },
  {
    id: "hs_nerve_occipital",
    meshName: "mesh_nerve_occipital_lobe",
    nameId: "Lobus Oksipital Otak",
    nameLatin: "Lobus occipitalis",
    summarySmp:
      "Bagian belakang otak besar yang khusus mengolah informasi penglihatan dari mata.",
    summarySma:
      "Mengandung korteks visual primer (area Brodmann 17) di sekitar sulkus kalkarinus yang memproses sinyal penglihatan dari nervus optikus dan radiasio optika.",
    cameraPosJson: { position: [0.8, 1.15, -2.3], target: [0.0, 1.08, -0.42] },
    category: "BRAIN",
    physiologicalTag: "Korteks Visual",
  },
  {
    id: "hs_nerve_cerebellum",
    meshName: "mesh_nerve_cerebellum",
    nameId: "Serebelum (Otak Kecil)",
    nameLatin: "Cerebellum",
    summarySmp:
      "Bagian di bawah belakang otak yang menjaga keseimbangan tubuh, postur, dan koordinasi gerakan halus.",
    summarySma:
      "Mengintegrasikan informasi proprioseptif dari medula spinalis dan vestibular telinga dalam untuk koordinasi motorik halus, tonus otot, dan keseimbangan.",
    cameraPosJson: { position: [-1.4, 0.65, -2.1], target: [0.0, 0.68, -0.35] },
    category: "BRAIN",
    physiologicalTag: "Keseimbangan & Koordinasi",
  },
  {
    id: "hs_nerve_brainstem",
    meshName: "mesh_nerve_brainstem",
    nameId: "Batang Otak",
    nameLatin: "Truncus encephali",
    summarySmp:
      "Penghubung otak ke sumsum tulang belakang yang mengatur fungsi vital otomatis seperti bernapas dan detak jantung.",
    summarySma:
      "Terdiri atas mesensefalon, pons, dan medula oblongata. Pusat refleks vital kardiovaskular, respirasi, menelan, serta tempat keluarnya sebagian besar saraf kranial.",
    cameraPosJson: { position: [1.3, 0.65, 2.0], target: [0.0, 0.62, -0.05] },
    category: "BRAIN",
    physiologicalTag: "Pusat Napas & Jantung",
  },
  {
    id: "hs_nerve_spinal_cord",
    meshName: "mesh_nerve_spinal_cord",
    nameId: "Medula Spinalis (Sumsum Tulang Belakang)",
    nameLatin: "Medulla spinalis",
    summarySmp:
      "Jalur saraf panjang di dalam tulang belakang yang menghantarkan sinyal otak-tubuh serta mengatur gerak refleks cepat.",
    summarySma:
      "Memiliki substansia grisea berbentuk kupu-kupu di tengah dan substansia alba di tepi. Pusat integrasi lengkung refleks spinal dan penghantar traktus asendens-desendens.",
    cameraPosJson: { position: [1.6, -0.3, 2.5], target: [0.0, -0.35, -0.1] },
    category: "SPINAL_CNS",
    physiologicalTag: "Refleks & Traktus Saraf",
  },
  {
    id: "hs_nerve_cranial",
    meshName: "mesh_nerve_cranial_nerves",
    nameId: "Saraf Kranial (12 Pasang)",
    nameLatin: "Nervi craniales (I–XII)",
    summarySmp:
      "Dua belas pasang saraf yang keluar langsung dari otak untuk mengatur indra wajah, penglihatan, pendengaran, hingga organ dalam.",
    summarySma:
      "Mencakup saraf sensorik khusus (I Olfaktorius, II Optikus), motorik mata/wajah, hingga N. Vagus (X) yang membawa serabut parasimpatis ke jantung dan saluran cerna.",
    cameraPosJson: { position: [-1.5, 0.85, 2.0], target: [-0.25, 0.78, 0.12] },
    category: "PNS_CRANIAL",
    physiologicalTag: "CN I–XII · N. Vagus",
  },
  {
    id: "hs_nerve_peripheral",
    meshName: "mesh_nerve_peripheral_nerves",
    nameId: "Saraf Tepi (Spinal & Otonom)",
    nameLatin: "Systema nervosum periphericum",
    summarySmp:
      "Jaringan serabut saraf yang bercabang ke seluruh lengan, kaki, dan organ tubuh untuk membawa rangsang dan perintah gerak.",
    summarySma:
      "Terdiri dari 31 pasang saraf spinal campuran yang terbagi menjadi sistem saraf somatik (otot rangka) dan otonom (simpatis fight-or-flight & parasimpatis rest-and-digest).",
    cameraPosJson: { position: [-1.8, -0.45, 2.7], target: [-0.45, -0.4, 0.0] },
    category: "PNS_CRANIAL",
    physiologicalTag: "Somatik & Otonom",
  },
];

export const NERVOUS_QUESTIONS_MOCK: QuizQuestionRecord[] = [
  {
    id: "q_nerve_1",
    questionText:
      "Klik bagian otak kecil yang bertanggung jawab atas keseimbangan tubuh dan koordinasi gerakan halus!",
    type: "PIN_3D",
    targetMeshName: "mesh_nerve_cerebellum",
    explanationId:
      "Serebelum (Cerebellum) mengoordinasikan ketepatan gerak, postur, dan keseimbangan dengan membandingkan perintah motorik dan input proprioseptif.",
  },
  {
    id: "q_nerve_2",
    questionText:
      "Lobus otak manakah yang memproses korteks visual primer dari jalur penglihatan mata?",
    type: "CASE_MCQ",
    targetMeshName: "mesh_nerve_occipital_lobe",
    explanationId:
      "Lobus oksipital (Lobus occipitalis) di bagian posterior serebrum merupakan pusat pemrosesan visual primer.",
  },
  {
    id: "q_nerve_3",
    questionText:
      "Klik struktur saraf pusat di dasar otak yang mengatur pusat vital frekuensi napas dan denyut jantung!",
    type: "PIN_3D",
    targetMeshName: "mesh_nerve_brainstem",
    explanationId:
      "Batang otak (terutama medula oblongata dan pons) mengendalikan pusat otonom vital seperti respirasi dan kardiovaskular.",
  },
  {
    id: "q_nerve_4",
    questionText:
      "Klik struktur yang menjadi pusat integrasi lengkung gerak refleks cepat tanpa harus menunggu pemrosesan sadar di korteks otak!",
    type: "PIN_3D",
    targetMeshName: "mesh_nerve_spinal_cord",
    explanationId:
      "Medula spinalis memproses lengkung refleks monosinaptik dan polisinaptik secara cepat melalui interneuron di substansia grisea.",
  },
];
