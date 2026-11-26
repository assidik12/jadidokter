import type {
  AnatomyModuleDTO,
  OrganHotspotDTO,
  QuizQuestionRecord,
} from "@/types/anatomy";

export const DIGESTIVE_MODULE_MOCK: AnatomyModuleDTO = {
  id: "mod_digest_01",
  slug: "pencernaan",
  titleId: "Sistem Pencernaan: Saluran Cerna & Organ Aksesori",
  glbUrl: "/models/digestive-placeholder.glb",
  difficulty: "DASAR",
  orderIndex: 5,
};

export const DIGESTIVE_HOTSPOTS_MOCK: OrganHotspotDTO[] = [
  {
    id: "hs_gi_mouth",
    meshName: "mesh_gi_mouth",
    nameId: "Rongga Mulut & Kelenjar Ludah",
    nameLatin: "Cavitas oris & Glandulae salivariae",
    summarySmp:
      "Tempat pencernaan mekanis oleh gigi dan kimiawi awal oleh enzim amilase (ptialin) yang memecah amilum menjadi maltosa.",
    summarySma:
      "Menggabungkan mastikasi (gigi & lidah) dengan sekresi saliva dari kelenjar parotis, submandibularis, dan sublingualis yang mengandung alfa-amilase serta lisozim.",
    cameraPosJson: { position: [0.4, 1.75, 2.4], target: [0.0, 1.55, 0.15] },
    category: "GI_UPPER",
    physiologicalTag: "Amilase · Mastikasi",
  },
  {
    id: "hs_gi_esophagus",
    meshName: "mesh_gi_esophagus",
    nameId: "Esofagus (Kerongkongan)",
    nameLatin: "Oesophagus",
    summarySmp:
      "Saluran berotot yang mendorong makanan dari tenggorokan ke lambung dengan gerakan meremas (peristalsis).",
    summarySma:
      "Tabung muskular sepanjang ~25 cm di belakang trakea yang mengalirkan bolus menuju lambung via gelombang peristaltik terkoordinasi serta sfingter esofagus bawah.",
    cameraPosJson: { position: [0.8, 1.15, 2.5], target: [0.0, 1.0, 0.0] },
    category: "GI_UPPER",
    physiologicalTag: "Gerak Peristalsis",
  },
  {
    id: "hs_gi_stomach",
    meshName: "mesh_gi_stomach",
    nameId: "Lambung",
    nameLatin: "Gaster (Ventriculus)",
    summarySmp:
      "Kantung berotot berbentuk huruf J yang mengaduk makanan dengan asam lambung (HCl) untuk membunuh kuman dan enzim pepsin untuk protein.",
    summarySma:
      "Memiliki sel parietal (sekresi HCl pH ~1,5–2 & faktor intrinsik), sel chief (pepsinogen), dan sel mukus. Mengubah bolus menjadi kimus sebelum masuk ke duodenum.",
    cameraPosJson: { position: [1.4, 0.45, 2.6], target: [0.35, 0.3, 0.1] },
    category: "GI_UPPER",
    physiologicalTag: "HCl & Pepsin",
  },
  {
    id: "hs_gi_liver",
    meshName: "mesh_gi_liver",
    nameId: "Hati (Hepar)",
    nameLatin: "Hepar",
    summarySmp:
      "Kelenjar terbesar di tubuh yang menghasilkan cairan empedu untuk mengemulsikan lemak dan menetralkan racun.",
    summarySma:
      "Menerima darah vena porta hepatika kaya nutrien, menyintesis garam empedu, menyimpan glikogen, memproduksi albumin serta faktor koagulasi, dan mendetoksifikasi xenobiotik.",
    cameraPosJson: { position: [-1.5, 0.55, 2.6], target: [-0.42, 0.42, 0.1] },
    category: "GI_ACCESSORY",
    physiologicalTag: "Produksi Empedu & Detoks",
  },
  {
    id: "hs_gi_gallbladder",
    meshName: "mesh_gi_gallbladder",
    nameId: "Kantung Empedu",
    nameLatin: "Vesica biliaris",
    summarySmp:
      "Kantung kecil di bawah hati yang menyimpan dan memekatkan cairan empedu sebelum dialirkan ke usus dua belas jari.",
    summarySma:
      "Menyimpan dan memekatkan empedu dari duktus hepatikus, lalu berkontraksi akibat rangsangan hormon kolesistokinin (CCK) saat kimus berlemak masuk duodenum.",
    cameraPosJson: { position: [-1.3, 0.15, 2.3], target: [-0.35, 0.12, 0.22] },
    category: "GI_ACCESSORY",
    physiologicalTag: "Emulsifikasi Lemak",
  },
  {
    id: "hs_gi_pancreas",
    meshName: "mesh_gi_pancreas",
    nameId: "Pankreas",
    nameLatin: "Pancreas",
    summarySmp:
      "Organ di belakang lambung yang menghasilkan getah pankreas berisi enzim amilase, tripsin, dan lipase ke usus halus.",
    summarySma:
      "Kelenjar eksokrin (enzim pencernaan & bikarbonat untuk menetralkan kimus asam) sekaligus endokrin (insulin & glukagon dari Pulau Langerhans).",
    cameraPosJson: { position: [0.9, 0.05, 2.4], target: [0.15, 0.02, -0.05] },
    category: "GI_ACCESSORY",
    physiologicalTag: "Amilase · Tripsin · Lipase",
  },
  {
    id: "hs_gi_small_intestine",
    meshName: "mesh_gi_small_intestine",
    nameId: "Usus Halus",
    nameLatin: "Intestinum tenue",
    summarySmp:
      "Saluran panjang berlekuk tempat pencernaan kimiawi tuntas dan penyerapan sari makanan oleh jonjot usus (vili).",
    summarySma:
      "Terdiri dari duodenum, jejunum, dan ileum. Permukaannya diperluas oleh plika sirkularis, vili, dan mikrovili untuk absorpsi monosakarida, asam amino, serta asam lemak via lakteal.",
    cameraPosJson: { position: [0.0, -0.45, 2.7], target: [0.0, -0.52, 0.1] },
    category: "GI_LOWER",
    physiologicalTag: "Vili · Absorpsi Nutrien",
  },
  {
    id: "hs_gi_large_intestine",
    meshName: "mesh_gi_large_intestine",
    nameId: "Usus Besar (Kolon)",
    nameLatin: "Intestinum crassum (Colon)",
    summarySmp:
      "Saluran berbentuk huruf U terbalik yang menyerap kembali air dan garam mineral serta membentuk feses.",
    summarySma:
      "Terdiri atas sekum, kolon asendens, transversum, desendens, dan sigmoid. Menyerap air-elektrolit serta menjadi habitat bakteri simbion penghasil vitamin K dan B12.",
    cameraPosJson: { position: [-1.4, -0.45, 2.9], target: [0.0, -0.48, 0.05] },
    category: "GI_LOWER",
    physiologicalTag: "Reabsorpsi Air · Vitamin K",
  },
  {
    id: "hs_gi_rectum_anus",
    meshName: "mesh_gi_rectum_anus",
    nameId: "Rektum & Anus",
    nameLatin: "Rectum & Canalis analis",
    summarySmp:
      "Bagian akhir saluran pencernaan tempat penyimpanan sementara feses sebelum dikeluarkan melalui anus.",
    summarySma:
      "Rektum memicu refleks defekasi saat terisi feses, sedangkan kanalis analis dikendalikan sfingter ani internus (otot polos involunter) dan eksternus (otot rangka volunter).",
    cameraPosJson: { position: [0.0, -1.15, 2.5], target: [0.0, -1.15, 0.0] },
    category: "GI_LOWER",
    physiologicalTag: "Defekasi · Sfingter Ani",
  },
];

export const DIGESTIVE_QUESTIONS_MOCK: QuizQuestionRecord[] = [
  {
    id: "q_gi_1",
    questionText:
      "Klik organ aksesori yang memproduksi garam empedu untuk mengemulsikan lemak serta melakukan detoksifikasi darah dari vena porta!",
    type: "PIN_3D",
    targetMeshName: "mesh_gi_liver",
    explanationId:
      "Hati (Hepar) menyintesis garam empedu dan memproses nutrien serta toksin yang dibawa oleh vena porta hepatika.",
  },
  {
    id: "q_gi_2",
    questionText:
      "Klik saluran panjang bervili yang menjadi lokasi utama penyerapan sari makanan (glukosa, asam amino, dan lipid)!",
    type: "PIN_3D",
    targetMeshName: "mesh_gi_small_intestine",
    explanationId:
      "Usus halus (duodenum, jejunum, ileum) memiliki vili dan mikrovili yang memaksimalkan luas permukaan absorpsi nutrien.",
  },
  {
    id: "q_gi_3",
    questionText:
      "Organ apakah yang mengekskresikan enzim lipase, tripsin, amilase, sekaligus bikarbonat ke duodenum untuk menetralkan asam lambung?",
    type: "CASE_MCQ",
    targetMeshName: "mesh_gi_pancreas",
    explanationId:
      "Pankreas menghasilkan getah pankreas alkali (kaya HCO₃⁻) dan enzim pencernaan utama untuk karbohidrat, protein, dan lemak.",
  },
  {
    id: "q_gi_4",
    questionText:
      "Klik organ berbentuk kantung J tempat sel parietal menghasilkan HCl dan enzim pepsinogen diaktifkan menjadi pepsin!",
    type: "PIN_3D",
    targetMeshName: "mesh_gi_stomach",
    explanationId:
      "Lambung (Gaster) menciptakan lingkungan asam (pH ~1,5–2) yang mengaktifkan pepsinogen menjadi pepsin untuk memecah protein.",
  },
];
