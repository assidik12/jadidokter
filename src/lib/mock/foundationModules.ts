import type {
  AnatomyModuleDTO,
  OrganHotspotDTO,
  QuizQuestionRecord,
} from "@/types/anatomy";

// ============================================================================
// 9. SISTEM REPRODUKSI DASAR (PRIA & WANITA DALAM 1 MODUL + DROPDOWN)
// ============================================================================

export const REPRO_MODULE_MOCK: AnatomyModuleDTO = {
  id: "mod_repro_01",
  slug: "reproduksi",
  titleId: "Sistem Reproduksi: Anatomi Dasar Pria & Wanita",
  glbUrl: "/models/repro-placeholder.glb",
  difficulty: "DASAR",
  orderIndex: 9,
};

export const REPRO_HOTSPOTS_MOCK: OrganHotspotDTO[] = [
  {
    id: "hs_repro_testis",
    meshName: "mesh_repro_testis",
    nameId: "Testis & Epididimis (Pria)",
    nameLatin: "Testis & Epididymis",
    summarySmp:
      "Organ reproduksi pria yang menghasilkan sel sperma dan hormon testosteron, serta tempat pematangan sperma.",
    summarySma:
      "Tubulus seminiferus di testis menjalankan spermatogenesis (dibantu sel Sertoli), sel Leydig menghasilkan testosteron, dan epididimis menjadi tempat pematangan serta penyimpanan sperma.",
    cameraPosJson: { position: [-1.4, -0.5, 2.3], target: [-0.75, -0.52, 0.0] },
    category: "REPRO_MALE",
    physiologicalTag: "Spermatogenesis · Testosteron",
  },
  {
    id: "hs_repro_vas_deferens",
    meshName: "mesh_repro_vas_deferens",
    nameId: "Vas Deferens & Kelenjar Prostat (Pria)",
    nameLatin: "Ductus deferens & Prostata",
    summarySmp:
      "Saluran yang menyalurkan sperma dari epididimis serta kelenjar yang menghasilkan cairan semen bernutrisi.",
    summarySma:
      "Duktus deferens mengangkut sperma menuju duktus ejakulatorius, sementara vesikula seminalis dan prostat menyumbang fruktosa serta cairan alkali pelindung sperma.",
    cameraPosJson: { position: [-1.3, 0.2, 2.3], target: [-0.75, 0.15, 0.0] },
    category: "REPRO_MALE",
    physiologicalTag: "Transpor & Cairan Semen",
  },
  {
    id: "hs_repro_ovary",
    meshName: "mesh_repro_ovary",
    nameId: "Ovarium / Indung Telur (Wanita)",
    nameLatin: "Ovarium",
    summarySmp:
      "Sepasang organ reproduksi wanita yang menghasilkan sel telur (ovum) serta hormon estrogen dan progesteron.",
    summarySma:
      "Menjalankan oogenesis di dalam folikel ovarium hingga terjadi ovulasi akibat lonjakan LH, serta memproduksi estrogen dan progesteron untuk mengatur siklus menstruasi.",
    cameraPosJson: { position: [1.5, 0.15, 2.3], target: [0.75, 0.1, 0.0] },
    category: "REPRO_FEMALE",
    physiologicalTag: "Oogenesis · Ovulasi",
  },
  {
    id: "hs_repro_fallopian",
    meshName: "mesh_repro_fallopian",
    nameId: "Tuba Fallopi / Oviduk (Wanita)",
    nameLatin: "Tuba uterina",
    summarySmp:
      "Saluran bersilia yang menangkap sel telur dari ovarium dan menjadi tempat terjadinya pembuahan (fertilisasi).",
    summarySma:
      "Memiliki fimbriae untuk menangkap oosit sekunder dan epitel bersilia. Bagian ampula tuba uterina merupakan lokasi fisiologis terjadinya fertilisasi.",
    cameraPosJson: { position: [1.3, 0.45, 2.2], target: [0.75, 0.35, 0.0] },
    category: "REPRO_FEMALE",
    physiologicalTag: "Lokasi Fertilisasi",
  },
  {
    id: "hs_repro_uterus",
    meshName: "mesh_repro_uterus",
    nameId: "Uterus / Rahim & Endometrium (Wanita)",
    nameLatin: "Uterus",
    summarySmp:
      "Organ berotot berbentuk buah pir terbalik tempat menempel dan berkembangnya janin selama kehamilan.",
    summarySma:
      "Tersusun atas perimetrium, miometrium (otot polos tebal), dan endometrium yang menebal setiap siklus untuk implantasi blastokista atau luruh saat menstruasi.",
    cameraPosJson: { position: [1.1, -0.2, 2.3], target: [0.75, -0.2, 0.05] },
    category: "REPRO_FEMALE",
    physiologicalTag: "Implantasi & Gestasi",
  },
];

export const REPRO_QUESTIONS_MOCK: QuizQuestionRecord[] = [
  {
    id: "q_repro_1",
    questionText:
      "Klik struktur reproduksi wanita yang menjadi lokasi fisiologis bertemunya sel sperma dan ovum (fertilisasi)!",
    type: "PIN_3D",
    targetMeshName: "mesh_repro_fallopian",
    explanationId:
      "Tuba Fallopi (khususnya bagian ampula) merupakan tempat terjadinya fertilisasi sebelum zigot menuju uterus.",
  },
  {
    id: "q_repro_2",
    questionText:
      "Klik organ reproduksi pria tempat berlangsungnya spermatogenesis di tubulus seminiferus!",
    type: "PIN_3D",
    targetMeshName: "mesh_repro_testis",
    explanationId:
      "Testis menghasilkan spermatozoa di tubulus seminiferus serta hormon testosteron oleh sel Leydig.",
  },
  {
    id: "q_repro_3",
    questionText:
      "Klik organ tempat lapisan endometrium menebal untuk menerima implantasi embrio!",
    type: "PIN_3D",
    targetMeshName: "mesh_repro_uterus",
    explanationId:
      "Uterus memiliki dinding endometrium yang dipersiapkan oleh estrogen dan progesteron sebagai tempat implantasi dan perkembangan janin.",
  },
];

// ============================================================================
// 10. SISTEM IMUN & LIMFATIK DASAR
// ============================================================================

export const LYMPHATIC_MODULE_MOCK: AnatomyModuleDTO = {
  id: "mod_lymph_01",
  slug: "imun-limfatik",
  titleId: "Sistem Imun & Limfatik: Pertahanan Tubuh Dasar",
  glbUrl: "/models/lymph-placeholder.glb",
  difficulty: "DASAR",
  orderIndex: 10,
};

export const LYMPHATIC_HOTSPOTS_MOCK: OrganHotspotDTO[] = [
  {
    id: "hs_lymph_bone_marrow",
    meshName: "mesh_lymph_bone_marrow",
    nameId: "Sumsum Tulang Merah",
    nameLatin: "Medulla ossium rubra",
    summarySmp:
      "Pabrik utama pembuat sel darah putih (leukosit), sel darah merah, dan keping darah di dalam tulang.",
    summarySma:
      "Organ limfoid primer tempat hematopoiesis; menghasilkan seluruh sel imun dan menjadi lokasi pematangan sel limfosit B.",
    cameraPosJson: { position: [-1.4, -0.6, 2.5], target: [-0.5, -0.65, 0.0] },
    category: "LYMPHATIC",
    physiologicalTag: "Organ Limfoid Primer · Sel B",
  },
  {
    id: "hs_lymph_thymus",
    meshName: "mesh_lymph_thymus",
    nameId: "Kelenjar Timus",
    nameLatin: "Thymus",
    summarySmp:
      "Organ di dada bagian atas tempat sel darah putih jenis limfosit T dilatih untuk mengenali kuman tanpa menyerang tubuh sendiri.",
    summarySma:
      "Organ limfoid primer di mediastinum superior tempat pematangan dan seleksi positif/negatif limfosit T (imunitas seluler).",
    cameraPosJson: { position: [0.0, 0.65, 2.4], target: [0.0, 0.55, 0.15] },
    category: "LYMPHATIC",
    physiologicalTag: "Pematangan Sel T",
  },
  {
    id: "hs_lymph_spleen",
    meshName: "mesh_lymph_spleen",
    nameId: "Limpa (Lien)",
    nameLatin: "Splen (Lien)",
    summarySmp:
      "Organ di perut kiri atas yang menyaring darah, menghancurkan sel darah merah tua, dan melawan infeksi dalam darah.",
    summarySma:
      "Organ limfoid sekunder terbesar: pulpa putih kaya limfosit untuk respons imun terhadap patogen darah, pulpa merah menghancurkan eritrosit tua.",
    cameraPosJson: { position: [1.5, 0.25, 2.4], target: [0.6, 0.15, 0.0] },
    category: "LYMPHATIC",
    physiologicalTag: "Filtrasi Darah · Pulpa Putih",
  },
  {
    id: "hs_lymph_nodes",
    meshName: "mesh_lymph_nodes",
    nameId: "Nodus Limfatikus (Kelenjar Getah Bening)",
    nameLatin: "Nodi lymphoidei",
    summarySmp:
      "Simpul penyaring cairan getah bening di leher, ketiak, dan lipat paha yang membengkak saat tubuh melawan infeksi.",
    summarySma:
      "Organ limfoid sekunder tempat makrofag dan sel dendritik mempresentasikan antigen kepada sel T dan sel B sehingga memicu proliferasi antibodi.",
    cameraPosJson: { position: [-1.2, 0.85, 2.3], target: [-0.35, 0.75, 0.05] },
    category: "LYMPHATIC",
    physiologicalTag: "Aktivasi Sel B & T",
  },
  {
    id: "hs_lymph_vessels",
    meshName: "mesh_lymph_vessels",
    nameId: "Pembuluh Limfe & Duktus Torasikus",
    nameLatin: "Vasa lymphatica",
    summarySmp:
      "Jaringan pembuluh yang mengembalikan kelebihan cairan jaringan ke pembuluh darah sekaligus mengangkut sel imun.",
    summarySma:
      "Pembuluh berkatup satu arah yang mengumpulkan cairan limfe dari ruang interstisial serta lemak (kilomikron) dari usus menuju vena subklavia.",
    cameraPosJson: { position: [0.5, 0.1, 2.7], target: [0.0, 0.05, 0.0] },
    category: "LYMPHATIC",
    physiologicalTag: "Drainase Cairan Limfe",
  },
];

export const LYMPHATIC_QUESTIONS_MOCK: QuizQuestionRecord[] = [
  {
    id: "q_lymph_1",
    questionText:
      "Klik organ limfoid primer di rongga dada atas yang menjadi tempat pematangan sel limfosit T!",
    type: "PIN_3D",
    targetMeshName: "mesh_lymph_thymus",
    explanationId:
      "Timus (Thymus) melatih sel T agar mampu mengenali antigen asing dan tidak menyerang jaringan tubuh sendiri.",
  },
  {
    id: "q_lymph_2",
    questionText:
      "Klik organ limfoid sekunder terbesar yang menyaring darah dan menghancurkan sel darah merah yang sudah tua!",
    type: "PIN_3D",
    targetMeshName: "mesh_lymph_spleen",
    explanationId:
      "Limpa (Lien) memiliki pulpa putih untuk respons imun terhadap patogen di darah dan pulpa merah untuk mendaur ulang eritrosit tua.",
  },
  {
    id: "q_lymph_3",
    questionText:
      "Klik kelenjar penyaring cairan getah bening yang sering membesar di leher atau ketiak saat terjadi aktivasi sel imun melawan infeksi!",
    type: "PIN_3D",
    targetMeshName: "mesh_lymph_nodes",
    explanationId:
      "Nodus limfatikus menyaring cairan limfe dan menjadi tempat aktivasi sel T serta sel B penghasil antibodi.",
  },
];

// ============================================================================
// 11. SISTEM INTEGUMEN (KULIT) DASAR
// ============================================================================

export const INTEGUMENT_MODULE_MOCK: AnatomyModuleDTO = {
  id: "mod_integ_01",
  slug: "integumen",
  titleId: "Sistem Integumen: Lapisan & Fungsi Dasar Kulit",
  glbUrl: "/models/integument-placeholder.glb",
  difficulty: "DASAR",
  orderIndex: 11,
};

export const INTEGUMENT_HOTSPOTS_MOCK: OrganHotspotDTO[] = [
  {
    id: "hs_skin_epidermis",
    meshName: "mesh_skin_epidermis",
    nameId: "Lapisan Epidermis",
    nameLatin: "Epidermis",
    summarySmp:
      "Lapisan kulit paling luar yang kedap air, melindungi dari kuman, dan mengandung pigmen melanin pemberi warna kulit.",
    summarySma:
      "Epitel skuamosa berlapis berkeratin (stratum korneum hingga stratum basale). Mengandung keratinosit (pelindung mekanis), melanosit (melanin UV-protektif), dan sel Langerhans (imun).",
    cameraPosJson: { position: [1.6, 0.9, 2.3], target: [0.0, 0.55, 0.0] },
    category: "SKIN_LAYER",
    physiologicalTag: "Keratin & Melanin",
  },
  {
    id: "hs_skin_dermis",
    meshName: "mesh_skin_dermis",
    nameId: "Lapisan Dermis",
    nameLatin: "Dermis (Corium)",
    summarySmp:
      "Lapisan tengah kulit yang kenyal dan kaya pembuluh darah, ujung saraf peraba, akar rambut, serta kelenjar keringat.",
    summarySma:
      "Jaringan ikat padat kaya kolagen dan elastin. Menempatkan kapiler termoregulasi, reseptor mekanis (Meissner, Pacini), folikel rambut, kelenjar sebasea, dan kelenjar keringat.",
    cameraPosJson: { position: [1.7, 0.15, 2.3], target: [0.0, 0.0, 0.0] },
    category: "SKIN_LAYER",
    physiologicalTag: "Kolagen · Saraf & Keringat",
  },
  {
    id: "hs_skin_hypodermis",
    meshName: "mesh_skin_hypodermis",
    nameId: "Lapisan Hipodermis (Subkutis)",
    nameLatin: "Tela subcutanea (Hypodermis)",
    summarySmp:
      "Lapisan paling bawah yang berisi jaringan lemak untuk menjaga suhu tubuh tetap hangat dan meredam benturan.",
    summarySma:
      "Tersusun atas jaringan ikat longgar dan jaringan adiposa yang berfungsi sebagai isolator termal, cadangan energi, serta bantalan mekanis antara kulit dan otot.",
    cameraPosJson: { position: [1.6, -0.55, 2.3], target: [0.0, -0.58, 0.0] },
    category: "SKIN_LAYER",
    physiologicalTag: "Adiposa · Isolator Termal",
  },
  {
    id: "hs_skin_sweat_gland",
    meshName: "mesh_skin_sweat_gland",
    nameId: "Kelenjar Keringat & Folikel Rambut",
    nameLatin: "Glandula sudorifera & Folliculus pili",
    summarySmp:
      "Struktur pelengkap di dalam dermis yang mengeluarkan keringat untuk mendinginkan tubuh saat kepanasan.",
    summarySma:
      "Kelenjar keringat ekrin mengekskresikan air-elektrolit untuk termoregulasi evaporatif, sedangkan folikel rambut dan kelenjar sebasea menghasilkan sebum pelindung kulit.",
    cameraPosJson: { position: [-1.4, 0.35, 2.2], target: [-0.35, 0.2, 0.2] },
    category: "SKIN_LAYER",
    physiologicalTag: "Termoregulasi & Sebum",
  },
];

export const INTEGUMENT_QUESTIONS_MOCK: QuizQuestionRecord[] = [
  {
    id: "q_skin_1",
    questionText:
      "Klik lapisan kulit terluar yang mengandung sel melanosit penghasil melanin serta lapisan keratin pelindung!",
    type: "PIN_3D",
    targetMeshName: "mesh_skin_epidermis",
    explanationId:
      "Epidermis merupakan epitel berlapis berkeratin tanpa pembuluh darah yang melindungi tubuh dari patogen dan radiasi UV melalui melanin.",
  },
  {
    id: "q_skin_2",
    questionText:
      "Klik lapisan tengah kulit yang berisi serabut kolagen, pembuluh darah, ujung saraf peraba, dan akar kelenjar keringat!",
    type: "PIN_3D",
    targetMeshName: "mesh_skin_dermis",
    explanationId:
      "Dermis adalah lapisan jaringan ikat yang menopang reseptor sensorik, kapiler, folikel rambut, dan kelenjar keringat.",
  },
  {
    id: "q_skin_3",
    questionText:
      "Klik lapisan terbawah kulit yang kaya jaringan lemak (adiposa) sebagai isolator panas dan peredam benturan!",
    type: "PIN_3D",
    targetMeshName: "mesh_skin_hypodermis",
    explanationId:
      "Hipodermis (subkutis) menyimpan jaringan adiposa untuk isolasi termal, cadangan energi, dan bantalan pelindung.",
  },
];

// ============================================================================
// 12. ANATOMI FULL BODY (PETA REGIO TUBUH MANUSIA)
// ============================================================================

export const FULL_BODY_MODULE_MOCK: AnatomyModuleDTO = {
  id: "mod_fullbody_01",
  slug: "tubuh-utuh",
  titleId: "Anatomi Full Body: Peta Regio Tubuh Manusia",
  glbUrl: "/models/fullbody-placeholder.glb",
  difficulty: "DASAR",
  orderIndex: 12,
};

export const FULL_BODY_HOTSPOTS_MOCK: OrganHotspotDTO[] = [
  {
    id: "hs_body_head_neck",
    meshName: "mesh_body_head_neck",
    nameId: "Regio Kepala & Leher",
    nameLatin: "Caput & Collum",
    summarySmp:
      "Bagian paling atas tubuh yang melindungi otak, alat indra (mata, telinga, hidung, mulut), serta jalur napas dan kelenjar tiroid di leher.",
    summarySma:
      "Mencakup kranium (sistem saraf pusat & saraf kranial), rongga indra khusus, faring-laring, trakea servikal, kelenjar tiroid-paratiroid, dan 7 vertebra servikalis.",
    cameraPosJson: { position: [0.6, 1.8, 2.5], target: [0, 1.45, 0] },
    category: "BODY_REGION",
    physiologicalTag: "Otak, Indra & Tiroid",
  },
  {
    id: "hs_body_thorax",
    meshName: "mesh_body_thorax",
    nameId: "Regio Dada (Toraks)",
    nameLatin: "Thorax",
    summarySmp:
      "Rongga dada yang dilindungi tulang rusuk dan sternum, berisi organ vital jantung serta paru-paru kanan dan kiri.",
    summarySma:
      "Dibatasi sangkar toraks dan diafragma di inferior. Menempatkan mediastinum (jantung, aorta, timus, esofagus) serta cavitas pleuralis (paru-paru dan bronkus).",
    cameraPosJson: { position: [0.0, 0.75, 2.7], target: [0, 0.55, 0] },
    category: "BODY_REGION",
    physiologicalTag: "Jantung & Paru-paru",
  },
  {
    id: "hs_body_abdomen",
    meshName: "mesh_body_abdomen",
    nameId: "Regio Perut (Abdomen)",
    nameLatin: "Abdomen",
    summarySmp:
      "Rongga di bawah diafragma yang menampung organ pencernaan utama (lambung, hati, pankreas, usus) serta ginjal di bagian belakang.",
    summarySma:
      "Berisi organ intraperitoneal (lambung, hati, limpa, usus halus, sebagian kolon) dan retroperitoneal (ginjal, kelenjar adrenal, pankreas, ureter).",
    cameraPosJson: { position: [0.0, 0.05, 2.7], target: [0, -0.05, 0] },
    category: "BODY_REGION",
    physiologicalTag: "Pencernaan & Ginjal",
  },
  {
    id: "hs_body_pelvis",
    meshName: "mesh_body_pelvis",
    nameId: "Regio Panggul (Pelvis)",
    nameLatin: "Pelvis",
    summarySmp:
      "Bagian bawah batang tubuh yang menyalurkan berat badan ke kaki serta melindungi kandung kemih, rektum, dan organ reproduksi.",
    summarySma:
      "Dibentuk oleh gelang panggul (os coxae & sakrum). Melindungi vesika urinaria, bagian distal saluran cerna (rektum), serta organ reproduksi interna.",
    cameraPosJson: { position: [0.0, -0.55, 2.6], target: [0, -0.55, 0] },
    category: "BODY_REGION",
    physiologicalTag: "Kemih & Reproduksi",
  },
  {
    id: "hs_body_upper_limbs",
    meshName: "mesh_body_upper_limbs",
    nameId: "Anggota Gerak Atas (Lengan & Tangan)",
    nameLatin: "Membrum superius",
    summarySmp:
      "Sepasang lengan dari bahu hingga jari tangan yang sangat lentur untuk menggenggam, mengangkat, dan menulis.",
    summarySma:
      "Tersusun atas humerus, radius-ulna, karpal-metakarpal-falang, dengan sendi peluru bahu, sendi engsel siku, serta otot biseps dan triseps.",
    cameraPosJson: { position: [-1.8, 0.35, 2.8], target: [-0.75, 0.2, 0] },
    category: "BODY_REGION",
    physiologicalTag: "Humerus, Radius-Ulna & Biseps",
  },
  {
    id: "hs_body_lower_limbs",
    meshName: "mesh_body_lower_limbs",
    nameId: "Anggota Gerak Bawah (Tungkai & Kaki)",
    nameLatin: "Membrum inferius",
    summarySmp:
      "Sepasang tungkai dari paha hingga telapak kaki yang menopang seluruh berat tubuh untuk berdiri, berjalan, dan berlari.",
    summarySma:
      "Meliputi femur, patela, tibia-fibula, tarsal-metatarsal-falang, dengan sendi panggul, sendi lutut, serta otot kuadrisep dan gastroknemius (tendon Achilles).",
    cameraPosJson: { position: [1.4, -1.05, 3.0], target: [0, -1.25, 0] },
    category: "BODY_REGION",
    physiologicalTag: "Femur, Tibia & Kuadrisep",
  },
];

export const FULL_BODY_QUESTIONS_MOCK: QuizQuestionRecord[] = [
  {
    id: "q_body_1",
    questionText:
      "Klik regio tubuh yang melindungi jantung dan paru-paru di dalam sangkar tulang rusuk!",
    type: "PIN_3D",
    targetMeshName: "mesh_body_thorax",
    explanationId:
      "Regio Toraks (dada) melindungi jantung, pembuluh besar, dan paru-paru di dalam rongga dada.",
  },
  {
    id: "q_body_2",
    questionText:
      "Klik regio tubuh yang menampung sebagian besar organ pencernaan (lambung, hati, usus) serta ginjal!",
    type: "PIN_3D",
    targetMeshName: "mesh_body_abdomen",
    explanationId:
      "Regio Abdomen berada di antara diafragma dan pelvis, menampung organ pencernaan utama dan sistem urinaria.",
  },
  {
    id: "q_body_3",
    questionText:
      "Klik bagian anggota gerak yang menopang berat badan melalui tulang femur, tibia, dan otot kuadrisep!",
    type: "PIN_3D",
    targetMeshName: "mesh_body_lower_limbs",
    explanationId:
      "Anggota gerak bawah (Membrum inferius) menopang berat tubuh dan memungkinkan lokomosi.",
  },
];
