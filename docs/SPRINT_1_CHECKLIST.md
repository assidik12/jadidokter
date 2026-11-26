# Checklist Eksekusi Sprint 1 — Fondasi & Core 3D Engine (Modul Jantung)

Sprint 1 berdurasi **1 Minggu** dengan pendekatan **Vertical Slicing** sehingga tim Frontend 3D, Backend/AI, dan Asset dapat bergerak paralel tanpa saling *blocking*.

---

## Checklist Pra-Dev Kickoff

- [x] Kontrak penamaan mesh (`mesh_heart_*`) disepakati di [MESH_NAMING_CONTRACT.md](MESH_NAMING_CONTRACT.md).
- [x] Kontrak API & struktur respons disepakati di [API_CONTRACT.md](API_CONTRACT.md) lengkap dengan mock data sementara.
- [x] Penempatan disclaimer wajib *"Untuk tujuan edukasi pra-kedokteran, bukan alat diagnosis medis"* disepakati pada footer layout utama dan halaman onboarding/landing.
- [ ] Aturan Git & PR (`main ← dev ← feat/nama-fitur`) disiapkan di repositori bersama.

---

## Breakdown Tugas Paralel Sprint 1

### Track 1: 3D & Frontend (`src/components/canvas/`, `src/components/hud/`, `src/stores/`)
- [x] Setup `SceneCanvas.tsx` dengan React Three Fiber (R3F), Orbit/Zoom (`OrbitControls`), dan deteksi WebGL + handler `webglcontextlost`.
- [x] Setup `Lighting.tsx` (pencahayaan klinis) dan `CameraRig.tsx` (fokus kamera halus berbasis GSAP).
- [x] Implementasi *raycasting* klik mesh + *emissive highlight* pada bagian terpilih.
- [x] Setup `useGameStore.ts` (Zustand) untuk `selectedMesh`, `educationLevel`, `explodeFactor`, `gameMode`, `score`.
- [x] Sediakan `InspectorPanel.tsx` dengan nama Indonesia + Latin, slider *Explode View*, toggle `SMP`/`SMA`, dan *shortcut* anatomi ramah mobile.
- [ ] Integrasikan file `.glb` Jantung hasil cleanup Blender + Draco untuk menggantikan geometri *placeholder* Sprint 1.

### Track 2: Backend & Database (`prisma/`, `src/app/api/`)
- [x] Definisikan `prisma/schema.prisma` (`User`, `AnatomyModule`, `OrganHotspot`, `QuizQuestion`, `UserProgress`).
- [x] Sediakan route handler skeleton dengan validasi Zod & mock data agar FE langsung berjalan:
  - `GET /api/modules/[slug]`
  - `POST /api/ai/explain`
  - `POST /api/quiz/submit`
- [ ] Jalankan migrasi ke PostgreSQL (`npx prisma migrate dev`) dan buat *seed script* untuk 5+ `organ_hotspots` modul Jantung serta soal kuis awal.

### Track 3: Aset 3D (`scripts/optimize-glb.sh`, Blender)
- [ ] Kurasi model Jantung berlisensi terbuka (Z-Anatomy / NIH 3D / BodyParts3D).
- [ ] Pisahkan **14 struktur utama jantung** sesuai `MESH_NAMING_CONTRACT.md` (4 ruang jantung: `AKa`, `AKi`, `VKa`, `VKi`; 5 pembuluh utama: `Ao`, `AP`, `VCS`, `VCI`, `VP`; 4 katup: Trikuspid, Pulmonalis, Mitral, Aorta; serta Septum Interventrikularis).
- [ ] *Decimate* polycount agar berada di rentang 50.000–80.000 triangles.
- [ ] Kompresi menggunakan `scripts/optimize-glb.sh` (Draco + WebP) hingga ukuran file **< 4 MB** dan unggah ke CDN/R2.

---

## Exit Criteria Sprint 1 (Demoable)

1. User dapat membuka halaman landing berbahasa Indonesia dan masuk ke workspace `/play/jantung`.
2. User dapat memutar dan memperbesar model jantung 3D secara halus (≥ 30 FPS) serta mengaktifkan *Explode View* untuk melihat katup dan septum di bagian dalam.
3. User dapat mengklik **14 bagian lengkap jantung** (baik langsung di canvas 3D maupun via *shortcut* panel terkategori) dan melihat highlight menyala serta nama **Indonesia + Latin** yang berasal dari data API/DB.
4. Disclaimer edukasi medis tampil jelas di footer dan halaman utama.
